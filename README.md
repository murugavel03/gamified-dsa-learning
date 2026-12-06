# ⚔️ DSA Quest — Gamified Data Structures & Algorithms

An interactive RPG-style web game to learn **Programming & Data Structures & Algorithms (DSA)** from scratch to advanced — supporting **Python**, **C++**, and **Java**.

## ✨ Features

- **5 Progressive Kingdoms** (20 levels + 5 Boss Battles):
  1. **🌱 Starter Village** — Hello World, Variables & Data Types, Conditionals, Loops
  2. **⚔️ Array Fortress** — Arrays Intro, Array Operations, Linear Search, Binary Search
  3. **🏰 LinkedList Castle** — Linked Lists, Stacks, Queues, Hash Tables
  4. **🌲 Tree of Wisdom** — Binary Trees, Tree Traversals, Binary Search Trees, Heaps
  5. **🐉 Dragon's Algorithm Lair** — Bubble Sort, Merge Sort, Recursion, Dynamic Programming
- **Multi-Language Switcher** — Toggle between **Python**, **C++**, and **Java** anytime.
- **3 Learning Modes per Level** — 📖 Learn (slides + HTML5 Canvas visualizers), ❓ Quiz, and 💻 Code Challenge.
- **RPG Progression** — XP & 10 player levels, 5 hearts, daily streaks, 14 achievements, and synthesized Web Audio sound effects.
- **Offline Ready** — Pure HTML/CSS/Vanilla JS with `localStorage` persistence.

## 🚀 Getting Started

### Option 1: Run with Node.js
```bash
npm start
```
Then open `http://localhost:8080` in your browser.

### Option 2: Open Directly
Open `index.html` directly in any modern web browser.

## 📁 Project Structure

```text
├── index.html          # Main HTML entry point
├── server.js           # Lightweight Node.js static server
├── package.json        # Project scripts
├── SPEC.md             # Architecture & interface specification
├── css/
│   └── style.css       # Dark RPG fantasy UI & animations
└── js/
    ├── data.js         # 5 kingdoms, 20 levels, 5 bosses (Python/C++/Java)
    ├── game.js         # XP, leveling, hearts, streaks, achievements
    ├── visualizer.js   # Canvas 2D data structure & algorithm visualizers
    ├── ui.js           # Screen renderers & toast notifications
    └── app.js          # Routing, persistence, Web Audio sound effects
```
