# KEEP OR PASS 🎲 — Interactive Classroom English Game

> **"Answer correctly. Take the risk. Win the game."**
> A modern TV game-show style interactive browser game designed for **7th and 8th Grade English students (CEFR A2–B1 Level / Ages 12–14)**.

---

## 🌟 Overview

**KEEP OR PASS 🎲** is a team-based classroom game that combines English curriculum knowledge with suspenseful decision-making. Teams take turns answering 7th/8th-grade curriculum questions. Only correct answers earn the right to play the **Mystery Card**. Teams must then decide whether to **KEEP** the unknown points (which can be positive or negative) or **PASS** the mystery card to another team before the value is revealed!

---

## 🎮 Core Game Flow

```
[ START GAME ]
       ↓
[ TEAM SETUP ] (2–6 Teams, Custom Names, 5/10/15/20 Rounds, Timer)
       ↓
[ ROUND SYSTEM ] (Teams play in strict turn order)
       ↓
[ QUESTION PHASE ]
  - English question displayed with 4 choices (A, B, C, D)
  - Students discuss verbally in class
  - Teacher controls result: [ ✅ CORRECT ] or [ ❌ INCORRECT ]
       ↓
  ┌─────────────────────────┴─────────────────────────┐
  ▼                                                   ▼
[ INCORRECT ]                                       [ CORRECT ]
  - ❌ Incorrect banner                               - 🎉 Correct banner
  - Shows correct answer & learning tip               - "YOU EARNED A KEEP OR PASS CHANCE!"
  - 0 POINTS awarded                                  - [ CONTINUE ] button
  - No Keep or Pass                                   - Mystery Card appears: 🎁 MYSTERY CARD (???)
  - [ NEXT TEAM ] → Turn ends                         - Team chooses:
                                                        • [ KEEP ✅ ]: Current team keeps card.
                                                          Card is revealed (+/- points applied to active team).
                                                        • [ PASS ➡️ ]: Current team chooses TARGET OPPONENT TEAM.
                                                          Card is revealed (+/- points applied to receiving team).
                                                          Active team's score remains safe (0 pts change).
                                                      - [ NEXT TEAM ] → Advances to next team in normal order
       ↓
[ FINAL PODIUM ] (After all rounds complete)
  - 🏆 Final Scores Ranked (1st, 2nd, 3rd...)
  - 👑 Champion Announcement with celebratory confetti
  - Match MVP Awards (Accuracy, Biggest Gambler, Best Dodger)
  - [ PLAY AGAIN ] & [ MAIN MENU ]
```

---

## 🕹️ Teacher Controls & Keyboard Shortcuts

| Key | Action | Context |
| :--- | :--- | :--- |
| **`C`** or **`1`** | **Mark Correct** | Question Phase |
| **`X`** or **`2`** | **Mark Incorrect** | Question Phase |
| **`K`** | **Choose KEEP** | Mystery Card Phase |
| **`P`** | **Choose PASS** | Mystery Card Phase |
| **`1` - `9`** | **Select Target Team** | PASS Target Selection Phase |
| **`Esc`** / **`Backspace`** | **Back to Keep/Pass** | PASS Target Selection Phase |
| **`Space`** or **`Enter`** | **Continue / Next Team** | Feedback & Reveal Phase |

---

## 📚 English Curriculum Topics (165+ Questions)

- **Tenses**: Simple Past (regular & irregular verbs), Simple Present, Present Continuous, Future (`will` vs. `going to`), Past Continuous, Present Perfect basics
- **Grammar**: Modal verbs (`can`, `must`, `should`, `have to`), Comparatives & Superlatives, Prepositions of place & time, Adverbs of frequency & manner, Conjunctions (`because`, `so`, `but`, `although`), Quantifiers (`much`, `many`, `a few`), Pronouns & Possessives
- **Vocabulary & Communication**: School, Daily routines, Chores, Food & Health, Technology, Animals & Nature, Sports, Opposites & Synonyms, Social conversations, Reading riddles & logic

---

## 🛠️ Running the Test & Build Suite

```bash
# Run all verification tests
npm test

# Build production bundle to public/
npm run build
```

---

## 🎨 Visual Design & Tech Stack

- **Vanilla HTML5 & CSS3**: Glassmorphism, 3D flip card animations, glowing neon accents, and responsive layout for interactive whiteboards and projectors.
- **Web Audio API**: 100% synthesized sound effects (correct chimes, buzzers, suspense drumrolls, fanfares, timer ticks) with zero external MP3 dependencies.
- **HTML5 Canvas Particle Confetti**: Dynamic celebration animations for winners.
