/**
 * DOM Structure & Element Verification for KEEP OR PASS 🎲
 * Verifies that all required IDs, buttons, containers, and elements are present in index.html.
 */

const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf-8');

let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passedTests++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failedTests++;
  }
}

console.log("=================================================");
console.log("🔍 VERIFYING DOM STRUCTURE & IDs IN index.html");
console.log("=================================================\n");

// Required Element IDs from Requirements
const requiredIds = [
  // Screens
  "screen-start",
  "screen-setup",
  "screen-game",
  "screen-gameover",

  // Start Screen
  "btn-start-game",
  "btn-how-to-play",

  // Setup Screen
  "team-count-selector",
  "teams-input-container",
  "round-count-selector",
  "setting-timer",
  "setting-deck-type",
  "btn-setup-back",
  "btn-launch-game",

  // Live Scoreboard
  "live-scoreboard-bar",
  "scoreboard-teams-list",

  // Turn Header
  "header-round-text",
  "header-turn-icon",
  "header-turn-text",
  "active-team-avatar",
  "active-team-title",
  "active-turn-subtitle",

  // Stages
  "stage-question",
  "stage-incorrect",
  "stage-correct",
  "stage-mystery",
  "stage-reveal",

  // Question Phase
  "question-category-tag",
  "question-text",
  "options-grid",
  "btn-teacher-correct",
  "btn-teacher-incorrect",

  // Incorrect Phase
  "incorrect-revealed-answer",
  "incorrect-explanation",
  "btn-incorrect-next",

  // Correct Phase
  "correct-revealed-answer",
  "correct-explanation",
  "btn-correct-continue",

  // Mystery Phase & PASS Target Selection
  "mystery-card-elem",
  "keep-pass-main-choice",
  "btn-choice-keep",
  "btn-choice-pass",
  "pass-target-selection",
  "pass-target-teams-grid",
  "btn-pass-target-back",

  // Reveal Phase
  "reveal-pass-transfer-banner",
  "reveal-headline",
  "reveal-commentary",
  "reveal-card-points",
  "math-target-team-name",
  "math-prev-score",
  "math-new-score",
  "math-passer-note",
  "btn-reveal-next",

  // Final Screen
  "winner-headline",
  "podium-rankings",
  "btn-play-again",
  "btn-gameover-menu",

  // Modal
  "modal-how-to-play",
  "btn-close-rules",
  "confetti-canvas"
];

console.log(`Checking ${requiredIds.length} critical element IDs...`);
requiredIds.forEach(id => {
  const exists = html.includes(`id="${id}"`);
  assert(exists, `Element with id="${id}" exists`);
});

// Check critical texts
console.log("\nChecking essential texts and titles...");
assert(html.includes("KEEP OR PASS"), "Contains title 'KEEP OR PASS'");
assert(html.includes("Answer correctly. Take the risk. Win the game."), "Contains subtitle 'Answer correctly. Take the risk. Win the game.'");
assert(html.includes("KEEP ✅"), "Contains KEEP button text");
assert(html.includes("PASS ➡️"), "Contains PASS button text");
assert(html.includes("TEACHER ANSWER CONTROL"), "Contains Teacher Control label");
assert(html.includes("PASS TO WHICH TEAM?"), "Contains PASS Target Prompt label");

console.log("\n=================================================");
console.log(`📊 DOM VERIFICATION RESULTS: ${passedTests} Passed, ${failedTests} Failed`);
console.log("=================================================");

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log("✨ ALL DOM VERIFICATIONS PASSED!\n");
}
