# Pomodoro Assistant (v2)

**Focus. Automate. Execute.**

A privacy-focused, offline-first Pomodoro timer designed to reduce decision fatigue through routine-based automation.

## Core Philosophy
- **Offline First**: Zero external dependencies. Works entirely in the browser.
- **Privacy Centric**: All data lives in `localStorage`. Nothing leaves your device.
- **Routine Based**: Pre-loaded contexts for Work, Cleaning, and Daily Tasks.

## Architecture
Built on **Vanilla JavaScript (ES6 Modules)** with a strict separation of concerns:
- **Pure Logic**: `timer.js`, `tasks.js`, `supplies.js` (No DOM, No Side Effects).
- **Data Layer**: `sessions.js`, `settings.js` (LocalStorage management).
- **Orchestration**: `ui.js` (The only module allowed to touch the DOM).

## Getting Started
1. Clone the repository.
2. Open `index.html` in any modern browser.
3. Select a Routine and Start the Timer.

## License
Copyright (c) 2026 Antigravity. All Rights Reserved.
