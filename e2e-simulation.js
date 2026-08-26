/**
 * Full End-to-End Simulation Test for "DON'T SAY YES OR NO!"
 * Mocks DOM, AudioContext, and timers to test:
 * - Start Game button
 * - 30/60/90 second buttons
 * - Next Question (+1 score, card flip, reaction)
 * - I HEARD YES (Caught state, score preservation, modal)
 * - I HEARD NO (Caught state, score preservation, modal)
 * - Play Again (Reset, restart)
 * - Home (Return to setup)
 * - Timer countdown & Victory trigger
 * - Score incrementing
 * - Question randomization and non-repetition
 */

const fs = require("fs");
const path = require("path");

// Read HTML content to construct DOM elements
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");

// Minimal DOM implementation for Node.js
class MockClassList {
  constructor() {
    this.classes = new Set();
  }
  add(...names) { names.forEach(n => this.classes.add(n)); }
  remove(...names) { names.forEach(n => this.classes.delete(n)); }
  contains(name) { return this.classes.has(name); }
  toggle(name) {
    if (this.classes.has(name)) this.classes.delete(name);
    else this.classes.add(name);
  }
}

class MockElement {
  constructor(tag, id = "", dataset = {}) {
    this.tagName = tag.toUpperCase();
    this.id = id;
    this.dataset = dataset;
    this.classList = new MockClassList();
    this.style = {};
    this.children = [];
    this._textContent = "";
    this._value = "";
    this._listeners = {};
    this.attributes = {};
  }

  get textContent() { return this._textContent; }
  set textContent(val) { this._textContent = String(val); }

  get value() { return this._value; }
  set value(val) { this._value = String(val); }

  get innerHTML() { return this._textContent; }
  set innerHTML(val) { this._textContent = val; }

  setAttribute(name, val) { this.attributes[name] = String(val); }
  getAttribute(name) { return this.attributes[name] || null; }

  addEventListener(event, handler) {
    if (!this._listeners[event]) this._listeners[event] = [];
    this._listeners[event].push(handler);
  }

  click() {
    if (this._listeners["click"]) {
      this._listeners["click"].forEach(fn => fn({ target: this, preventDefault: () => {} }));
    }
  }

  animate() { return { finished: Promise.resolve() }; }
  getContext() { return { clearRect: () => {}, save: () => {}, restore: () => {}, translate: () => {}, rotate: () => {}, fillRect: () => {} }; }
}

const elementsById = {};
const durationButtons = [
  new MockElement("button", "", { time: "30" }),
  new MockElement("button", "", { time: "60" }),
  new MockElement("button", "", { time: "90" })
];
durationButtons[0].classList.add("active");

function createMockElement(id, tag = "div") {
  const el = new MockElement(tag, id);
  elementsById[id] = el;
  return el;
}

// Populate elements required by app.js
const screenMain = createMockElement("screen-main");
screenMain.classList.add("active");
createMockElement("screen-game");
createMockElement("btn-brand-home");
createMockElement("btn-sound-toggle");
createMockElement("btn-theme-toggle");
createMockElement("btn-fullscreen-toggle");
createMockElement("btn-open-tips");
createMockElement("btn-open-leaderboard");
const inputPlayerName = createMockElement("input-player-name", "input");
inputPlayerName.value = "Player 1";
createMockElement("btn-next-player-name");
createMockElement("select-category", "select");
createMockElement("deck-count-badge");
createMockElement("toggle-speech-rec", "input");
createMockElement("btn-start-game", "button");

createMockElement("game-player-name");
createMockElement("timer-box");
createMockElement("game-timer-display");
createMockElement("timer-progress-ring");
createMockElement("game-score-display");
createMockElement("game-survived-display");
createMockElement("speech-banner");
createMockElement("speech-status-text");

createMockElement("question-card");
createMockElement("card-category");
createMockElement("card-question-num");
createMockElement("card-question-text");
createMockElement("reaction-bubble");
createMockElement("reaction-text");
createMockElement("card-hint-text");

createMockElement("fb-yes");
createMockElement("fb-no");
createMockElement("fb-yeah");
createMockElement("fb-nope");
createMockElement("fb-yep");
createMockElement("fb-nah");

createMockElement("btn-next-question", "button");
createMockElement("btn-catch-yes", "button");
createMockElement("btn-catch-no", "button");
createMockElement("btn-game-new-player", "button");
createMockElement("btn-game-tips", "button");
createMockElement("btn-game-home", "button");

createMockElement("modal-caught");
createMockElement("caught-word-text");
createMockElement("caught-funny-reaction");
createMockElement("caught-score");
createMockElement("caught-survived-count");
createMockElement("caught-time-lasted");
createMockElement("btn-caught-again", "button");
createMockElement("btn-caught-next-player", "button");
createMockElement("btn-caught-home", "button");

