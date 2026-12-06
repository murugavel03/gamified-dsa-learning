/**
 * DSA Quest — Game Engine Module
 * Handles player state, XP/leveling, achievements, streaks, and progression logic.
 */
window.DSAQuest = window.DSAQuest || {};

DSAQuest.game = {
  // ─── XP thresholds for each level (index = level-1) ───
  XP_PER_LEVEL: [0, 100, 250, 500, 800, 1200, 1800, 2500, 3500, 5000],

  // ─── Title for each level ───
  LEVEL_TITLES: [
    'Novice', 'Apprentice', 'Squire', 'Knight', 'Warrior',
    'Mage', 'Master', 'Grandmaster', 'Legend', 'Champion'
  ],

  // ─── Achievement definitions ───
  ACHIEVEMENTS: {
    'first-step':    { name: 'First Step',      icon: '👣', description: 'Complete your first level' },
    'quiz-master':   { name: 'Quiz Master',      icon: '🧠', description: 'Answer 10 quiz questions correctly' },
    'quiz-legend':   { name: 'Quiz Legend',       icon: '👑', description: 'Answer 50 quiz questions correctly' },
    'streak-3':      { name: 'On Fire',          icon: '🔥', description: 'Maintain a 3-day streak' },
    'streak-7':      { name: 'Unstoppable',      icon: '⚡', description: 'Maintain a 7-day streak' },
    'boss-slayer':   { name: 'Boss Slayer',       icon: '🗡️', description: 'Defeat your first boss' },
    'array-master':  { name: 'Array Master',      icon: '📊', description: 'Complete Array Fortress' },
    'tree-climber':  { name: 'Tree Climber',      icon: '🌳', description: 'Complete Tree of Wisdom' },
    'dragon-slayer': { name: 'Dragon Slayer',     icon: '🐲', description: 'Defeat the final boss' },
    'full-hearts':   { name: 'Untouchable',       icon: '💖', description: 'Complete a quiz with all hearts' },
    'level-5':       { name: 'Rising Star',       icon: '⭐', description: 'Reach player level 5' },
    'level-10':      { name: 'DSA Champion',      icon: '🏆', description: 'Reach player level 10' },
    'code-warrior':  { name: 'Code Warrior',      icon: '💻', description: 'Complete 10 code challenges' },
    'all-kingdoms':  { name: 'World Conqueror',   icon: '🌍', description: 'Complete all 5 kingdoms' },
  },

  // ────────────────────────────────────────────────────────
  //  Player CRUD
  // ────────────────────────────────────────────────────────

  /**
   * Create a fresh player with sensible defaults.
   * @param {string} name - Player display name.
   * @returns {object} The new player object.
   */
  initPlayer(name) {
    const player = {
      name: name,
      xp: 0,
      level: 1,
      hearts: 5,
      maxHearts: 5,
      streak: 1,
      bestStreak: 1,
      lastPlayed: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
      completedLevels: [],
      completedBosses: [],
      achievements: [],
      totalQuizCorrect: 0,
      totalQuizAnswered: 0,
      totalChallengesCompleted: 0,
    };
    this.savePlayer(player);
    return player;
  },

  /**
   * Load an existing player from localStorage.
   * @returns {object|null} The player or null if none found.
   */
  loadPlayer() {
    try {
      const raw = localStorage.getItem('dsaquest-player');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error('Failed to load player:', e);
      return null;
    }
  },

  /**
   * Persist the player object to localStorage.
   * @param {object} player
   */
  savePlayer(player) {
    localStorage.setItem('dsaquest-player', JSON.stringify(player));
  },

  // ────────────────────────────────────────────────────────
  //  XP & Leveling
  // ────────────────────────────────────────────────────────

  /**
   * Award XP and handle level-ups. Max level is 10.
   * @param {object} player
   * @param {number} amount - XP to add.
   * @returns {{ player: object, leveledUp: boolean, newLevel: number, oldLevel: number }}
   */
  addXP(player, amount) {
    const oldLevel = player.level;
    player.xp += amount;

    // Determine new level from thresholds
    let newLevel = 1;
    for (let i = this.XP_PER_LEVEL.length - 1; i >= 0; i--) {
      if (player.xp >= this.XP_PER_LEVEL[i]) {
        newLevel = i + 1;
        break;
      }
    }
    // Cap at max level (10)
    newLevel = Math.min(newLevel, this.XP_PER_LEVEL.length);
    player.level = newLevel;

    this.savePlayer(player);
    return {
      player,
      leveledUp: newLevel > oldLevel,
      newLevel,
      oldLevel,
    };
  },

  // ────────────────────────────────────────────────────────
  //  Hearts
  // ────────────────────────────────────────────────────────

  /**
   * Lose one heart. Returns remaining hearts and whether it's game over.
   * @param {object} player
   * @returns {{ player: object, heartsLeft: number, gameOver: boolean }}
   */
  loseHeart(player) {
    player.hearts = Math.max(0, player.hearts - 1);
    this.savePlayer(player);
    return {
      player,
      heartsLeft: player.hearts,
      gameOver: player.hearts <= 0,
    };
  },

  /**
   * Restore hearts to maximum.
   * @param {object} player
   * @returns {object} player
   */
  restoreHearts(player) {
    player.hearts = player.maxHearts;
    this.savePlayer(player);
    return player;
  },

  // ────────────────────────────────────────────────────────
  //  Level & Boss Completion
  // ────────────────────────────────────────────────────────

  /**
   * Mark a level as completed and award XP.
   * XP = 50 base + 10 × kingdom index.
   * @param {object} player
   * @param {number} kIdx - Kingdom index.
   * @param {number} lIdx - Level index within the kingdom.
   * @returns {{ player: object, xpEarned: number }}
   */
  completeLevel(player, kIdx, lIdx) {
    const key = `k${kIdx}-l${lIdx}`;
    if (!player.completedLevels.includes(key)) {
      player.completedLevels.push(key);
    }
    const xpEarned = 50 + 10 * kIdx;
    player.totalChallengesCompleted++;

    const result = this.addXP(player, xpEarned);
    return { player: result.player, xpEarned };
  },

  /**
   * Mark a boss as defeated and award XP.
   * XP = 100 + 25 × kingdom index.
   * @param {object} player
   * @param {number} kIdx - Kingdom index.
   * @returns {{ player: object, xpEarned: number }}
   */
  completeBoss(player, kIdx) {
    const key = `k${kIdx}`;
    if (!player.completedBosses.includes(key)) {
      player.completedBosses.push(key);
    }
    const xpEarned = 100 + 25 * kIdx;

    const result = this.addXP(player, xpEarned);
    return { player: result.player, xpEarned };
  },

  // ────────────────────────────────────────────────────────
  //  Progression Queries
  // ────────────────────────────────────────────────────────

  /**
   * Check if a specific level has been completed.
   */
  isLevelCompleted(player, kIdx, lIdx) {
    return player.completedLevels.includes(`k${kIdx}-l${lIdx}`);
  },

  /**
   * Check if a kingdom is accessible.
   * Kingdom 0 is always unlocked; others require the previous kingdom's boss to be beaten.
   */
  isKingdomUnlocked(player, kIdx) {
    if (kIdx === 0) return true;
    return player.completedBosses.includes(`k${kIdx - 1}`);
  },

  /**
   * Check if the boss fight is available for a kingdom.
   * Requires all levels in that kingdom to be completed.
   */
  isBossUnlocked(player, kIdx) {
    const kingdom = DSAQuest.kingdoms[kIdx];
    return kingdom.levels.every((_, lIdx) => this.isLevelCompleted(player, kIdx, lIdx));
  },

  /**
   * Check if a kingdom is fully completed (boss defeated).
   */
  isKingdomCompleted(player, kIdx) {
    return player.completedBosses.includes(`k${kIdx}`);
  },

  // ────────────────────────────────────────────────────────
  //  Streak
  // ────────────────────────────────────────────────────────

  /**
   * Update the daily streak based on when the player last played.
   * @param {object} player
   * @returns {{ player: object, streakBroken: boolean }}
   */
  checkStreak(player) {
    const today = new Date().toISOString().slice(0, 10);
    const lastPlayed = player.lastPlayed;
    let streakBroken = false;

    if (lastPlayed === today) {
      // Already played today — no change
      return { player, streakBroken: false };
    }

    // Calculate the difference in calendar days
    const todayDate = new Date(today);
    const lastDate = new Date(lastPlayed);
    const diffMs = todayDate.getTime() - lastDate.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      // Played yesterday — extend streak
      player.streak++;
    } else {
      // Missed a day (or more) — reset
      player.streak = 1;
      streakBroken = true;
    }

    // Track best streak
    if (player.streak > player.bestStreak) {
      player.bestStreak = player.streak;
    }

    player.lastPlayed = today;
    this.savePlayer(player);
    return { player, streakBroken };
  },

  // ────────────────────────────────────────────────────────
  //  Achievements
  // ────────────────────────────────────────────────────────

  /**
   * Scan all achievement conditions and award any newly earned ones.
   * @param {object} player
   * @param {object} [flags={}] - External flags, e.g. { fullHearts: true }.
   * @returns {{ player: object, newAchievements: string[] }}
   */
  checkNewAchievements(player, flags = {}) {
    const conditions = {
      'first-step':    () => player.completedLevels.length >= 1,
      'quiz-master':   () => player.totalQuizCorrect >= 10,
      'quiz-legend':   () => player.totalQuizCorrect >= 50,
      'streak-3':      () => player.bestStreak >= 3,
      'streak-7':      () => player.bestStreak >= 7,
      'boss-slayer':   () => player.completedBosses.length >= 1,
      'array-master':  () => player.completedBosses.includes('k1'),
      'tree-climber':  () => player.completedBosses.includes('k3'),
      'dragon-slayer': () => player.completedBosses.includes('k4'),
      'full-hearts':   () => !!flags.fullHearts,
      'level-5':       () => player.level >= 5,
      'level-10':      () => player.level >= 10,
      'code-warrior':  () => player.totalChallengesCompleted >= 10,
      'all-kingdoms':  () => player.completedBosses.length >= 5,
    };

    const newAchievements = [];

    for (const [id, check] of Object.entries(conditions)) {
      if (!player.achievements.includes(id) && check()) {
        player.achievements.push(id);
        newAchievements.push(id);
      }
    }

    if (newAchievements.length > 0) {
      this.savePlayer(player);
    }

    return { player, newAchievements };
  },

  // ────────────────────────────────────────────────────────
  //  Utility
  // ────────────────────────────────────────────────────────

  /**
   * Get the display title for a level number (1-based).
   * @param {number} level
   * @returns {string}
   */
  getLevelTitle(level) {
    return this.LEVEL_TITLES[Math.min(level - 1, this.LEVEL_TITLES.length - 1)];
  },

  /**
   * Calculate XP progress toward the next level.
   * @param {object} player
   * @returns {{ current: number, needed: number, progress: number }}
   */
  getXPForNextLevel(player) {
    const maxIdx = this.XP_PER_LEVEL.length - 1;
    const currentThreshold = this.XP_PER_LEVEL[Math.min(player.level - 1, maxIdx)];
    const nextThreshold = this.XP_PER_LEVEL[Math.min(player.level, maxIdx)];

    // Already at max level
    if (player.level >= this.XP_PER_LEVEL.length) {
      return { current: player.xp, needed: player.xp, progress: 1 };
    }

    const current = player.xp - currentThreshold;
    const needed = nextThreshold - currentThreshold;
    return {
      current,
      needed,
      progress: needed > 0 ? current / needed : 1,
    };
  },
};
