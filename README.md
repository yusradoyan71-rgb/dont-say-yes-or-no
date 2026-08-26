# ⚡ English Taboo - Classroom Game (A1–A2)

An interactive, projector-optimized **English Taboo game** designed specifically for **7th and 8th-grade students** learning English as a foreign language (CEFR A1–A2 level).

Built with modern vanilla HTML5, CSS3, and JavaScript — **100% offline, zero installations, and zero server dependencies**.

---

## 🚀 How to Start the Game

You can run the game directly on any Windows PC or laptop:

1. **Quickest Way**:
   - Double-click `index.html` (or right-click → *Open with Google Chrome / Microsoft Edge / Firefox*).
2. **Via Local Server (Optional)**:
   - Run `npx serve` or `python -m http.server 8000` inside this folder and open `http://localhost:8000`.

---

## 🎮 How to Play in the Classroom

1. **Setup Match**:
   - Enter your **Team Names** (e.g., *Lions* vs *Eagles*, or *Team A* vs *Team B*).
   - Select **Number of Rounds** (3, 5, 8, or 10 rounds).
   - Set the **Turn Timer** (30s, 45s, 60s, or 90s — *60 seconds recommended*).
   - Pick a starting team or let the **Coin Toss** decide.
   - Choose a specific **Topic Category** (e.g., *School*, *Daily Routines*, *Food*, *Jobs*) or play with **All Categories**.
2. **Gameplay Rules**:
   - One student from the active team steps up to the screen as the **Speaker**.
   - The speaker must describe the **Main English Word** at the top of the card to their teammates.
   - **THE RULE**: The speaker **CANNOT say the main word OR any of the 5 forbidden words** written underneath it!
   - Teammates shout out guesses.
3. **Scoring Buttons & Actions**:
   - **✓ Correct (+1 point)**: Click or press <kbd>Space</kbd> / <kbd>C</kbd> when teammates guess the word.
   - **✕ Taboo (-1 point)**: Click or press <kbd>X</kbd> / <kbd>T</kbd> if the speaker accidentally uses a forbidden word.
   - **⏭ Pass (0 points)**: Click or press <kbd>P</kbd> / <kbd>→</kbd> if the card is too difficult.
   - **⏸ Pause**: Click or press <kbd>Esc</kbd> if the classroom needs a quick break or explanation.
4. **Turn Intermission**:
   - When the countdown reaches `0`, the turn ends with a fun sound effect.
   - A recap screen displays the score gained and announces the next team.
   - The next speaker walks to the board, and clicking **"Ready! Start Turn"** begins their turn.
5. **Winner Ceremony**:
   - After all rounds are finished, a victory screen triggers a **confetti explosion**, announces the winning team, and displays the complete match statistics!

---

## ⌨️ Keyboard & Wireless Presenter Shortcuts

Ideal for teachers using a wireless clicker or keyboard at the front desk:

| Key | Action |
| :--- | :--- |
| <kbd>Space</kbd> or <kbd>C</kbd> or <kbd>↑</kbd> | **✓ Correct (+1 Point)** |
| <kbd>X</kbd> or <kbd>T</kbd> or <kbd>↓</kbd> | **✕ Taboo (-1 Point)** |
| <kbd>P</kbd> or <kbd>→</kbd> | **⏭ Pass (0 Points)** |
| <kbd>S</kbd> | **🔊 Hear Word Pronunciation (Text-to-Speech)** |
| <kbd>Esc</kbd> | **⏸ Pause / Resume Game** |
| <kbd>F11</kbd> | **⛶ Toggle Fullscreen Mode** |

---

## 📽️ Projector & Classroom Features

- **☀️ Daylight / Projector Mode**: Click the Sun/Moon icon in the top header to toggle between **Neon Game Show (Dark Mode)** and **Daylight High-Contrast (Light Mode)** for bright classrooms.
- **⛶ One-Click Fullscreen**: Maximizes the screen for interactive smartboards (Vestel/Promethean/SMART Board) and classroom projectors.
- **🔊 Built-in Sound Engine**: Generated in real-time via Web Audio API (cheerful chime for correct guesses, buzzers for taboos, urgent countdown ticking for the last 10 seconds, and victory fanfare).
- **🗣️ Audio Pronunciation**: Click the speaker icon `🔊` on any card to hear the native English pronunciation.
- **📚 Deck Inspector & Custom Cards**: Click the book icon `📚` to search through all 218 cards or add your own weekly curriculum vocabulary words on the fly!

---

## 📦 Vocabulary Deck Breakdown (218 Cards)

Specially curated for 7th & 8th Grade Middle School English curriculum (CEFR A1–A2):

1. **School & Education** (15 cards)
2. **Family & People** (12 cards)
3. **Food & Drinks** (20 cards)
4. **Animals & Nature** (20 cards)
5. **Jobs & Professions** (15 cards)
6. **Hobbies, Sports & Entertainment** (15 cards)
7. **Daily Routines & Chores** (10 cards)
8. **Places in Town** (14 cards)
9. **Transportation** (10 cards)
10. **Clothes & Accessories** (12 cards)
11. **Body & Health** (12 cards)
12. **Weather & Seasons** (10 cards)
13. **Technology & Media** (12 cards)
14. **Common Verbs** (14 cards)
15. **Common Adjectives & Feelings** (15 cards)
16. **House & Furniture** (12 cards)
*(Plus unlimited custom cards added via the Deck Inspector)*

---

## 📁 File Structure

```
english-taboo-game/
├── index.html     # Semantic HTML5 layout and game screens
├── styles.css     # Responsive, high-contrast projector design system
├── cards.js       # Database of 218 A1–A2 vocabulary cards
├── audio.js       # Zero-dependency Web Audio API sound synthesizer
├── app.js         # Game controller, timer, hotkeys, speech & confetti
└── README.md      # User and teacher guide
```