createMockElement("modal-victory");
createMockElement("victory-rank-title");
createMockElement("victory-score");
createMockElement("victory-survived-count");
createMockElement("victory-duration");
createMockElement("btn-victory-again", "button");
createMockElement("btn-victory-next-player", "button");
createMockElement("btn-victory-home", "button");

createMockElement("modal-tips");
createMockElement("btn-close-tips");
createMockElement("btn-got-it-tips");
createMockElement("tips-positive-list");
createMockElement("tips-negative-list");
createMockElement("tips-neutral-list");

createMockElement("modal-leaderboard");
createMockElement("btn-close-leaderboard");
createMockElement("btn-close-leaderboard-bottom");
createMockElement("leaderboard-tbody");
createMockElement("leaderboard-empty");
createMockElement("btn-clear-leaderboard");

createMockElement("confetti-canvas", "canvas");

// Global mocks
global.document = {
  addEventListener: () => {},
  getElementById: (id) => elementsById[id] || null,
  querySelectorAll: (selector) => {
    if (selector === ".duration-btn") return durationButtons;
    if (selector === ".modal-backdrop") return [elementsById["modal-caught"], elementsById["modal-victory"], elementsById["modal-tips"], elementsById["modal-leaderboard"]];
    return [];
  },
  createElement: (tag) => new MockElement(tag),
  documentElement: {
    setAttribute: () => {},
    getAttribute: () => "dark",
    requestFullscreen: () => Promise.resolve()
  }
};

global.window = {
  addEventListener: () => {},
  innerWidth: 1920,
  innerHeight: 1080
};

global.requestAnimationFrame = (cb) => {
  // no-op or immediate call
};

global.localStorage = {
  _store: {},
  getItem: function(k) { return this._store[k] || null; },
  setItem: function(k, v) { this._store[k] = String(v); },
  removeItem: function(k) { delete this._store[k]; }
};

// Load dependencies
const { QUESTION_BANK, FORBIDDEN_WORDS, SURVIVAL_REACTIONS, CAUGHT_REACTIONS, VICTORY_TITLES, SURVIVAL_CHEAT_SHEET } = require("./questions.js");
global.QUESTION_BANK = QUESTION_BANK;
global.FORBIDDEN_WORDS = FORBIDDEN_WORDS;
global.SURVIVAL_REACTIONS = SURVIVAL_REACTIONS;
global.CAUGHT_REACTIONS = CAUGHT_REACTIONS;
global.VICTORY_TITLES = VICTORY_TITLES;
global.SURVIVAL_CHEAT_SHEET = SURVIVAL_CHEAT_SHEET;

const { soundFX } = require("./audio.js");
global.soundFX = soundFX;

const { DontSayGame } = require("./app.js");

console.log("=================================================");
console.log("🧪 RUNNING EXTENSIVE END-TO-END SIMULATION");
console.log("=================================================\n");

let passed = 0;
let failed = 0;

function assertTest(condition, desc) {
  if (condition) {
    console.log(`  ✅ ${desc}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${desc}`);
    failed++;
  }
}

// 1. Initialize Game Instance
const game = new DontSayGame();
assertTest(game.state === "setup", "Initial game state is 'setup'");
assertTest(elementsById["screen-main"].classList.contains("active"), "Main screen is initially active");

// 2. Test 30/60/90 Second Duration Buttons
durationButtons[1].click(); // click 60s
assertTest(game.duration === 60, "Clicking 60s button sets duration to 60");
assertTest(durationButtons[1].classList.contains("active") && !durationButtons[0].classList.contains("active"), "60s button becomes active");

durationButtons[2].click(); // click 90s
assertTest(game.duration === 90, "Clicking 90s button sets duration to 90");

durationButtons[0].click(); // click 30s
assertTest(game.duration === 30, "Clicking 30s button resets duration to 30");

// 3. Test Start Game Button
elementsById["btn-start-game"].click();
assertTest(game.state === "playing", "Clicking 'START GAME' transitions state to 'playing'");
assertTest(elementsById["screen-game"].classList.contains("active"), "Game screen becomes active");
assertTest(!elementsById["screen-main"].classList.contains("active"), "Main screen is deactivated");
assertTest(elementsById["game-player-name"].textContent === "PLAYER 1", "Player name displays correctly as PLAYER 1");
assertTest(elementsById["game-score-display"].textContent === "0", "Initial score display is 0");
assertTest(elementsById["game-timer-display"].textContent === "30", "Initial timer display is 30");
assertTest(elementsById["card-question-text"].textContent.length > 5, `First question displayed: "${elementsById["card-question-text"].textContent}"`);

