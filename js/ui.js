// ============================================================================
// DSA Quest — UI Rendering Module (ui.js)
// ============================================================================
window.DSAQuest = window.DSAQuest || {};

(function () {
  'use strict';

  const app = () => DSAQuest.app;
  const game = () => DSAQuest.game;
  const kingdoms = () => DSAQuest.kingdoms;
  const visualizer = () => DSAQuest.visualizer;

  // Internal level progress tracker
  const _levelProgress = {};

  // Internal slide / quiz state
  let _learnState = { currentSlide: 0 };
  let _quizState = { currentQuestion: 0, score: 0, answered: [], finished: false };
  let _bossState = { currentQuestion: 0, score: 0, answered: [], finished: false };
  let _hintIndex = 0;

  // ---- Helpers ----
  function el(id) { return document.getElementById(id); }
  function qs(sel) { return document.querySelector(sel); }
  function mainContent() { return el('main-content'); }
  function escapeHTML(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
  function progressKey(kIdx, lIdx) { return 'k' + kIdx + '-l' + lIdx; }

  function attachListeners(container) {
    // No-op helper — we use onclick attributes for simplicity
  }

  // =========================================================================
  // renderHome
  // =========================================================================
  function renderHome() {
    const player = app().getPlayer ? app().getPlayer() : null;
    let html = '<div class="screen screen-home">';
    html += '<div class="home-content">';
    html += '<h1 class="game-title">⚔️ DSA Quest ⚔️</h1>';
    html += '<p class="subtitle">Master Data Structures &amp; Algorithms Through Adventure</p>';
    html += '<p class="tagline">No experience needed. Start from zero, become a champion.</p>';

    if (player) {
      html += '<div class="welcome-back">';
      html += '<p class="welcome-text">Welcome back, <strong>' + escapeHTML(player.name) + '</strong>!</p>';
      html += '<button class="btn-primary" id="btn-continue">🎮 Continue Adventure</button>';
      html += '<button class="btn-secondary" id="btn-new-game">🆕 New Game</button>';
      html += '</div>';
    } else {
      html += '<div class="new-game">';
      html += '<input type="text" id="player-name-input" class="name-input" placeholder="Enter your name, hero..." maxlength="20" />';
      html += '<button class="btn-primary" id="btn-start">🚀 Start Adventure</button>';
      html += '</div>';
    }

    html += '</div></div>';
    mainContent().innerHTML = html;

    setTimeout(function () {
      if (player) {
        var btnContinue = el('btn-continue');
        if (btnContinue) btnContinue.addEventListener('click', function () {
          app().navigate('map');
        });
        var btnNew = el('btn-new-game');
        if (btnNew) btnNew.addEventListener('click', function () {
          if (confirm('Are you sure you want to start a new game? All progress will be lost!')) {
            localStorage.removeItem('dsaquest-player');
            localStorage.removeItem('dsaquest-state');
            // Clear level progress
            Object.keys(_levelProgress).forEach(function (k) { delete _levelProgress[k]; });
            app().init();
          }
        });
      } else {
        var btnStart = el('btn-start');
        var nameInput = el('player-name-input');
        if (btnStart) btnStart.addEventListener('click', function () {
          var name = nameInput ? nameInput.value.trim() : '';
          if (!name) {
            nameInput.focus();
            showToast('Please enter your name!', 'error');
            return;
          }
          var newPlayer = game().initPlayer(name);
          app().setPlayer(newPlayer);
          app().navigate('map');
        });
        if (nameInput) nameInput.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') btnStart.click();
        });
      }
    }, 0);
  }

  // =========================================================================
  // renderHeader
  // =========================================================================
  function renderHeader() {
    var header = el('header');
    if (!header) return;

    var player = app().getPlayer ? app().getPlayer() : null;
    if (!player) {
      header.innerHTML = '<div class="header-minimal"><span class="game-title-sm">⚔️ DSA Quest</span></div>';
      return;
    }

    var xpInfo = game().getXPForNextLevel(player);
    var levelTitle = game().getLevelTitle(player.level);
    var lang = app().getState ? app().getState().language || 'python' : 'python';

    var hearts = '';
    for (var i = 0; i < player.maxHearts; i++) {
      if (i < player.hearts) {
        hearts += '<span class="heart">❤️</span>';
      } else {
        hearts += '<span class="heart empty">🖤</span>';
      }
    }

    var progressPct = Math.min(100, Math.round(xpInfo.progress * 100));

    var html = '<div class="header-left">' + hearts + '</div>';
    html += '<div class="header-center">';
    html += '<div class="level-badge"><span class="level-number">Lv.' + player.level + '</span> <span class="level-title">' + escapeHTML(levelTitle) + '</span></div>';
    html += '<div class="xp-bar"><div class="xp-fill" style="width:' + progressPct + '%"></div></div>';
    html += '<div class="xp-text">' + xpInfo.current + ' / ' + xpInfo.needed + ' XP</div>';
    html += '</div>';
    html += '<div class="header-right">';
    html += '<select id="lang-select" class="lang-select">';
    html += '<option value="python"' + (lang === 'python' ? ' selected' : '') + '>Python</option>';
    html += '<option value="cpp"' + (lang === 'cpp' ? ' selected' : '') + '>C++</option>';
    html += '<option value="java"' + (lang === 'java' ? ' selected' : '') + '>Java</option>';
    html += '</select>';
    html += '<button class="btn-icon" id="btn-profile" title="Profile">👤</button>';
    html += '</div>';

    header.innerHTML = html;

    setTimeout(function () {
      var langSel = el('lang-select');
      if (langSel) langSel.addEventListener('change', function () {
        if (app().setLanguage) {
          app().setLanguage(this.value);
        } else {
          app().setState({ language: this.value });
          var state = app().getState();
          if (state.screen === 'level') {
            renderLevel(state.currentKingdom, state.currentLevel, state.currentTab || 'learn');
          }
        }
      });
      var btnProfile = el('btn-profile');
      if (btnProfile) btnProfile.addEventListener('click', function () {
        app().navigate('profile');
      });
    }, 0);
  }

  // =========================================================================
  // renderMap
  // =========================================================================
  function renderMap() {
    var player = app().getPlayer();
    var allKingdoms = kingdoms();
    var html = '<div class="screen screen-map">';
    html += '<h2 class="map-title">🗺️ Adventure Map</h2>';
    html += '<div class="map-container">';

    for (var i = 0; i < allKingdoms.length; i++) {
      var k = allKingdoms[i];
      var unlocked = game().isKingdomUnlocked(player, i);
      var completed = game().isKingdomCompleted(player, i);
      var statusClass = '';
      if (!unlocked) statusClass = 'locked';
      else if (completed) statusClass = 'completed';
      else statusClass = 'current';

      // Count completed levels
      var totalLevels = k.levels.length;
      var doneLevels = 0;
      for (var j = 0; j < totalLevels; j++) {
        if (game().isLevelCompleted(player, i, j)) doneLevels++;
      }

      html += '<div class="kingdom-node ' + statusClass + '" data-kidx="' + i + '">';
      if (!unlocked) html += '<div class="lock-overlay">🔒</div>';
      html += '<div class="kingdom-icon">' + k.icon + '</div>';
      html += '<div class="kingdom-info">';
      html += '<h3 class="kingdom-name">' + escapeHTML(k.name) + '</h3>';
      html += '<p class="kingdom-desc">' + escapeHTML(k.description) + '</p>';
      html += '<p class="kingdom-progress">' + doneLevels + '/' + totalLevels + ' levels done</p>';
      html += '</div></div>';

      // Path connector between nodes
      if (i < allKingdoms.length - 1) {
        var pathActive = completed ? 'map-path-active' : '';
        html += '<div class="map-path ' + pathActive + '"></div>';
      }
    }

    html += '</div></div>';
    mainContent().innerHTML = html;

    setTimeout(function () {
      var nodes = document.querySelectorAll('.kingdom-node:not(.locked)');
      nodes.forEach(function (node) {
        node.addEventListener('click', function () {
          var kIdx = parseInt(this.getAttribute('data-kidx'));
          app().navigate('kingdom', { kingdomIdx: kIdx });
        });
        node.style.cursor = 'pointer';
      });
    }, 0);
  }

  // =========================================================================
  // renderKingdom
  // =========================================================================
  function renderKingdom(kIdx) {
    var player = app().getPlayer();
    var allKingdoms = kingdoms();
    var k = allKingdoms[kIdx];

    var html = '<div class="screen screen-kingdom">';
    html += '<button class="btn-back" id="btn-back-map">← Back to Map</button>';
    html += '<div class="kingdom-header" style="border-color:' + k.color + '">';
    html += '<span class="kingdom-header-icon">' + k.icon + '</span>';
    html += '<div><h2>' + escapeHTML(k.name) + '</h2>';
    html += '<p>' + escapeHTML(k.description) + '</p></div>';
    html += '</div>';

    html += '<div class="levels-grid">';

    for (var i = 0; i < k.levels.length; i++) {
      var lvl = k.levels[i];
      var completed = game().isLevelCompleted(player, kIdx, i);
      // Level 0 is always available; level N requires level N-1 completed
      var available = (i === 0) || game().isLevelCompleted(player, kIdx, i - 1);
      var cardClass = 'level-card';
      if (completed) cardClass += ' completed';
      if (!available) cardClass += ' locked';

      html += '<div class="' + cardClass + '" data-lidx="' + i + '">';
      if (!available) html += '<div class="lock-overlay">🔒</div>';
      html += '<span class="level-icon">' + lvl.icon + '</span>';
      html += '<span class="level-name">' + escapeHTML(lvl.name) + '</span>';
      if (completed) html += '<span class="level-check">✅</span>';
      html += '</div>';
    }

    html += '</div>';

    // Boss card
    var bossUnlocked = game().isBossUnlocked(player, kIdx);
    var bossCompleted = game().isKingdomCompleted(player, kIdx);
    var bossClass = 'boss-card';
    if (!bossUnlocked) bossClass += ' locked';
    if (bossCompleted) bossClass += ' completed';

    html += '<div class="' + bossClass + '" id="boss-card">';
    html += '<div class="boss-card-inner">';
    html += '<span class="boss-icon">👹</span>';
    html += '<h3>⚔️ ' + escapeHTML(k.boss.name) + '</h3>';
    if (!bossUnlocked) {
      html += '<p class="boss-locked-text">Complete all levels to unlock</p>';
    } else if (bossCompleted) {
      html += '<p class="boss-defeated">✅ Defeated</p>';
    } else {
      html += '<p>' + escapeHTML(k.boss.description) + '</p>';
    }
    html += '</div></div>';

    html += '</div>';
    mainContent().innerHTML = html;

    setTimeout(function () {
      el('btn-back-map').addEventListener('click', function () {
        app().navigate('map');
      });

      var cards = document.querySelectorAll('.level-card:not(.locked)');
      cards.forEach(function (card) {
        card.addEventListener('click', function () {
          var lIdx = parseInt(this.getAttribute('data-lidx'));
          app().navigate('level', { kingdomIdx: kIdx, levelIdx: lIdx, tab: 'learn' });
        });
        card.style.cursor = 'pointer';
      });

      var bossEl = el('boss-card');
      if (bossEl && bossUnlocked && !bossCompleted) {
        bossEl.addEventListener('click', function () {
          app().navigate('boss', { kingdomIdx: kIdx });
        });
        bossEl.style.cursor = 'pointer';
      }
    }, 0);
  }

  // =========================================================================
  // renderLevel
  // =========================================================================
  function renderLevel(kIdx, lIdx, tab) {
    tab = tab || 'learn';
    var player = app().getPlayer();
    var allKingdoms = kingdoms();
    var k = allKingdoms[kIdx];
    var lvl = k.levels[lIdx];
    var pKey = progressKey(kIdx, lIdx);
    if (!_levelProgress[pKey]) _levelProgress[pKey] = { learn: false, quiz: false, code: false };

    var html = '<div class="screen screen-level">';
    html += '<button class="btn-back" id="btn-back-kingdom">← Back to ' + escapeHTML(k.name) + '</button>';
    html += '<h2 class="level-title">' + lvl.icon + ' ' + escapeHTML(lvl.name) + '</h2>';

    // Tab bar
    html += '<div class="tab-bar">';
    html += '<button class="tab-btn' + (tab === 'learn' ? ' active' : '') + '" data-tab="learn">📖 Learn</button>';
    html += '<button class="tab-btn' + (tab === 'quiz' ? ' active' : '') + '" data-tab="quiz">❓ Quiz</button>';
    html += '<button class="tab-btn' + (tab === 'code' ? ' active' : '') + '" data-tab="code">💻 Code Challenge</button>';
    html += '</div>';

    html += '<div class="tab-content">';

    if (tab === 'learn') {
      html += renderLearnTab(kIdx, lIdx, lvl);
    } else if (tab === 'quiz') {
      html += renderQuizTab(kIdx, lIdx, lvl);
    } else if (tab === 'code') {
      html += renderCodeTab(kIdx, lIdx, lvl);
    }

    html += '</div></div>';
    mainContent().innerHTML = html;

    setTimeout(function () {
      el('btn-back-kingdom').addEventListener('click', function () {
        app().navigate('kingdom', { kingdomIdx: kIdx });
      });

      document.querySelectorAll('.tab-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var newTab = this.getAttribute('data-tab');
          app().setState({ currentTab: newTab });
          if (newTab === 'quiz') {
            _quizState = { currentQuestion: 0, score: 0, answered: [], finished: false };
          }
          renderLevel(kIdx, lIdx, newTab);
          renderHeader();
        });
      });

      if (tab === 'learn') attachLearnListeners(kIdx, lIdx, lvl);
      else if (tab === 'quiz') attachQuizListeners(kIdx, lIdx, lvl);
      else if (tab === 'code') attachCodeListeners(kIdx, lIdx, lvl);
    }, 0);
  }

  // ---- LEARN TAB ----
  function renderLearnTab(kIdx, lIdx, lvl) {
    var slides = lvl.learn.slides;
    var idx = _learnState.currentSlide;
    if (idx < 0) idx = 0;
    if (idx >= slides.length) idx = slides.length - 1;
    var slide = slides[idx];
    var lang = app().getState ? (app().getState().language || 'python') : 'python';

    var html = '<div class="slide">';
    html += '<h3 class="slide-title">' + escapeHTML(slide.title) + '</h3>';
    html += '<div class="slide-content">' + slide.content + '</div>';

    if (slide.code && slide.code[lang]) {
      html += '<pre><code class="code-block">' + escapeHTML(slide.code[lang]) + '</code></pre>';
    }

    if (slide.visual && slide.visual !== 'none') {
      html += '<div class="visualizer-container" id="viz-container"></div>';
    }

    html += '</div>';

    // Nav
    html += '<div class="slide-nav">';
    html += '<button class="btn-secondary" id="btn-prev-slide"' + (idx === 0 ? ' disabled' : '') + '>← Prev</button>';
    html += '<span class="slide-counter">Slide ' + (idx + 1) + ' of ' + slides.length + '</span>';
    html += '<button class="btn-secondary" id="btn-next-slide"' + (idx === slides.length - 1 ? ' disabled' : '') + '>Next →</button>';
    html += '</div>';

    // If on last slide
    if (idx === slides.length - 1) {
      var pKey = progressKey(kIdx, lIdx);
      _levelProgress[pKey] = _levelProgress[pKey] || { learn: false, quiz: false, code: false };
      _levelProgress[pKey].learn = true;
      html += '<div class="lesson-complete">';
      html += '<p>✅ Lesson Complete! Try the Quiz →</p>';
      html += '<button class="btn-primary" id="btn-go-quiz">Start Quiz →</button>';
      html += '</div>';
    }

    return html;
  }

  function attachLearnListeners(kIdx, lIdx, lvl) {
    var slides = lvl.learn.slides;

    var btnPrev = el('btn-prev-slide');
    var btnNext = el('btn-next-slide');
    var btnQuiz = el('btn-go-quiz');

    if (btnPrev) btnPrev.addEventListener('click', function () {
      if (_learnState.currentSlide > 0) {
        _learnState.currentSlide--;
        renderLevel(kIdx, lIdx, 'learn');
        renderHeader();
      }
    });

    if (btnNext) btnNext.addEventListener('click', function () {
      if (_learnState.currentSlide < slides.length - 1) {
        _learnState.currentSlide++;
        renderLevel(kIdx, lIdx, 'learn');
        renderHeader();
      }
    });

    if (btnQuiz) btnQuiz.addEventListener('click', function () {
      app().setState({ currentTab: 'quiz' });
      _quizState = { currentQuestion: 0, score: 0, answered: [], finished: false };
      renderLevel(kIdx, lIdx, 'quiz');
      renderHeader();
    });

    // Initialize visualizer if present
    var slide = slides[_learnState.currentSlide];
    if (slide && slide.visual && slide.visual !== 'none') {
      setTimeout(function () {
        try {
          var viz = visualizer();
          viz.init('viz-container');
          switch (slide.visual) {
            case 'array':
              viz.drawArray([3, 7, 1, 9, 4], {}, {}); break;
            case 'linkedlist':
              viz.drawLinkedList([10, 20, 30, 40]); break;
            case 'tree':
              viz.drawTree({ value: 10, left: { value: 5, left: { value: 2, left: null, right: null }, right: { value: 7, left: null, right: null } }, right: { value: 15, left: null, right: { value: 20, left: null, right: null } } }); break;
            case 'stack':
              viz.drawStack([1, 2, 3, 4]); break;
            case 'queue':
              viz.drawQueue([1, 2, 3, 4]); break;
            case 'hashtable':
              viz.drawHashTable([['a:1'], ['b:2'], [], ['c:3']]); break;
            case 'graph':
              viz.drawGraph(
                [{ id: 0, label: 'A' }, { id: 1, label: 'B' }, { id: 2, label: 'C' }, { id: 3, label: 'D' }],
                [{ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 0 }]
              ); break;
            case 'sorting':
              viz.drawArray([5, 2, 8, 1, 9, 3], {}, {}); break;
          }
        } catch (e) { /* visualizer may not be ready */ }
      }, 100);
    }
  }

  // ---- QUIZ TAB ----
  function renderQuizTab(kIdx, lIdx, lvl) {
    var questions = lvl.quiz;
    var qIdx = _quizState.currentQuestion;
    var player = app().getPlayer();

    // Check game over
    if (player.hearts <= 0) {
      var html = '<div class="quiz-gameover">';
      html += '<h3>💔 Out of Hearts!</h3>';
      html += '<p>Take a break and try again later.</p>';
      html += '<button class="btn-primary" id="btn-restore-hearts">💖 Restore Hearts</button>';
      html += '</div>';
      return html;
    }

    // Finished
    if (_quizState.finished || qIdx >= questions.length) {
      _quizState.finished = true;
      var pKey = progressKey(kIdx, lIdx);
      _levelProgress[pKey] = _levelProgress[pKey] || { learn: false, quiz: false, code: false };
      _levelProgress[pKey].quiz = true;

      var pct = questions.length > 0 ? Math.round((_quizState.score / questions.length) * 100) : 0;
      var xpPreview = _quizState.score * 10;

      var html = '<div class="quiz-results">';
      html += '<h3>📊 Quiz Results</h3>';
      html += '<p class="quiz-score">Score: ' + _quizState.score + '/' + questions.length + ' correct (' + pct + '%)</p>';
      html += '<p class="xp-preview">+' + xpPreview + ' XP (awarded on level completion)</p>';
      if (_quizState.score === questions.length && player.hearts === player.maxHearts) {
        html += '<p class="perfect-note">🌟 Perfect score with full hearts! Amazing!</p>';
        var achRes = game().checkNewAchievements(player, { fullHearts: true });
        app().setPlayer(achRes.player);
        if (achRes.newAchievements && achRes.newAchievements.length > 0) {
          achRes.newAchievements.forEach(function (achId) {
            var achDef = game().ACHIEVEMENTS[achId];
            if (achDef) {
              showToast(achDef.icon + ' Achievement: ' + achDef.name, 'achievement');
            }
          });
        }
      }
      html += '<button class="btn-primary" id="btn-go-code">Continue to Code Challenge →</button>';
      html += '</div>';
      return html;
    }

    // Show question
    var q = questions[qIdx];
    var answered = _quizState.answered[qIdx];
    var html = '<div class="quiz-question">';
    html += '<div class="quiz-progress">Question ' + (qIdx + 1) + ' of ' + questions.length + '</div>';
    html += '<h3 class="question-text">' + escapeHTML(q.question) + '</h3>';
    html += '<div class="quiz-options">';

    for (var i = 0; i < q.options.length; i++) {
      var optClass = 'quiz-option';
      if (answered !== undefined) {
        if (i === q.correct) optClass += ' correct';
        else if (i === answered && answered !== q.correct) optClass += ' wrong';
      }
      var disabled = answered !== undefined ? ' disabled' : '';
      html += '<button class="' + optClass + '" data-opt="' + i + '"' + disabled + '>' + escapeHTML(q.options[i]) + '</button>';
    }

    html += '</div>';

    if (answered !== undefined) {
      html += '<div class="quiz-explanation">';
      html += '<p>' + escapeHTML(q.explanation) + '</p>';
      html += '<button class="btn-secondary" id="btn-next-question">Next →</button>';
      html += '</div>';
    }

    html += '</div>';
    return html;
  }

  function attachQuizListeners(kIdx, lIdx, lvl) {
    var player = app().getPlayer();

    // Restore hearts button
    var btnRestore = el('btn-restore-hearts');
    if (btnRestore) {
      btnRestore.addEventListener('click', function () {
        var p = game().restoreHearts(app().getPlayer());
        app().setPlayer(p);
        renderLevel(kIdx, lIdx, 'quiz');
        renderHeader();
        showToast('Hearts restored! ❤️', 'success');
      });
      return;
    }

    // Go to code tab
    var btnCode = el('btn-go-code');
    if (btnCode) {
      btnCode.addEventListener('click', function () {
        app().setState({ currentTab: 'code' });
        _hintIndex = 0;
        renderLevel(kIdx, lIdx, 'code');
        renderHeader();
      });
      return;
    }

    // Option buttons
    document.querySelectorAll('.quiz-option:not([disabled])').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var optIdx = parseInt(this.getAttribute('data-opt'));
        var questions = lvl.quiz;
        var q = questions[_quizState.currentQuestion];

        _quizState.answered[_quizState.currentQuestion] = optIdx;

        if (optIdx === q.correct) {
          _quizState.score++;
          if (app().playSound) app().playSound('correct');

          // Update player stats
          var p = app().getPlayer();
          p.totalQuizCorrect = (p.totalQuizCorrect || 0) + 1;
          p.totalQuizAnswered = (p.totalQuizAnswered || 0) + 1;
          app().setPlayer(p);
        } else {
          if (app().playSound) app().playSound('wrong');
          var result = game().loseHeart(app().getPlayer());
          app().setPlayer(result.player);

          // Update player stats
          var p2 = app().getPlayer();
          p2.totalQuizAnswered = (p2.totalQuizAnswered || 0) + 1;
          app().setPlayer(p2);

          if (result.gameOver) {
            renderLevel(kIdx, lIdx, 'quiz');
            renderHeader();
            return;
          }
        }

        // Re-render to show feedback
        renderLevel(kIdx, lIdx, 'quiz');
        renderHeader();
      });
    });

    // Next question button
    var btnNext = el('btn-next-question');
    if (btnNext) {
      btnNext.addEventListener('click', function () {
        _quizState.currentQuestion++;
        if (_quizState.currentQuestion >= lvl.quiz.length) {
          _quizState.finished = true;
          var pFinish = app().getPlayer();
          if (_quizState.score === lvl.quiz.length && pFinish.hearts === pFinish.maxHearts) {
            var achRes = game().checkNewAchievements(pFinish, { fullHearts: true });
            app().setPlayer(achRes.player);
            if (achRes.newAchievements && achRes.newAchievements.length > 0) {
              achRes.newAchievements.forEach(function (achId) {
                var achDef = game().ACHIEVEMENTS[achId];
                if (achDef) showToast(achDef.icon + ' Achievement: ' + achDef.name, 'achievement');
              });
            }
          }
        }
        renderLevel(kIdx, lIdx, 'quiz');
        renderHeader();
      });
    }
  }

  // ---- CODE TAB ----
  function renderCodeTab(kIdx, lIdx, lvl) {
    var challenge = lvl.code;
    var lang = app().getState ? (app().getState().language || 'python') : 'python';
    var pKey = progressKey(kIdx, lIdx);
    _levelProgress[pKey] = _levelProgress[pKey] || { learn: false, quiz: false, code: false };
    var codeCompleted = _levelProgress[pKey].code;

    var html = '<div class="code-challenge">';
    html += '<h3>' + escapeHTML(challenge.title) + '</h3>';
    html += '<p class="challenge-desc">' + escapeHTML(challenge.description) + '</p>';

    // Code display
    var codeStr = challenge.code && challenge.code[lang] ? challenge.code[lang] : '';
    html += '<pre><code class="code-block">' + escapeHTML(codeStr) + '</code></pre>';

    if (codeCompleted) {
      html += '<div class="code-complete">';
      html += '<h3>🎉 Level Complete!</h3>';
      html += '<p>Great work!</p>';
      html += '<button class="btn-primary" id="btn-back-to-kingdom">Continue →</button>';
      html += '</div>';
    } else {
      // Challenge type rendering
      if (challenge.type === 'predict-output') {
        html += '<div class="challenge-input">';
        html += '<label>What does this code output?</label>';
        html += '<input type="text" id="code-answer" class="answer-input" placeholder="Type your answer..." />';
        html += '<button class="btn-primary" id="btn-submit-code">Submit Answer</button>';
        html += '</div>';
      } else if (challenge.type === 'fill-blank') {
        html += '<div class="challenge-input">';
        html += '<label>Fill in the blank (___) :</label>';
        html += '<input type="text" id="code-answer" class="answer-input" placeholder="Type the missing code..." />';
        html += '<button class="btn-primary" id="btn-submit-code">Submit Answer</button>';
        html += '</div>';
      } else if (challenge.type === 'multiple-choice') {
        html += '<div class="challenge-options">';
        if (challenge.options) {
          for (var i = 0; i < challenge.options.length; i++) {
            html += '<button class="quiz-option" data-opt="' + i + '">' + escapeHTML(challenge.options[i]) + '</button>';
          }
        }
        html += '</div>';
      }

      // Hint system
      html += '<div class="hint-section">';
      html += '<button class="btn-secondary" id="btn-hint">💡 Need a hint?</button>';
      html += '<div id="hints-display"></div>';
      html += '</div>';

      // Feedback area
      html += '<div id="code-feedback"></div>';
    }

    html += '</div>';
    return html;
  }

  function attachCodeListeners(kIdx, lIdx, lvl) {
    var challenge = lvl.code;
    var pKey = progressKey(kIdx, lIdx);

    // Back to kingdom
    var btnBack = el('btn-back-to-kingdom');
    if (btnBack) {
      btnBack.addEventListener('click', function () {
        app().navigate('kingdom', { kingdomIdx: kIdx });
      });
      return;
    }

    // Submit for text-based challenges
    var btnSubmit = el('btn-submit-code');
    if (btnSubmit) {
      btnSubmit.addEventListener('click', function () {
        var input = el('code-answer');
        var answer = input ? input.value.trim() : '';
        checkCodeAnswer(answer, challenge, kIdx, lIdx);
      });
      var inp = el('code-answer');
      if (inp) inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') btnSubmit.click();
      });
    }

    // Multiple choice options
    document.querySelectorAll('.challenge-options .quiz-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var optIdx = parseInt(this.getAttribute('data-opt'));
        if (optIdx === challenge.correctOption) {
          this.classList.add('correct');
          checkCodeAnswer(challenge.options[optIdx], challenge, kIdx, lIdx, true);
        } else {
          this.classList.add('wrong');
          if (app().playSound) app().playSound('wrong');
          showCodeFeedback(false);
        }
      });
    });

    // Hint button
    var btnHint = el('btn-hint');
    if (btnHint) {
      btnHint.addEventListener('click', function () {
        var hints = challenge.hints || [];
        if (_hintIndex < hints.length) {
          var display = el('hints-display');
          if (display) {
            var hintEl = document.createElement('p');
            hintEl.className = 'hint';
            hintEl.textContent = '💡 Hint ' + (_hintIndex + 1) + ': ' + hints[_hintIndex];
            display.appendChild(hintEl);
            _hintIndex++;
          }
          if (_hintIndex >= hints.length) {
            btnHint.textContent = 'No more hints';
            btnHint.disabled = true;
          }
        }
      });
    }
  }

  function checkCodeAnswer(answer, challenge, kIdx, lIdx, isMultiChoice) {
    var correct = false;
    if (isMultiChoice) {
      correct = true;
    } else {
      var expected = (challenge.answer || '').trim().toLowerCase();
      correct = answer.toLowerCase() === expected;
    }

    if (correct) {
      if (app().playSound) app().playSound('correct');
      showCodeFeedback(true);

      var pKey = progressKey(kIdx, lIdx);
      _levelProgress[pKey].code = true;

      // Complete the level (completeLevel already increments totalChallengesCompleted)
      var player = app().getPlayer();
      var oldLevel = player.level;
      var result = game().completeLevel(player, kIdx, lIdx);
      app().setPlayer(result.player);

      if (result.player.level > oldLevel) {
        if (app().playSound) app().playSound('levelup');
        showToast('⬆️ Level Up! You reached Lv.' + result.player.level + ' ' + game().getLevelTitle(result.player.level) + '!', 'levelup');
      }

      // Check achievements
      var achResult = game().checkNewAchievements(app().getPlayer());
      app().setPlayer(achResult.player);
      if (achResult.newAchievements && achResult.newAchievements.length > 0) {
        achResult.newAchievements.forEach(function (achId) {
          var achDef = game().ACHIEVEMENTS[achId];
          if (achDef) {
            showToast(achDef.icon + ' Achievement: ' + achDef.name, 'achievement');
          }
        });
      }

      animateXPGain(result.xpEarned);
      showToast('🎉 Level Complete! +' + result.xpEarned + ' XP', 'success');

      // Re-render to show completion
      setTimeout(function () {
        renderLevel(kIdx, lIdx, 'code');
        renderHeader();
      }, 1200);
    } else {
      if (app().playSound) app().playSound('wrong');
      showCodeFeedback(false);
    }
  }

  function showCodeFeedback(correct) {
    var fb = el('code-feedback');
    if (!fb) return;
    if (correct) {
      fb.innerHTML = '<div class="feedback-correct">✅ Correct! Well done!</div>';
    } else {
      fb.innerHTML = '<div class="feedback-wrong">❌ Not quite. Try again!</div>';
    }
  }

  // =========================================================================
  // renderBoss
  // =========================================================================
  function renderBoss(kIdx) {
    var player = app().getPlayer();
    var allKingdoms = kingdoms();
    var k = allKingdoms[kIdx];
    var boss = k.boss;
    var questions = boss.questions;
    var qIdx = _bossState.currentQuestion;

    var html = '<div class="screen screen-boss">';
    html += '<div class="boss-container">';
    html += '<h2 class="boss-battle-title">⚔️ BOSS BATTLE ⚔️</h2>';
    html += '<div class="boss-info">';
    html += '<span class="boss-icon-large">👹</span>';
    html += '<h3>' + escapeHTML(boss.name) + '</h3>';
    html += '<p>' + escapeHTML(boss.description) + '</p>';
    html += '</div>';

    // Check game over
    if (player.hearts <= 0) {
      html += '<div class="quiz-gameover">';
      html += '<h3>💔 Out of Hearts!</h3>';
      html += '<p>Take a break and try again later.</p>';
      html += '<button class="btn-primary" id="btn-restore-hearts-boss">💖 Restore Hearts</button>';
      html += '</div>';
      html += '</div></div>';
      mainContent().innerHTML = html;
      setTimeout(function () {
        el('btn-restore-hearts-boss').addEventListener('click', function () {
          var p = game().restoreHearts(app().getPlayer());
          app().setPlayer(p);
          renderBoss(kIdx);
          renderHeader();
          showToast('Hearts restored! ❤️', 'success');
        });
      }, 0);
      return;
    }

    // Finished
    if (_bossState.finished || qIdx >= questions.length) {
      _bossState.finished = true;
      html += '</div></div>';
      mainContent().innerHTML = html;
      app().navigate('boss-result', { kingdomIdx: kIdx, score: _bossState.score, total: questions.length });
      return;
    }

    // Show question
    var q = questions[qIdx];
    var answered = _bossState.answered[qIdx];

    html += '<div class="boss-question">';
    html += '<div class="quiz-progress">Challenge ' + (qIdx + 1) + ' of ' + questions.length + '</div>';
    html += '<h3 class="question-text">' + escapeHTML(q.question) + '</h3>';
    html += '<div class="quiz-options">';

    for (var i = 0; i < q.options.length; i++) {
      var optClass = 'quiz-option';
      if (answered !== undefined) {
        if (i === q.correct) optClass += ' correct';
        else if (i === answered && answered !== q.correct) optClass += ' wrong';
      }
      var disabled = answered !== undefined ? ' disabled' : '';
      html += '<button class="' + optClass + '" data-opt="' + i + '"' + disabled + '>' + escapeHTML(q.options[i]) + '</button>';
    }

    html += '</div>';

    if (answered !== undefined) {
      html += '<div class="quiz-explanation">';
      html += '<p>' + escapeHTML(q.explanation) + '</p>';
      html += '<button class="btn-secondary" id="btn-next-boss-q">Next →</button>';
      html += '</div>';
    }

    html += '</div>';
    html += '</div></div>';
    mainContent().innerHTML = html;

    setTimeout(function () {
      // Option buttons
      document.querySelectorAll('.quiz-option:not([disabled])').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var optIdx = parseInt(this.getAttribute('data-opt'));
          var q2 = questions[_bossState.currentQuestion];
          _bossState.answered[_bossState.currentQuestion] = optIdx;

          if (optIdx === q2.correct) {
            _bossState.score++;
            if (app().playSound) app().playSound('correct');
            var p = app().getPlayer();
            p.totalQuizCorrect = (p.totalQuizCorrect || 0) + 1;
            p.totalQuizAnswered = (p.totalQuizAnswered || 0) + 1;
            app().setPlayer(p);
          } else {
            if (app().playSound) app().playSound('wrong');
            var result = game().loseHeart(app().getPlayer());
            app().setPlayer(result.player);
            var p2 = app().getPlayer();
            p2.totalQuizAnswered = (p2.totalQuizAnswered || 0) + 1;
            app().setPlayer(p2);
            if (result.gameOver) {
              renderBoss(kIdx);
              renderHeader();
              return;
            }
          }

          renderBoss(kIdx);
          renderHeader();
        });
      });

      // Next button
      var btnNext = el('btn-next-boss-q');
      if (btnNext) {
        btnNext.addEventListener('click', function () {
          _bossState.currentQuestion++;
          if (_bossState.currentQuestion >= questions.length) {
            _bossState.finished = true;
          }
          renderBoss(kIdx);
          renderHeader();
        });
      }
    }, 0);
  }

  // =========================================================================
  // renderBossResult
  // =========================================================================
  function renderBossResult(kIdx, score, total) {
    var player = app().getPlayer();
    var allKingdoms = kingdoms();
    var k = allKingdoms[kIdx];
    var victory = score >= 3;

    var html = '<div class="screen screen-boss-result">';
    html += '<div class="boss-container">';

    if (victory) {
      html += '<h2 class="victory-title">🎉 VICTORY! 🎉</h2>';
      html += '<p class="boss-result-text">You defeated <strong>' + escapeHTML(k.boss.name) + '</strong>!</p>';

      // Stars
      var stars = '';
      if (score === 5) stars = '⭐⭐⭐';
      else if (score === 4) stars = '⭐⭐';
      else stars = '⭐';
      html += '<p class="boss-stars">' + stars + '</p>';
      html += '<p class="boss-score">Score: ' + score + '/' + total + '</p>';

      // Award boss completion
      var oldLevel = player.level;
      var result = game().completeBoss(player, kIdx);
      app().setPlayer(result.player);

      if (result.player.level > oldLevel) {
        if (app().playSound) app().playSound('levelup');
        showToast('⬆️ Level Up! You reached Lv.' + result.player.level + ' ' + game().getLevelTitle(result.player.level) + '!', 'levelup');
      }

      var achResult = game().checkNewAchievements(app().getPlayer());
      app().setPlayer(achResult.player);
      if (achResult.newAchievements && achResult.newAchievements.length > 0) {
        achResult.newAchievements.forEach(function (achId) {
          var achDef = game().ACHIEVEMENTS[achId];
          if (achDef) {
            showToast(achDef.icon + ' Achievement: ' + achDef.name, 'achievement');
          }
        });
      }

      html += '<p class="xp-earned">+' + result.xpEarned + ' XP earned!</p>';
      animateXPGain(result.xpEarned);

      if (kIdx >= 4) {
        html += '<h3 class="final-victory">🏆 You conquered all kingdoms! You are a DSA Champion! 🏆</h3>';
      } else {
        html += '<p>The next kingdom awaits!</p>';
      }

      html += '<button class="btn-primary" id="btn-continue-map">Continue →</button>';
    } else {
      html += '<h2 class="defeat-title">💀 DEFEATED 💀</h2>';
      html += '<p class="boss-result-text">The boss was too strong this time...</p>';
      html += '<p class="boss-score">Score: ' + score + '/' + total + '</p>';
      html += '<p>You need at least 3/' + total + ' to pass.</p>';
      html += '<button class="btn-primary" id="btn-try-again">🔄 Try Again</button>';
      html += '<button class="btn-secondary" id="btn-retreat-map">← Retreat to Map</button>';
    }

    html += '</div></div>';
    mainContent().innerHTML = html;

    setTimeout(function () {
      var btnContinue = el('btn-continue-map');
      if (btnContinue) {
        btnContinue.addEventListener('click', function () {
          app().navigate('map');
        });
      }

      var btnRetry = el('btn-try-again');
      if (btnRetry) {
        btnRetry.addEventListener('click', function () {
          _bossState = { currentQuestion: 0, score: 0, answered: [], finished: false };
          app().navigate('boss', { kingdomIdx: kIdx });
        });
      }

      var btnRetreat = el('btn-retreat-map');
      if (btnRetreat) {
        btnRetreat.addEventListener('click', function () {
          app().navigate('map');
        });
      }
    }, 0);

    renderHeader();
  }

  // =========================================================================
  // renderProfile
  // =========================================================================
  function renderProfile() {
    var player = app().getPlayer();
    var xpInfo = game().getXPForNextLevel(player);
    var levelTitle = game().getLevelTitle(player.level);
    var progressPct = Math.min(100, Math.round(xpInfo.progress * 100));

    var quizAccuracy = player.totalQuizAnswered > 0
      ? Math.round((player.totalQuizCorrect / player.totalQuizAnswered) * 100)
      : 0;

    var bossesDefeated = player.completedBosses ? player.completedBosses.length : 0;
    var levelsCompleted = player.completedLevels ? player.completedLevels.length : 0;

    var html = '<div class="screen screen-profile">';
    html += '<button class="btn-back" id="btn-back-map-profile">← Back to Map</button>';

    html += '<div class="profile-card">';
    html += '<h2>👤 ' + escapeHTML(player.name) + '</h2>';
    html += '<p class="profile-level">Level ' + player.level + ' — ' + escapeHTML(levelTitle) + '</p>';
    html += '<p class="profile-xp">Total XP: ' + player.xp + '</p>';
    html += '<div class="xp-bar"><div class="xp-fill" style="width:' + progressPct + '%"></div></div>';
    html += '<p class="xp-text">' + xpInfo.current + ' / ' + xpInfo.needed + ' XP to next level</p>';
    html += '</div>';

    html += '<div class="stats-grid">';
    html += '<div class="stat-card"><span class="stat-icon">🏆</span><span class="stat-label">Levels Completed</span><span class="stat-value">' + levelsCompleted + '</span></div>';
    html += '<div class="stat-card"><span class="stat-icon">📊</span><span class="stat-label">Quiz Accuracy</span><span class="stat-value">' + quizAccuracy + '%</span></div>';
    html += '<div class="stat-card"><span class="stat-icon">🔥</span><span class="stat-label">Current Streak</span><span class="stat-value">' + (player.streak || 0) + ' days</span></div>';
    html += '<div class="stat-card"><span class="stat-icon">⭐</span><span class="stat-label">Best Streak</span><span class="stat-value">' + (player.bestStreak || 0) + ' days</span></div>';
    html += '<div class="stat-card"><span class="stat-icon">👑</span><span class="stat-label">Bosses Defeated</span><span class="stat-value">' + bossesDefeated + '/5</span></div>';
    html += '<div class="stat-card"><span class="stat-icon">💻</span><span class="stat-label">Code Challenges</span><span class="stat-value">' + (player.totalChallengesCompleted || 0) + '</span></div>';
    html += '</div>';

    // Achievements
    html += '<div class="achievements-section">';
    html += '<h3>🏅 Achievements</h3>';
    html += '<div class="achievements-grid">';
    var allAchs = game().ACHIEVEMENTS || {};
    var playerAchs = player.achievements || [];
    var achIds = Object.keys(allAchs);
    for (var i = 0; i < achIds.length; i++) {
      var achId = achIds[i];
      var ach = allAchs[achId];
      var earned = playerAchs.indexOf(achId) !== -1;
      var badgeClass = 'achievement-badge' + (earned ? '' : ' locked');
      html += '<div class="' + badgeClass + '">';
      html += '<span class="ach-icon">' + (earned ? ach.icon : '🔒') + '</span>';
      html += '<span class="ach-name">' + escapeHTML(ach.name) + '</span>';
      html += '<span class="ach-desc">' + escapeHTML(ach.description) + '</span>';
      html += '</div>';
    }
    html += '</div></div>';

    // Reset progress
    html += '<div class="danger-zone">';
    html += '<button class="btn-danger" id="btn-reset">🗑️ Reset Progress</button>';
    html += '</div>';

    html += '</div>';
    mainContent().innerHTML = html;

    setTimeout(function () {
      el('btn-back-map-profile').addEventListener('click', function () {
        app().navigate('map');
      });
      el('btn-reset').addEventListener('click', function () {
        if (confirm('Are you sure you want to reset ALL progress? This cannot be undone!')) {
          localStorage.removeItem('dsaquest-player');
          localStorage.removeItem('dsaquest-state');
          Object.keys(_levelProgress).forEach(function (k) { delete _levelProgress[k]; });
          app().init();
        }
      });
    }, 0);
  }

  // =========================================================================
  // showToast
  // =========================================================================
  function showToast(message, type) {
    type = type || 'info';
    var container = el('toast-container');
    if (!container) return;

    var toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.textContent = message;
    container.appendChild(toast);

    // Auto-remove
    var duration = (type === 'achievement' || type === 'levelup') ? 5000 : 3000;
    setTimeout(function () {
      toast.classList.add('toast-fadeout');
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 500);
    }, duration);
  }

  // =========================================================================
  // animateXPGain
  // =========================================================================
  function animateXPGain(amount) {
    var xpBar = qs('.xp-bar');
    if (!xpBar) return;

    var popup = document.createElement('div');
    popup.className = 'xp-popup';
    popup.textContent = '+' + amount + ' XP';

    var rect = xpBar.getBoundingClientRect();
    popup.style.position = 'fixed';
    popup.style.left = (rect.left + rect.width / 2) + 'px';
    popup.style.top = (rect.top - 10) + 'px';
    document.body.appendChild(popup);

    setTimeout(function () {
      if (popup.parentNode) popup.parentNode.removeChild(popup);
    }, 2000);
  }

  // =========================================================================
  // updateHeader
  // =========================================================================
  function updateHeader() {
    renderHeader();
  }

  // =========================================================================
  // Reset state helpers (called by navigate)
  // =========================================================================
  function resetLearnState() {
    _learnState = { currentSlide: 0 };
  }

  function resetQuizState() {
    _quizState = { currentQuestion: 0, score: 0, answered: [], finished: false };
  }

  function resetBossState() {
    _bossState = { currentQuestion: 0, score: 0, answered: [], finished: false };
  }

  function resetHintState() {
    _hintIndex = 0;
  }

  // =========================================================================
  // Export
  // =========================================================================
  DSAQuest.ui = {
    renderHome: renderHome,
    renderMap: renderMap,
    renderKingdom: renderKingdom,
    renderLevel: renderLevel,
    renderBoss: renderBoss,
    renderBossResult: renderBossResult,
    renderProfile: renderProfile,
    renderHeader: renderHeader,
    showToast: showToast,
    animateXPGain: animateXPGain,
    updateHeader: updateHeader,
    _levelProgress: _levelProgress,
    _resetLearnState: resetLearnState,
    _resetQuizState: resetQuizState,
    _resetBossState: resetBossState,
    _resetHintState: resetHintState
  };

})();
