# DSA Quest — Interface Specification

All JS files share the `window.DSAQuest` namespace. Files are loaded in this order:
data.js → game.js → visualizer.js → ui.js → app.js

## DOM Structure (index.html provides this)
```html
<div id="app">
  <header id="header"></header>
  <main id="main-content"></main>
  <div id="toast-container"></div>
</div>
```

## State (managed by app.js, persisted in localStorage key "dsaquest-state")
```js
{
  screen: 'home' | 'map' | 'kingdom' | 'level' | 'profile',
  currentKingdom: number,  // index into DSAQuest.kingdoms
  currentLevel: number,    // index into kingdom.levels
  language: 'python' | 'cpp' | 'java',
}
```

## Player (managed by game.js, persisted in localStorage key "dsaquest-player")
```js
{
  name: string,
  xp: number,
  level: number,          // derived from XP thresholds
  hearts: number,
  maxHearts: 5,
  streak: number,
  bestStreak: number,
  lastPlayed: string,     // ISO date string
  completedLevels: [],    // e.g. ['k0-l0', 'k0-l1', 'k1-l0']
  completedBosses: [],    // e.g. ['k0', 'k1']
  achievements: [],       // achievement id strings
  totalQuizCorrect: number,
  totalQuizAnswered: number,
  totalChallengesCompleted: number,
}
```

## Module: DSAQuest.kingdoms (from data.js)
An array of kingdom objects:
```js
[
  {
    id: string,            // e.g. 'starter-village'
    name: string,          // e.g. '🌱 Starter Village'
    icon: string,          // emoji
    description: string,
    color: string,         // CSS color for theming
    levels: [
      {
        id: string,
        name: string,
        icon: string,
        learn: {
          slides: [
            {
              title: string,
              content: string,     // HTML string
              code: { python: string, cpp: string, java: string },  // optional
              visual: string       // optional: 'array','linkedlist','tree','stack','queue','hashtable','sorting','graph','none'
            }
          ]
        },
        quiz: [
          {
            question: string,
            options: string[],     // 4 options
            correct: number,       // 0-based index
            explanation: string
          }
        ],
        code: {
          title: string,
          description: string,
          type: 'predict-output' | 'fill-blank' | 'multiple-choice',
          prompt: string,
          code: { python: string, cpp: string, java: string },
          answer: string,          // for predict-output and fill-blank
          options: string[],       // for multiple-choice (4 options)
          correctOption: number,   // for multiple-choice
          hints: string[]
        }
      }
    ],
    boss: {
      name: string,
      description: string,
      questions: [                 // 5 quiz-format questions, harder
        { question, options, correct, explanation }
      ]
    }
  }
]
```

## Module: DSAQuest.game (from game.js)
```js
{
  XP_PER_LEVEL: [0, 100, 250, 500, 800, 1200, 1800, 2500, 3500, 5000],
  LEVEL_TITLES: ['Novice','Apprentice','Squire','Knight','Warrior','Mage','Master','Grandmaster','Legend','Champion'],
  ACHIEVEMENTS: { [id]: { name, icon, description, condition } },

  initPlayer(name): player,
  loadPlayer(): player | null,
  savePlayer(player): void,
  addXP(player, amount): { player, leveledUp, newLevel, oldLevel },
  loseHeart(player): { player, heartsLeft, gameOver },
  restoreHearts(player): player,
  completeLevel(player, kIdx, lIdx): { player, xpEarned },
  completeBoss(player, kIdx): { player, xpEarned },
  isLevelCompleted(player, kIdx, lIdx): boolean,
  isKingdomUnlocked(player, kIdx): boolean,  // kingdom 0 always unlocked; others need previous boss completed
  isBossUnlocked(player, kIdx): boolean,     // all levels in kingdom completed
  isKingdomCompleted(player, kIdx): boolean,  // boss completed
  checkStreak(player): { player, streakBroken },
  checkNewAchievements(player): { player, newAchievements: string[] },
  getLevelTitle(level): string,
  getXPForNextLevel(player): { current, needed, progress },
}
```

