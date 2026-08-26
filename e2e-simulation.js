/**
 * End-to-End Game State Machine Simulation for KEEP OR PASS 🎲
 * Simulates full classroom game sessions including the new strategic PASS-to-opponent mechanic:
 *
 * START GAME
 * → TEAM SETUP
 * → ROUND 1
 * → TEAM 1 (Tigers) QUESTION → CORRECT → KEEP (+500) → Tigers gets +500
 * → TEAM 2 (Lions) QUESTION → INCORRECT → 0 points
 * → TEAM 3 (Eagles) QUESTION → CORRECT → PASS to Sharks (-500) → Sharks loses -500, Eagles unchanged
 * → TEAM 4 (Sharks) QUESTION → CORRECT → PASS to Tigers (+750) → Tigers gets +750, Sharks unchanged
 * → Continue all teams & rounds
 * → FINAL SCORE & PODIUM RANKINGS
 */

const { QUESTION_BANK } = require('./questions.js');
const { STANDARD_CARD_VALUES } = require('./app.js');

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
console.log("🎮 RUNNING E2E GAME FLOW & STRATEGIC PASS SIMULATION");
console.log("=================================================\n");

class SimulatedGame {
  constructor(numTeams = 4, numRounds = 3) {
    this.totalRounds = numRounds;
    this.currentRound = 1;
    this.currentTeamIndex = 0;

    this.teams = [
      { id: 1, name: "Tigers", avatar: "🐯", score: 0, correct: 0, wrong: 0, keeps: 0, passes: 0 },
      { id: 2, name: "Lions", avatar: "🦁", score: 0, correct: 0, wrong: 0, keeps: 0, passes: 0 },
      { id: 3, name: "Eagles", avatar: "🦅", score: 0, correct: 0, wrong: 0, keeps: 0, passes: 0 },
      { id: 4, name: "Sharks", avatar: "🦈", score: 0, correct: 0, wrong: 0, keeps: 0, passes: 0 },
      { id: 5, name: "Dragons", avatar: "🐉", score: 0, correct: 0, wrong: 0, keeps: 0, passes: 0 },
      { id: 6, name: "Wolves", avatar: "🐺", score: 0, correct: 0, wrong: 0, keeps: 0, passes: 0 }
    ].slice(0, numTeams);

    this.questionDeck = [...QUESTION_BANK].sort(() => Math.random() - 0.5);
    this.usedQuestions = new Set();
    this.cardDeck = [...STANDARD_CARD_VALUES, ...STANDARD_CARD_VALUES].sort(() => Math.random() - 0.5);

    this.gameOver = false;
  }

  getCurrentTeam() {
    return this.teams[this.currentTeamIndex];
  }

  drawQuestion() {
    if (this.questionDeck.length === 0) {
      this.questionDeck = [...QUESTION_BANK].sort(() => Math.random() - 0.5);
    }
    const q = this.questionDeck.pop();
    assert(!this.usedQuestions.has(q.id), `Question #${q.id} not previously used in this game`);
    this.usedQuestions.add(q.id);
    return q;
  }

  drawCard() {
    if (this.cardDeck.length === 0) {
      this.cardDeck = [...STANDARD_CARD_VALUES, ...STANDARD_CARD_VALUES].sort(() => Math.random() - 0.5);
    }
    return this.cardDeck.pop();
  }

  // Turn Action: Team answers correctly and KEEPS
  keepMysteryCard(forcedCard = null) {
    const team = this.getCurrentTeam();
    team.correct++;
    team.keeps++;

    const card = forcedCard || this.drawCard();
    const prevScore = team.score;
    team.score += card.value;

    return { action: "KEEP", team: team.name, prevScore, cardVal: card.value, newScore: team.score };
  }

  // Turn Action: Team answers correctly and PASSES to target team
  passMysteryCard(targetTeamIndex, forcedCard = null) {
    if (targetTeamIndex === this.currentTeamIndex) {
      throw new Error("Current team cannot pass to itself");
    }
    const passingTeam = this.getCurrentTeam();
    const targetTeam = this.teams[targetTeamIndex];

    passingTeam.correct++;
    passingTeam.passes++;

    const card = forcedCard || this.drawCard();
    const prevTargetScore = targetTeam.score;
    const prevPassingScore = passingTeam.score;

    // Apply points to target team
    targetTeam.score += card.value;

    return {
      action: "PASS",
      passingTeam: passingTeam.name,
      targetTeam: targetTeam.name,
      cardVal: card.value,
      passingTeamScore: passingTeam.score,
      targetTeamPrevScore: prevTargetScore,
      targetTeamNewScore: targetTeam.score
    };
  }

  // Turn Action: Team answers incorrectly
  answerIncorrect() {
    const team = this.getCurrentTeam();
    team.wrong++;
    return { action: "INCORRECT", team: team.name, scoreChange: 0, newScore: team.score };
  }

  nextTurn() {
    this.currentTeamIndex++;
    if (this.currentTeamIndex >= this.teams.length) {
      this.currentTeamIndex = 0;
      this.currentRound++;
    }

    if (this.currentRound > this.totalRounds) {
      this.gameOver = true;
    }
  }

  getRankings() {
    return [...this.teams].sort((a, b) => b.score - a.score);
  }
}

// -----------------------------------------------------------------------------
// Scenario 1: Strategic PASS Flow Scenario
// -----------------------------------------------------------------------------
console.log("📍 Scenario 1: Step-by-Step Strategic PASS Simulation");
const game = new SimulatedGame(4, 2);

assert(game.currentRound === 1, "Game starts at Round 1");
assert(game.getCurrentTeam().name === "Tigers", "Turn 1 starts with Tigers (Team 1)");
assert(game.teams.every(t => t.score === 0), "All 4 teams start with 0 points");

