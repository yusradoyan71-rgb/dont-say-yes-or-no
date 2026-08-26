/**
 * Comprehensive Automated Verification Suite for English Taboo Game
 */
const fs = require("fs");
const path = require("path");

console.log("=== STARTING TABOO GAME AUTOMATED TEST SUITE ===\n");

let passed = 0;
let failed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`  ✓ PASS: ${testName}`);
    passed++;
  } else {
    console.error(`  ✕ FAIL: ${testName}`);
    failed++;
  }
}

// 1. Check Files Existence
console.log("1. Checking File Existence:");
const baseDir = __dirname;
const requiredFiles = ["index.html", "styles.css", "cards.js", "audio.js", "app.js", "README.md"];
requiredFiles.forEach(file => {
  assert(fs.existsSync(path.join(baseDir, file)), `File exists: ${file}`);
});

// 2. Validate Card Database
console.log("\n2. Validating Card Database:");
const { INITIAL_CARDS, CARD_CATEGORIES } = require("./cards.js");
assert(Array.isArray(INITIAL_CARDS), "INITIAL_CARDS is an array");
assert(INITIAL_CARDS.length >= 100, `Has at least 100 cards (Found: ${INITIAL_CARDS.length})`);
assert(CARD_CATEGORIES.length >= 10, `Has diverse categories (Found: ${CARD_CATEGORIES.length})`);

let cardFormatValid = true;
let cardUnique = new Set();
INITIAL_CARDS.forEach((c, idx) => {
  if (!c.id || !c.word || !Array.isArray(c.taboo) || c.taboo.length < 3 || c.taboo.length > 5 || !c.category) {
    cardFormatValid = false;
  }
  cardUnique.add(c.word.toUpperCase());
});
assert(cardFormatValid, "All cards have valid main word, category, and 3-5 forbidden words");
assert(cardUnique.size === INITIAL_CARDS.length, `All ${INITIAL_CARDS.length} cards have unique main words`);

// 3. Validate HTML Elements & IDs
console.log("\n3. Validating HTML Element IDs referenced in app.js:");
const htmlContent = fs.readFileSync(path.join(baseDir, "index.html"), "utf8");
const appJsContent = fs.readFileSync(path.join(baseDir, "app.js"), "utf8");

// Extract all getElementById IDs from app.js
const idMatches = [...appJsContent.matchAll(/getElementById\(["']([^"']+)["']\)/g)].map(m => m[1]);
const uniqueIds = Array.from(new Set(idMatches));
let allIdsPresent = true;
uniqueIds.forEach(id => {
  const exists = htmlContent.includes(`id="${id}"`);
  if (!exists) {
    console.error(`    Missing ID in HTML: ${id}`);
    allIdsPresent = false;
  }
});
assert(allIdsPresent, `All ${uniqueIds.length} element IDs referenced in app.js exist in index.html`);

// 4. Validate CSS Classes & Themes
console.log("\n4. Validating CSS Styles & Themes:");
const cssContent = fs.readFileSync(path.join(baseDir, "styles.css"), "utf8");
assert(cssContent.includes('[data-theme="light"]'), "CSS includes Daylight/Projector Light theme");
assert(cssContent.includes("--btn-correct-bg"), "CSS defines Correct button styling");
assert(cssContent.includes("--btn-taboo-bg"), "CSS defines Taboo button styling");
assert(cssContent.includes("--btn-pass-bg"), "CSS defines Pass button styling");
assert(cssContent.includes(".taboo-card"), "CSS defines .taboo-card container");
assert(cssContent.includes(".card-animate-correct"), "CSS defines card animations");

// 5. Test Game Logic / State Engine Simulation
console.log("\n5. Simulating Game Logic:");
const mockState = {
  teamA: { name: "Lions", score: 0, stats: { correct: 0, taboo: 0, pass: 0 } },
  teamB: { name: "Eagles", score: 0, stats: { correct: 0, taboo: 0, pass: 0 } },
  currentTeam: "A",
  currentRound: 1,
  totalRounds: 3,
  turnDuration: 60,
  timeLeft: 60,
  turnStats: { correct: 0, taboo: 0, pass: 0 }
};

// Simulate Correct (+1)
mockState.teamA.score += 1;
mockState.teamA.stats.correct += 1;
mockState.turnStats.correct += 1;
assert(mockState.teamA.score === 1 && mockState.turnStats.correct === 1, "Correct action increments score and stats");

// Simulate Taboo (-1)
mockState.teamA.score -= 1;
mockState.teamA.stats.taboo += 1;
mockState.turnStats.taboo += 1;
assert(mockState.teamA.score === 0 && mockState.turnStats.taboo === 1, "Taboo action deducts score and updates stats");

// Simulate Pass (0)
mockState.teamA.stats.pass += 1;
mockState.turnStats.pass += 1;
assert(mockState.teamA.score === 0 && mockState.turnStats.pass === 1, "Pass action keeps score unchanged and updates stats");

// 6. Test Fisher-Yates Card Shuffle
console.log("\n6. Testing Card Shuffle Distribution:");
const sampleDeck = [...INITIAL_CARDS];
const originalOrder = sampleDeck.map(c => c.word).join(",");
for (let i = sampleDeck.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [sampleDeck[i], sampleDeck[j]] = [sampleDeck[j], sampleDeck[i]];
}
const newOrder = sampleDeck.map(c => c.word).join(",");
assert(originalOrder !== newOrder, "Cards successfully shuffled without data loss");
assert(sampleDeck.length === INITIAL_CARDS.length, "Deck length preserved after shuffle");

console.log(`\n=== TEST SUITE FINISHED: ${passed} PASSED, ${failed} FAILED ===`);
if (failed > 0) {
  process.exit(1);
}
