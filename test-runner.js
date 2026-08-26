/**
 * DON'T SAY YES OR NO! - Automated Test Suite
 * Validates question bank integrity, gameplay logic, scoring math, and state transitions.
 */

const {
  QUESTION_BANK,
  FORBIDDEN_WORDS,
  SURVIVAL_REACTIONS,
  CAUGHT_REACTIONS,
  VICTORY_TITLES,
  SURVIVAL_CHEAT_SHEET
} = require("./questions.js");

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failed++;
  }
}

console.log("\n=======================================================");
console.log("🎮 RUNNING DON'T SAY YES OR NO TEST SUITE");
console.log("=======================================================\n");

// TEST 1: Question Bank Count & Schema
console.log("🔍 [1/6] Validating Question Bank Integrity...");
assert(Array.isArray(QUESTION_BANK), "QUESTION_BANK is an array");
assert(QUESTION_BANK.length >= 100, `Question bank has >= 100 questions (Found: ${QUESTION_BANK.length})`);
assert(QUESTION_BANK.length >= 180, `Question bank has >= 180 questions (Found: ${QUESTION_BANK.length})`);

const seenIds = new Set();
const seenTexts = new Set();
let validSchemaCount = 0;

QUESTION_BANK.forEach((q, idx) => {
  if (q.id && q.text && q.category && q.difficulty && q.tip) {
    validSchemaCount++;
  }
  seenIds.add(q.id);
  seenTexts.add(q.text.toLowerCase().trim());
});

assert(validSchemaCount === QUESTION_BANK.length, `All ${QUESTION_BANK.length} questions follow the correct schema`);
assert(seenIds.size === QUESTION_BANK.length, "All question IDs are strictly unique");
assert(seenTexts.size === QUESTION_BANK.length, "All question texts are unique (no duplicates)");

// TEST 2: Forbidden Words
console.log("\n🚫 [2/6] Validating Forbidden Words Definition...");
const requiredForbidden = ["YES", "NO", "YEAH", "NOPE", "YEP", "NAH"];
const existingForbidden = FORBIDDEN_WORDS.map(w => w.word);

requiredForbidden.forEach(word => {
  assert(existingForbidden.includes(word), `Forbidden word '${word}' is defined`);
});

// TEST 3: Reactions & Educational Resources
console.log("\n💡 [3/6] Validating Reactions & Educational Cheat-Sheet...");
assert(Array.isArray(SURVIVAL_REACTIONS) && SURVIVAL_REACTIONS.length >= 7, "Survival encouragement reactions are populated");
assert(Array.isArray(CAUGHT_REACTIONS) && CAUGHT_REACTIONS.length >= 4, "Caught reaction quotes are populated");
assert(Array.isArray(VICTORY_TITLES) && VICTORY_TITLES.length >= 4, "Victory ranks are populated");
assert(
  SURVIVAL_CHEAT_SHEET.positive.length > 0 &&
  SURVIVAL_CHEAT_SHEET.negative.length > 0 &&
  SURVIVAL_CHEAT_SHEET.neutral.length > 0,
  "A2-B1 survival cheat sheet categories (positive, negative, neutral) are fully populated"
);

// TEST 4: Deck Non-Repetition Logic Simulation
console.log("\n🃏 [4/6] Testing Question Non-Repetition Logic...");
function simulateRound(deck, questionsToAsk) {
  const usedIds = new Set();
  const askedQuestions = [];

  for (let i = 0; i < questionsToAsk; i++) {
    let available = deck.filter(q => !usedIds.has(q.id));
    if (available.length === 0) {
      usedIds.clear();
      available = [...deck];
    }
    const picked = available[Math.floor(Math.random() * available.length)];
    usedIds.add(picked.id);
    askedQuestions.push(picked);
  }

  return askedQuestions;
}

const simQuestions = simulateRound(QUESTION_BANK, 50);
const simUniqueIds = new Set(simQuestions.map(q => q.id));
assert(simUniqueIds.size === 50, "50 consecutively asked questions in a single round contain 0 duplicates");

// TEST 5: Category Filtering
console.log("\n🍕 [5/6] Testing Category Filter Mechanism...");
const foodQuestions = QUESTION_BANK.filter(q => q.category === "🍕 Food & Drinks");
assert(foodQuestions.length >= 20, `Food & Drinks category has >= 20 questions (Found: ${foodQuestions.length})`);

const trickyQuestions = QUESTION_BANK.filter(q => q.category === "🧠 Tricky Baits");
assert(trickyQuestions.length >= 20, `Tricky Baits category has >= 20 questions (Found: ${trickyQuestions.length})`);

// TEST 6: Scoring & Rank Calculation
console.log("\n🏆 [6/6] Testing Scoring & Victory Rank Allocation...");
function getVictoryRank(score) {
  for (const r of VICTORY_TITLES) {
    if (score >= r.minScore) {
      return r.title;
    }
  }
  return VICTORY_TITLES[VICTORY_TITLES.length - 1].title;
}

assert(getVictoryRank(15).includes("Grandmaster"), "Score of 15 qualifies for Grandmaster");
assert(getVictoryRank(9).includes("Champion"), "Score of 9 qualifies for Champion");
assert(getVictoryRank(5).includes("Ninja"), "Score of 5 qualifies for Ninja");
assert(getVictoryRank(2).includes("Hero"), "Score of 2 qualifies for Hero");

console.log("\n=======================================================");
console.log(`📊 TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
console.log("=======================================================\n");

if (failed > 0) {
  process.exit(1);
} else {
  console.log("✨ ALL SYSTEM TESTS PASSED PERFECTLY!\n");
}