// Turn 1: Tigers -> Correct -> KEEP (+500)
game.drawQuestion();
const t1 = game.keepMysteryCard({ value: 500, label: "+500", type: "positive" });
assert(t1.newScore === 500 && game.teams[0].score === 500, "Turn 1: Tigers keeps +500 -> Score: 500");
game.nextTurn();

// Turn 2: Lions -> Incorrect -> 0 pts
assert(game.getCurrentTeam().name === "Lions", "Turn 2 moves to Lions");
game.drawQuestion();
const t2 = game.answerIncorrect();
assert(t2.newScore === 0 && game.teams[1].score === 0, "Turn 2: Lions incorrect -> Score: 0");
game.nextTurn();

// Turn 3: Eagles -> Correct -> PASS to Lions (-500)
assert(game.getCurrentTeam().name === "Eagles", "Turn 3 moves to Eagles");
game.drawQuestion();
const t3 = game.passMysteryCard(1, { value: -500, label: "-500", type: "negative" });
assert(t3.passingTeamScore === 0 && game.teams[2].score === 0, "Turn 3a: Eagles score unchanged (0 pts)");
assert(t3.targetTeamNewScore === -500 && game.teams[1].score === -500, "Turn 3b: Lions received -500 points on passed card (0 -> -500)");
game.nextTurn();

// Turn 4: Sharks -> Correct -> PASS to Tigers (+750)
assert(game.getCurrentTeam().name === "Sharks", "Turn 4 moves to Sharks");
game.drawQuestion();
const t4 = game.passMysteryCard(0, { value: 750, label: "+750", type: "positive" });
assert(t4.passingTeamScore === 0 && game.teams[3].score === 0, "Turn 4a: Sharks score unchanged (0 pts)");
assert(t4.targetTeamNewScore === 1250 && game.teams[0].score === 1250, "Turn 4b: Tigers received +750 points on passed card (500 -> 1250)");
game.nextTurn();

// Round 2 Start
assert(game.currentRound === 2, "Round 1 ended -> Advancing to Round 2");
assert(game.getCurrentTeam().name === "Tigers", "Round 2 Turn 1 starts with Tigers (Turn order preserved)");

// Play Round 2
// Turn 5: Tigers -> Correct -> PASS to Sharks (-1000 Disaster)
game.drawQuestion();
game.passMysteryCard(3, { value: -1000, label: "-1000", type: "disaster" }); // Sharks: 0 -> -1000
game.nextTurn();

// Turn 6: Lions -> Correct -> KEEP (+1000 Jackpot)
game.drawQuestion();
game.keepMysteryCard({ value: 1000, label: "+1000", type: "jackpot" }); // Lions: -500 + 1000 = 500
game.nextTurn();

// Turn 7: Eagles -> Correct -> KEEP (+300)
game.drawQuestion();
game.keepMysteryCard({ value: 300, label: "+300", type: "positive" }); // Eagles: 0 + 300 = 300
game.nextTurn();

// Turn 8: Sharks -> Incorrect
game.drawQuestion();
game.answerIncorrect(); // Sharks: -1000
game.nextTurn();

assert(game.gameOver === true, "Game successfully finishes after 2 rounds (8 turns)");

const rankings = game.getRankings();
assert(rankings[0].name === "Tigers" && rankings[0].score === 1250, "1st Place: Tigers with 1250 pts");
assert(rankings[1].name === "Lions" && rankings[1].score === 500, "2nd Place: Lions with 500 pts");
assert(rankings[2].name === "Eagles" && rankings[2].score === 300, "3rd Place: Eagles with 300 pts");
assert(rankings[3].name === "Sharks" && rankings[3].score === -1000, "4th Place: Sharks with -1000 pts");

// -----------------------------------------------------------------------------
// Scenario 2: 6 Teams, 10 Rounds Stress Simulation (60 Turns)
// -----------------------------------------------------------------------------
console.log("\n📍 Scenario 2: 6 Teams, 10 Rounds Stress Simulation (60 Turns)");
const stressGame = new SimulatedGame(6, 10);
let turnsCount = 0;

while (!stressGame.gameOver) {
  turnsCount++;
  stressGame.drawQuestion();

  const choice = Math.random();
  if (choice < 0.2) {
    // 20% Incorrect
    stressGame.answerIncorrect();
  } else if (choice < 0.6) {
    // 40% KEEP
    stressGame.keepMysteryCard();
  } else {
    // 40% PASS to random opponent
    const currentIdx = stressGame.currentTeamIndex;
    let targetIdx;
    do {
      targetIdx = Math.floor(Math.random() * stressGame.teams.length);
    } while (targetIdx === currentIdx);

    stressGame.passMysteryCard(targetIdx);
  }
  stressGame.nextTurn();
}

assert(turnsCount === 60, `Completed exactly 60 turns (6 teams x 10 rounds) [Actual: ${turnsCount}]`);
assert(stressGame.usedQuestions.size === 60, `60 distinct questions used without repetition [Actual: ${stressGame.usedQuestions.size}]`);

const stressRankings = stressGame.getRankings();
assert(stressRankings.length === 6, "All 6 teams present in final ranking");
console.log("  🏆 Stress Match Winner:", stressRankings[0].name, "with", stressRankings[0].score, "points!");

// -----------------------------------------------------------------------------
// Summary
// -----------------------------------------------------------------------------
console.log("\n=================================================");
console.log(`📊 SIMULATION RESULTS: ${passedTests} Passed, ${failedTests} Failed`);
console.log("=================================================");

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log("✨ ALL GAME SIMULATIONS COMPLETED SUCCESSFULLY!\n");
}
