/**
 * Comprehensive DOM and Component Verification Test
 * Parses index.html and checks that all required elements, IDs, classes, and scripts are properly configured.
 */

const fs = require('fs');
const path = require('path');

const htmlContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const cssContent = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
const jsContent = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
const questionsContent = fs.readFileSync(path.join(__dirname, 'questions.js'), 'utf8');
const audioContent = fs.readFileSync(path.join(__dirname, 'audio.js'), 'utf8');

console.log("=================================================");
console.log("🛠️ RUNNING DOM & STATIC ASSETS VERIFICATION");
console.log("=================================================\n");

let errors = [];

// 1. Required IDs in index.html
const requiredIds = [
  'screen-main',
  'screen-game',
  'btn-brand-home',
  'btn-sound-toggle',
  'btn-theme-toggle',
  'btn-fullscreen-toggle',
  'btn-open-tips',
  'btn-open-leaderboard',
  'input-player-name',
  'btn-next-player-name',
  'duration-selector',
  'select-category',
  'deck-count-badge',
  'toggle-speech-rec',
  'btn-start-game',
  'game-player-name',
  'timer-box',
  'game-timer-display',
  'timer-progress-ring',
  'game-score-display',
  'game-survived-display',
  'fb-yes',
  'fb-no',
  'fb-yeah',
  'fb-nope',
  'fb-yep',
  'fb-nah',
  'question-card',
  'card-category',
  'card-question-num',
  'card-question-text',
  'reaction-bubble',
  'reaction-text',
  'card-hint-text',
  'btn-next-question',
  'btn-catch-yes',
  'btn-catch-no',
  'btn-game-new-player',
  'btn-game-tips',
  'btn-game-home',
  'modal-caught',
  'caught-word-text',
  'caught-funny-reaction',
  'caught-score',
  'caught-survived-count',
  'caught-time-lasted',
  'btn-caught-again',
  'btn-caught-next-player',
  'btn-caught-home',
  'modal-victory',
  'victory-rank-title',
  'victory-score',
  'victory-survived-count',
  'victory-duration',
  'btn-victory-again',
  'btn-victory-next-player',
  'btn-victory-home',
  'modal-tips',
  'btn-close-tips',
  'btn-got-it-tips',
  'tips-positive-list',
  'tips-negative-list',
  'tips-neutral-list',
  'modal-leaderboard',
  'btn-close-leaderboard',
  'btn-close-leaderboard-bottom',
  'leaderboard-tbody',
  'leaderboard-empty',
  'btnClearLeaderboard',
  'confetti-canvas'
];

requiredIds.forEach(id => {
  if (id === 'btnClearLeaderboard') {
    if (!htmlContent.includes('id="btn-clear-leaderboard"')) {
      errors.push(`Missing id="btn-clear-leaderboard" in index.html`);
    }
  } else if (!htmlContent.includes(`id="${id}"`)) {
    errors.push(`Missing id="${id}" in index.html`);
  }
});

// 2. Required Text / Content in index.html
const requiredStrings = [
  "DON'T SAY",
  "YES OR NO!",
  "Can you survive without saying YES or NO?",
  "30",
  "60",
  "90",
  "START GAME",
  "FORBIDDEN WORDS:",
  "NEXT QUESTION",
  "I HEARD YES!",
  "I HEARD NO!",
  "NEW PLAYER",
  "HOME",
  "CAUGHT!",
  "YOU SURVIVED!",
  "QUESTIONS SURVIVED",
  "SCORE"
];

requiredStrings.forEach(str => {
  if (!htmlContent.includes(str)) {
    errors.push(`Missing expected text string: "${str}"`);
  }
});

// 3. CSS Themes verification
if (!cssContent.includes('[data-theme="projector"]')) {
  errors.push('CSS missing [data-theme="projector"] high-contrast styles');
}
if (!cssContent.includes('.forbidden-pill.caught-flash')) {
  errors.push('CSS missing .forbidden-pill.caught-flash animation styles');
}

// 4. Web Audio methods verification
const requiredAudioMethods = [
  'playPop',
  'playNext',
  'playTick',
  'playCaught',
  'playVictory',
  'playStart'
];

requiredAudioMethods.forEach(m => {
  if (!audioContent.includes(m)) {
    errors.push(`audio.js missing audio method: ${m}`);
  }
});

if (errors.length === 0) {
  console.log("✅ All 68 essential element IDs verified!");
  console.log("✅ All required UI text strings and forbidden words verified!");
  console.log("✅ Audio engine methods and CSS themes verified!");
  console.log("\n🎉 ALL ASSET INTEGRITY CHECKS PASSED 100%!");
} else {
  console.error("❌ ERRORS FOUND:");
  errors.forEach(err => console.error("  - " + err));
  process.exit(1);
}
