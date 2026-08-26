# 🚫 DON'T SAY YES OR NO! - Middle School English Game

An interactive, high-energy classroom web game crafted specifically for **7th and 8th grade English learners (A2–B1 CEFR level)**.

![Don't Say Yes or No](https://img.shields.io/badge/CEFR-A2--B1-indigo?style=for-the-badge)
![Web Audio API](https://img.shields.io/badge/Sound-Web%20Audio%20API-emerald?style=for-the-badge)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-0%20(Pure%20HTML%2FCSS%2FJS)-blue?style=for-the-badge)

---

## 🎯 Game Concept

1. One student is the **PLAYER** in the hot seat.
2. The teacher or classmates ask the student the question shown on the screen.
3. The player must answer **without using any forbidden word**:
   - ❌ **YES**
   - ❌ **NO**
   - ❌ **YEAH**
   - ❌ **NOPE**
   - ❌ **YEP**
   - ❌ **NAH**
4. If the player answers safely, the host clicks **`[ NEXT QUESTION ]`** to award **+1 point** and flip to the next question.
5. If the player slips up and says any forbidden word, the host or classmates press **`[ 🚨 I HEARD YES! ]`** or **`[ 🚨 I HEARD NO! ]`** to catch them!
6. Survive until the countdown timer hits 0 to win the round and trigger the victory celebration!

---

## ✨ Features

- 🎮 **Game-Show Challenge Aesthetic**: Vibrant dark theme with neon glows, card flip animations, and energetic UI.
- 📽️ **Projector / Daylight High-Contrast Mode**: 1-click toggle for bright classrooms with sharp legibility.
- ⏱️ **Real-Time Countdown Timer**: 30s, 60s, or 90s round lengths with visual SVG progress ring, danger pulses, and audio ticking.
- 📚 **180+ Curated Questions**: Across 8 middle-school-friendly categories (Food, Gaming, School, Pop Culture, Animals, Sports, Habits, and Tricky Bait Traps).
- 🔄 **Strict Non-Repeating Deck**: Questions never repeat within the same game.
- 🔊 **100% Web Audio API Sound Effects**: Zero external mp3 downloads or network dependencies (Tick-tock, buzzer, fanfare, applause, success chimes).
- 💡 **A2–B1 Survival Guide Drawer**: In-game cheat sheet teaching students alternative answers (*"Definitely!", "Never!", "Of course!", "I don't think so!", "Sometimes!"*).
- 🏆 **Classroom Scoreboard**: Tracks scores across `Player 1`, `Player 2`, etc. during a class period.
- 🎤 **Optional Voice Assistant Mode**: Experimental browser speech recognition for auto-catching forbidden words.

---

## ⌨️ Keyboard Shortcuts for Teachers & Hosts

| Key | Action |
|-----|--------|
| <kbd>Space</kbd> or <kbd>→</kbd> | **Next Question** (Award +1 point & flip card) |
| <kbd>Y</kbd> | **Catch "YES / YEAH / YEP"** 🚨 |
| <kbd>N</kbd> | **Catch "NO / NOPE / NAH"** 🚨 |
| <kbd>P</kbd> | **Next Player** (Advance to next student) |
| <kbd>R</kbd> or <kbd>Enter</kbd> | **Play Again / Restart** |
| <kbd>H</kbd> | **Home / Main Menu** |
| <kbd>F</kbd> | **Toggle Fullscreen Projector Mode** |
| <kbd>M</kbd> | **Mute / Unmute Sound Effects** |

---

## 🚀 How to Run Locally

You can open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari) or serve it with any local static server:

```bash
# Using Python
python -m http.server 8000

# Using Node / npx
npx serve .
```
