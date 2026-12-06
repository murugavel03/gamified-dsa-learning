/**
 * DSA Quest — Application Controller
 * Loaded last (after data.js, game.js, visualizer.js, ui.js).
 * Manages navigation, state, player persistence, and sound effects.
 */
DSAQuest.app = {
  // ─── Internal state ───
  _state: {
    screen: 'home',
    currentKingdom: 0,
    currentLevel: 0,
    language: 'python',
  },
  _player: null,
  _audioCtx: null,

  // ────────────────────────────────────────────────────────
  //  Initialization
  // ────────────────────────────────────────────────────────

  /**
   * Bootstrap the app. Called once on DOMContentLoaded.
   * Loads persisted state/player, checks streak, and renders.
   */
  init() {
    // Restore persisted app state if available
    try {
      const savedState = localStorage.getItem('dsaquest-state');
      if (savedState) {
        Object.assign(this._state, JSON.parse(savedState));
      }
    } catch (e) {
      console.warn('Could not restore app state:', e);
    }

    // Restore saved language preference
    const savedLang = localStorage.getItem('dsaquest-language');
    if (savedLang) {
      this._state.language = savedLang;
    }

    // Try to load existing player
    this._player = DSAQuest.game.loadPlayer();

    if (this._player) {
      // Returning player — check daily streak
      const { player, streakBroken } = DSAQuest.game.checkStreak(this._player);
      this._player = player;

      // Render header and go to map
      DSAQuest.ui.renderHeader();

      if (streakBroken) {
        DSAQuest.ui.showToast('😢 Streak broken! Starting fresh at 1 day.', 'info');
      } else if (player.streak > 1) {
        DSAQuest.ui.showToast(`🔥 ${player.streak}-day streak! Keep it up!`, 'info');
      }

      this.navigate('map');
    } else {
      // New player — reset state and show welcome screen
      this._state.screen = 'home';
      this._state.currentKingdom = 0;
      this._state.currentLevel = 0;
      this._state.currentTab = 'learn';
      DSAQuest.ui.renderHeader();
      this.navigate('home');
    }
  },

  // ────────────────────────────────────────────────────────
  //  Navigation
  // ────────────────────────────────────────────────────────

  /**
   * Navigate to a screen, updating state and rendering.
   * @param {string} screen - Target screen name.
   * @param {object} [params={}] - Screen-specific parameters.
   */
  navigate(screen, params = {}) {
    // Update internal state
    this._state.screen = screen;

    if (params.kingdomIdx !== undefined) {
      this._state.currentKingdom = params.kingdomIdx;
    }
    if (params.levelIdx !== undefined) {
      this._state.currentLevel = params.levelIdx;
    }
    if (params.tab !== undefined) {
      this._state.currentTab = params.tab;
    }

    // Persist state
    this.setState(this._state);

    // Route to the appropriate renderer
    switch (screen) {
      case 'home':
        DSAQuest.ui.renderHome();
        break;

      case 'map':
        DSAQuest.ui.renderMap();
        break;

      case 'kingdom':
        DSAQuest.ui.renderKingdom(params.kingdomIdx);
        break;

      case 'level':
        if (DSAQuest.ui._resetLearnState) DSAQuest.ui._resetLearnState();
        if (DSAQuest.ui._resetQuizState) DSAQuest.ui._resetQuizState();
        if (DSAQuest.ui._resetHintState) DSAQuest.ui._resetHintState();
        this._state.currentTab = params.tab || 'learn';
        DSAQuest.ui.renderLevel(
          params.kingdomIdx,
          params.levelIdx,
          params.tab || 'learn'
        );
        break;

      case 'boss':
        if (DSAQuest.ui._resetBossState) DSAQuest.ui._resetBossState();
        DSAQuest.ui.renderBoss(params.kingdomIdx);
        break;

      case 'boss-result':
        DSAQuest.ui.renderBossResult(params.kingdomIdx, params.score, params.total);
        break;

      case 'profile':
        DSAQuest.ui.renderProfile();
        break;

      default:
        console.warn('Unknown screen:', screen);
        DSAQuest.ui.renderHome();
    }

    // Always keep the header in sync
    DSAQuest.ui.renderHeader();
  },

  // ────────────────────────────────────────────────────────
  //  State Management
  // ────────────────────────────────────────────────────────

  /**
   * Get a shallow copy of the current app state.
   * @returns {object}
   */
  getState() {
    return { ...this._state };
  },

  /**
   * Merge partial state and persist.
   * @param {object} partial - Properties to merge into state.
   */
  setState(partial) {
    Object.assign(this._state, partial);
    localStorage.setItem('dsaquest-state', JSON.stringify(this._state));
  },

  // ────────────────────────────────────────────────────────
  //  Player Management
  // ────────────────────────────────────────────────────────

  /**
   * Get the current player object.
   * @returns {object|null}
   */
  getPlayer() {
    return this._player;
  },

  /**
   * Update the in-memory player and persist to localStorage.
   * @param {object} player
   */
  setPlayer(player) {
    this._player = player;
    DSAQuest.game.savePlayer(player);
  },

  // ────────────────────────────────────────────────────────
  //  Language Selection
  // ────────────────────────────────────────────────────────

  /**
   * Change the display language for code examples.
   * @param {string} lang - 'python' | 'cpp' | 'java'
   */
  setLanguage(lang) {
    this.setState({ language: lang });
    localStorage.setItem('dsaquest-language', lang);

    // If currently viewing a level, re-render it to update code blocks
    if (this._state.screen === 'level') {
      DSAQuest.ui.renderLevel(
        this._state.currentKingdom,
        this._state.currentLevel,
        this._state.currentTab || 'learn'
      );
    }
  },

  // ────────────────────────────────────────────────────────
  //  Sound Effects (Web Audio API)
  // ────────────────────────────────────────────────────────

  /**
   * Play a simple synthesized sound effect.
   * AudioContext is created lazily on first call.
   * @param {string} type - 'click' | 'correct' | 'wrong' | 'levelup' | 'achievement' | 'boss'
   */
  playSound(type) {
    try {
      // Lazy-init the AudioContext
      if (!this._audioCtx) {
        this._audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = this._audioCtx;

      // Resume if suspended (browsers block autoplay until user gesture)
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;

      switch (type) {
        case 'click': {
          // Short 800 Hz beep
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(800, now);
          gain.gain.setValueAtTime(0.3, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.1);
          break;
        }

        case 'correct': {
          // Ascending two-tone: C5 (523 Hz) → E5 (659 Hz)
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain1 = ctx.createGain();
          const gain2 = ctx.createGain();

          osc1.type = 'sine';
          osc1.frequency.setValueAtTime(523, now);
          gain1.gain.setValueAtTime(0.3, now);
          gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
          osc1.connect(gain1).connect(ctx.destination);
          osc1.start(now);
          osc1.stop(now + 0.15);

          osc2.type = 'sine';
          osc2.frequency.setValueAtTime(659, now + 0.12);
          gain2.gain.setValueAtTime(0.001, now);
          gain2.gain.setValueAtTime(0.3, now + 0.12);
          gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc2.connect(gain2).connect(ctx.destination);
          osc2.start(now + 0.12);
          osc2.stop(now + 0.3);
          break;
        }

        case 'wrong': {
          // Descending low tone: 300 Hz → 200 Hz
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(300, now);
          osc.frequency.linearRampToValueAtTime(200, now + 0.25);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.3);
          break;
        }

        case 'levelup': {
          // Triumphant ascending arpeggio: C5 → E5 → G5 → C6
          const freqs = [523, 659, 784, 1047];
          freqs.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            const start = now + i * 0.1;
            osc.frequency.setValueAtTime(freq, start);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.setValueAtTime(0.25, start);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
            osc.connect(gain).connect(ctx.destination);
            osc.start(start);
            osc.stop(start + 0.2);
          });
          break;
        }

        case 'achievement': {
          // Sparkle: high-frequency sweep
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1200, now);
          osc.frequency.linearRampToValueAtTime(2400, now + 0.15);
          osc.frequency.linearRampToValueAtTime(1800, now + 0.3);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.3);
          break;
        }

        case 'boss': {
          // Dramatic deep tone
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(80, now);
          osc.frequency.linearRampToValueAtTime(60, now + 0.3);
          gain.gain.setValueAtTime(0.3, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.3);
          break;
        }

        default:
          console.warn('Unknown sound type:', type);
      }
    } catch (e) {
      // Silently ignore audio errors (e.g. autoplay blocked)
      console.warn('Audio playback failed:', e);
    }
  },
};

// ────────────────────────────────────────────────────────
//  Bootstrap
// ────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  DSAQuest.app.init();
});