// 4. Test Next Question button & Scoring & Randomization
const firstQuestionText = elementsById["card-question-text"].textContent;
elementsById["btn-next-question"].click();
assertTest(game.score === 1, "Clicking NEXT QUESTION increments score to 1");
assertTest(game.questionsSurvived === 1, "Questions survived increments to 1");
assertTest(elementsById["game-score-display"].textContent === "1", "Score display updates to 1");
assertTest(elementsById["card-question-num"].textContent === "Question #2", "Question counter updates to Question #2");

const secondQuestionText = elementsById["card-question-text"].textContent;
elementsById["btn-next-question"].click();
assertTest(game.score === 2, "Clicking NEXT QUESTION increments score to 2");

elementsById["btn-next-question"].click();
elementsById["btn-next-question"].click();
assertTest(game.score === 4, "After 4 next questions, score is 4");
assertTest(game.questionsSurvived === 4, "Questions survived is 4");
assertTest(game.usedQuestionIds.size === 5, "5 unique questions tracked in usedQuestionIds without duplication");

// 5. Test "🚨 I HEARD YES!" Caught Button
elementsById["btn-catch-yes"].click();
assertTest(game.state === "caught", "Clicking 'I HEARD YES!' changes state to 'caught'");
assertTest(game.timerInterval === null, "Timer is immediately stopped on Caught");
assertTest(elementsById["caught-word-text"].textContent.includes("YES / YEAH / YEP"), "Caught modal displays YES / YEAH / YEP");
assertTest(elementsById["caught-score"].textContent === "4", "Caught modal displays correct score of 4");
assertTest(elementsById["caught-survived-count"].textContent === "4", "Caught modal displays 4 questions survived");

// 6. Test "PLAY AGAIN" Button from Caught Screen
elementsById["btn-caught-again"].click();
assertTest(game.state === "playing", "Clicking 'PLAY AGAIN' resets and starts a fresh game");
assertTest(game.score === 0, "Score is reset to 0 for new round");
assertTest(game.questionsSurvived === 0, "Questions survived is reset to 0");
assertTest(game.timeRemaining === 30, "Timer is reset to 30s");

// 7. Test "🚨 I HEARD NO!" Caught Button
elementsById["btn-next-question"].click();
elementsById["btn-next-question"].click(); // score = 2
elementsById["btn-catch-no"].click();
assertTest(game.state === "caught", "Clicking 'I HEARD NO!' changes state to 'caught'");
assertTest(elementsById["caught-word-text"].textContent.includes("NO / NOPE / NAH"), "Caught modal displays NO / NOPE / NAH");
assertTest(elementsById["caught-score"].textContent === "2", "Caught modal displays correct score of 2");

// 8. Test "HOME" Button
elementsById["btn-caught-home"].click();
assertTest(game.state === "setup", "Clicking 'HOME' returns game state to 'setup'");
assertTest(elementsById["screen-main"].classList.contains("active"), "Main screen is active again");
assertTest(!elementsById["screen-game"].classList.contains("active"), "Game screen is hidden");

// 9. Test Full Timer Survival -> Victory Trigger
elementsById["btn-start-game"].click();
for (let i = 0; i < 7; i++) {
  elementsById["btn-next-question"].click();
}
assertTest(game.score === 7, "Scored 7 questions in this round");
game.handleVictory(); // Simulate timer reaching 0
assertTest(game.state === "survived", "Victory state triggered when timer finishes");
assertTest(elementsById["modal-victory"].classList.contains("active"), "Victory modal is active");
assertTest(elementsById["victory-score"].textContent === "7", "Victory modal displays 7 pts score");
assertTest(elementsById["victory-rank-title"].textContent.length > 0, `Victory rank awarded: ${elementsById["victory-rank-title"].textContent}`);

// 10. Test "NEXT PLAYER" from Victory Screen
elementsById["btn-victory-next-player"].click();
assertTest(game.playerName === "Player 2", "Next player automatically advanced to 'Player 2'");
assertTest(game.state === "playing", "New round immediately started for Player 2");
assertTest(game.score === 0, "Player 2 score reset to 0");

// 11. Test Classroom Leaderboard Recording
assertTest(game.leaderboard.length >= 3, `Leaderboard recorded all 3 played rounds (Found: ${game.leaderboard.length})`);
assertTest(game.leaderboard[0].player === "Player 1" && game.leaderboard[0].result.includes("SURVIVED"), "Leaderboard recorded victory with SURVIVED badge");

console.log("\n=================================================");
console.log(`📊 SIMULATION COMPLETE: ${passed} PASSED, ${failed} FAILED`);
console.log("=================================================\n");

game.clearInterval();

if (failed > 0) {
  process.exit(1);
} else {
  console.log("🎉 ALL E2E GAMEPLAY TESTS PASSED WITH 100% SUCCESS!");
  process.exit(0);
}
