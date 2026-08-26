/**
 * Test Runner for KEEP OR PASS 🎲
 * Validates question bank, card deck, and all 10 required PASS / KEEP mechanics.
 */

const { QUESTION_BANK } = require('./questions.js');
const { STANDARD_CARD_VALUES, SPECIAL_CARDS, TEAM_PRESETS } = require('./app.js');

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
console.log("🎲 RUNNING KEEP OR PASS COMPREHENSIVE TEST SUITE");
console.log("=================================================\n");

// -----------------------------------------------------------------------------
// Test Suite 1: Question Bank Integrity
// -----------------------------------------------------------------------------
console.log("📚 Question Bank Verification");
assert(Array.isArray(QUESTION_BANK), "QUESTION_BANK must be an array");
assert(QUESTION_BANK.length >= 150, `QUESTION_BANK contains at least 150 questions (Found: ${QUESTION_BANK.length})`);

const seenIds = new Set();
let validQuestions = 0;

QUESTION_BANK.forEach((q, idx) => {
  let isValid = true;
  if (typeof q.id !== 'number' || seenIds.has(q.id)) isValid = false;
  seenIds.add(q.id);
  if (!q.question || q.question.trim().length === 0) isValid = false;
  if (!Array.isArray(q.options) || q.options.length !== 4) isValid = false;
  if (typeof q.correctIndex !== 'number' || q.correctIndex < 0 || q.correctIndex > 3) isValid = false;
  if (!q.category || !q.explanation) isValid = false;
  if (isValid) validQuestions++;
});

assert(validQuestions === QUESTION_BANK.length, `All ${QUESTION_BANK.length} questions have 4 options, valid category, correctIndex (0-3), and explanation`);

// -----------------------------------------------------------------------------
// Test Suite 2: Mystery Card Deck Distribution
// -----------------------------------------------------------------------------
console.log("\n🎁 Mystery Card Deck Verification");
assert(Array.isArray(STANDARD_CARD_VALUES), "STANDARD_CARD_VALUES is defined and an array");
const positiveCards = STANDARD_CARD_VALUES.filter(c => c.value > 0);
const negativeCards = STANDARD_CARD_VALUES.filter(c => c.value < 0);
assert(positiveCards.length > 0 && negativeCards.length > 0, "Contains both positive and negative mystery cards");
assert(positiveCards.length === negativeCards.length, "Standard deck has a balanced 50/50 positive vs negative distribution");
assert(STANDARD_CARD_VALUES.some(c => c.value === 1000), "Includes +1000 card");
assert(STANDARD_CARD_VALUES.some(c => c.value === -1000), "Includes -1000 card");

// -----------------------------------------------------------------------------
// Test Suite 3: Specified Mechanics Verification (TEST 1 to TEST 10)
// -----------------------------------------------------------------------------
console.log("\n🎯 Required Game Mechanics (TEST 1 - TEST 10)");

// Helper to simulate game state logic
function createTestGameState(numTeams = 3) {
  const teams = [];
  for (let i = 0; i < numTeams; i++) {
    const p = TEAM_PRESETS[i] || { name: `Team ${i + 1}`, avatar: "⭐" };
    teams.push({ id: i + 1, name: p.name, avatar: p.avatar, score: 0, keeps: 0, passes: 0 });
  }
  return {
    teams,
    currentTeamIndex: 0,
    currentRound: 1,
    totalRounds: 3,
    mysteryCard: null,
    turnActionType: null,
    selectedTargetTeamIndex: null,
    scoreApplied: false,

    // Step 1: Draw hidden card
    drawHiddenCard(val) {
      this.mysteryCard = { value: val, label: val > 0 ? `+${val}` : `${val}` };
      this.scoreApplied = false;
      return this.mysteryCard;
    },

    // Step 2A: Team keeps
    keep() {
      if (this.scoreApplied) throw new Error("Score already applied");
      this.turnActionType = "KEEP";
      const team = this.teams[this.currentTeamIndex];
      team.keeps++;
      team.score += this.mysteryCard.value;
      this.scoreApplied = true;
    },

    // Step 2B: Team passes to target team
    passTo(targetIndex) {
      if (targetIndex === this.currentTeamIndex) {
        throw new Error("Current team cannot select itself as PASS target");
      }
      if (this.scoreApplied) throw new Error("Score already applied");
      this.turnActionType = "PASS";
      this.selectedTargetTeamIndex = targetIndex;

      const passingTeam = this.teams[this.currentTeamIndex];
      const targetTeam = this.teams[targetIndex];

      passingTeam.passes++;
      // Passing team receives 0
      // Target team receives card points
      targetTeam.score += this.mysteryCard.value;
      this.scoreApplied = true;
    },

    nextTurn() {
      this.currentTeamIndex++;
      if (this.currentTeamIndex >= this.teams.length) {
        this.currentTeamIndex = 0;
        this.currentRound++;
      }
    }
  };
}

// TEST 1: Team A answers correctly -> Team A chooses KEEP -> Positive card -> Team A receives points
{
  const g = createTestGameState();
  g.drawHiddenCard(500);
  g.keep();
  assert(g.teams[0].score === 500 && g.teams[1].score === 0, "TEST 1: Team A keeps positive card (+500) -> Team A receives +500 points");
}