## Module: DSAQuest.ui (from ui.js)
```js
{
  renderHome(): void,          // Welcome screen with name input and start button
  renderMap(): void,           // Adventure map with 5 kingdoms
  renderKingdom(kIdx): void,   // Level list for a kingdom
  renderLevel(kIdx, lIdx, tab): void,  // tab: 'learn'|'quiz'|'code'
  renderBoss(kIdx): void,      // Boss battle screen
  renderBossResult(kIdx, score, total): void,
  renderProfile(): void,       // Player stats and achievements
  renderHeader(): void,        // Top bar: hearts, XP, level, language selector, profile button
  showToast(msg, type): void,  // type: 'success','error','info','achievement','levelup'
  animateXPGain(amount): void, // Brief XP popup animation
}
```

## Module: DSAQuest.visualizer (from visualizer.js)
```js
{
  init(containerId): void,     // creates a canvas inside the container
  drawArray(arr, highlights, labels): void,
  drawLinkedList(values): void,
  drawStack(values): void,
  drawQueue(values): void,
  drawTree(rootNode): void,    // rootNode: { value, left, right }
  drawHashTable(buckets): void,
  drawGraph(nodes, edges): void,
  animateBubbleSort(arr): Promise,
  animateMergeSort(arr): Promise,
  animateBinarySearch(arr, target): Promise,
  animateLinearSearch(arr, target): Promise,
  clear(): void,
  destroy(): void,
}
```

## Module: DSAQuest.app (from app.js)
```js
{
  init(): void,                // Called on DOMContentLoaded. Loads player, checks streak, renders.
  navigate(screen, params): void,  // params: { kingdomIdx, levelIdx, tab, score, total }
  getState(): state,
  setState(partial): void,     // merges partial into state, persists
  getPlayer(): player,
  setPlayer(player): void,     // persists
  playSound(type): void,       // type: 'click','correct','wrong','levelup','achievement','boss'
}
```

## Events / Interactions

### Home Screen
- User enters name, clicks "Start Adventure" → app.navigate('map')
- If player exists in localStorage, skip to map

### Map Screen
- Click on unlocked kingdom → app.navigate('kingdom', { kingdomIdx })
- Locked kingdoms show lock icon and are not clickable

### Kingdom Screen
- Shows all levels + boss (if unlocked)
- Click on level → app.navigate('level', { kingdomIdx, levelIdx, tab: 'learn' })
- Completed levels show ✅

### Level Screen
- 3 tabs: Learn, Quiz, Code
- Learn: slides with prev/next navigation. Code blocks shown in selected language. If slide has `visual`, render DSAQuest.visualizer in a container.
- Quiz: one question at a time, click option, show feedback (green/red + explanation). Wrong = lose heart. Track score. After all questions, show results with XP earned.
- Code: show challenge prompt, code block, answer input. Check answer. Show hints on request.
- When all 3 tabs completed → level complete → XP earned → toast → update player

### Boss Battle
- 5 hard questions, timed feel (dramatic UI, not actual timer)
- Same as quiz but with boss theming
- Score ≥ 3/5 → boss defeated → next kingdom unlocked

### Profile
- Show stats: XP, level, completed levels, streak, achievements
- Achievement badges grid

## CSS Class Conventions
- `.screen` - wrapper for each screen
- `.screen-home`, `.screen-map`, `.screen-kingdom`, `.screen-level`, `.screen-boss`, `.screen-profile`
- `.kingdom-node` - map node
- `.kingdom-node.locked` - locked
- `.kingdom-node.completed` - completed
- `.kingdom-node.current` - current
- `.level-card` - level card
- `.level-card.completed` - completed
- `.tab-btn` - tab button
- `.tab-btn.active` - active tab
- `.slide` - learn slide
- `.quiz-option` - quiz answer option
- `.quiz-option.correct` - correct answer highlight
- `.quiz-option.wrong` - wrong answer highlight
- `.code-block` - code display
- `.toast` - toast notification
- `.toast-success`, `.toast-error`, `.toast-info`, `.toast-achievement`, `.toast-levelup`
- `.xp-bar` - XP progress bar
- `.heart` - heart icon
- `.heart.empty` - lost heart
- `.achievement-badge` - achievement display
- `.btn-primary` - primary action button
- `.btn-secondary` - secondary button
- `.boss-container` - boss battle wrapper
- `.visualizer-container` - for canvas visualizations