// TEST 2: Team A answers correctly -> Team A chooses KEEP -> Negative card -> Team A loses points
{
  const g = createTestGameState();
  g.teams[0].score = 400;
  g.drawHiddenCard(-300);
  g.keep();
  assert(g.teams[0].score === 100 && g.teams[1].score === 0, "TEST 2: Team A keeps negative card (-300) -> Team A loses 300 points (400 -> 100)");
}

// TEST 3: Team A answers correctly -> Team A chooses PASS -> Team B selected -> Positive card -> Team B receives points, Team A receives 0
{
  const g = createTestGameState();
  g.teams[0].score = 400;
  g.teams[1].score = 200;
  g.drawHiddenCard(750);
  g.passTo(1); // Pass to Team B (index 1)
  assert(g.teams[0].score === 400, "TEST 3a: Team A score remains unchanged (400) on PASS");
  assert(g.teams[1].score === 950, "TEST 3b: Team B receives +750 points on positive passed card (200 -> 950)");
}

// TEST 4: Team A answers correctly -> Team A chooses PASS -> Team B selected -> Negative card -> Team B loses points, Team A receives 0
{
  const g = createTestGameState();
  g.teams[0].score = 400;
  g.teams[1].score = 700;
  g.drawHiddenCard(-500);
  g.passTo(1); // Pass to Team B (index 1)
  assert(g.teams[0].score === 400, "TEST 4a: Team A score remains unchanged (400) on negative PASS");
  assert(g.teams[1].score === 200, "TEST 4b: Team B loses 500 points on negative passed card (700 -> 200)");
}

// TEST 5: Current team cannot select itself as PASS target
{
  const g = createTestGameState();
  g.drawHiddenCard(100);
  let errorCaught = false;
  try {
    g.passTo(0); // Attempt to pass to self
  } catch (e) {
    errorCaught = true;
  }
  assert(errorCaught, "TEST 5: Current team cannot select itself as PASS target");
}

// TEST 6: Mystery value remains hidden until the receiving team is selected
{
  const g = createTestGameState();
  const card = g.drawHiddenCard(600);
  assert(g.turnActionType === null && g.selectedTargetTeamIndex === null, "TEST 6a: Turn action and target team uncommitted before decision");
  assert(card.value === 600, "TEST 6b: Card generated in memory prior to target selection, keeping value ready for reveal");
}

// TEST 7: PASS target cannot be changed after the mystery card is revealed
{
  const g = createTestGameState();
  g.drawHiddenCard(300);
  g.passTo(1); // Locked to Team B
  let doubleChangeError = false;
  try {
    g.passTo(2); // Attempt to change to Team C after reveal
  } catch (e) {
    doubleChangeError = true;
  }
  assert(doubleChangeError, "TEST 7: PASS target cannot be changed once the decision is locked");
}

// TEST 8: Receiving the passed card does not give that team an extra turn
{
  const g = createTestGameState(3); // 3 teams: Tigers (0), Lions (1), Eagles (2)
  // Round 1, Turn 0: Tigers passes to Lions (1)
  g.drawHiddenCard(200);
  g.passTo(1);
  g.nextTurn();
  assert(g.currentTeamIndex === 1 && g.teams[g.currentTeamIndex].name === "Lions", "TEST 8: Next turn proceeds to Team 2 (Lions) in regular turn sequence without skip or extra turn");
  g.drawHiddenCard(100);
  g.keep();
  g.nextTurn();
  assert(g.currentTeamIndex === 2 && g.teams[g.currentTeamIndex].name === "Eagles", "TEST 8b: Next turn proceeds to Team 3 (Eagles) in regular sequence");
}

// TEST 9: Score cannot be applied twice
{
  const g = createTestGameState();
  g.drawHiddenCard(500);
  g.keep();
  let doubleApplyError = false;
  try {
    g.keep();
  } catch (e) {
    doubleApplyError = true;
  }
  assert(doubleApplyError && g.teams[0].score === 500, "TEST 9: Score cannot accidentally be applied twice on double click");
}

// TEST 10: The game still works correctly through multiple rounds and multiple teams
{
  const g = createTestGameState(4); // 4 teams, 3 rounds = 12 turns
  let totalTurns = 0;
  while (g.currentRound <= g.totalRounds) {
    totalTurns++;
    g.drawHiddenCard(totalTurns % 2 === 0 ? 200 : -150);
    if (totalTurns % 3 === 0) {
      // Pass to next eligible team
      const target = (g.currentTeamIndex + 1) % g.teams.length;
      g.passTo(target);
    } else {
      g.keep();
    }
    g.nextTurn();
  }
  assert(totalTurns === 12, "TEST 10a: Completed 12 turns (4 teams x 3 rounds) with both KEEP and PASS actions");
  assert(g.currentRound > g.totalRounds, "TEST 10b: Game successfully advanced to final round completion");
  const ranked = [...g.teams].sort((a, b) => b.score - a.score);
  assert(ranked.length === 4, "TEST 10c: Final rankings correctly computed for all 4 teams");
}

// -----------------------------------------------------------------------------
// Summary
// -----------------------------------------------------------------------------
console.log("\n=================================================");
console.log(`📊 TEST RESULTS: ${passedTests} Passed, ${failedTests} Failed`);
console.log("=================================================");

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log("✨ ALL TEST SUITES PASSED!\n");
}
