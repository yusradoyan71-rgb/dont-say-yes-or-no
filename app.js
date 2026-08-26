/**
 * English Taboo - Main Application Controller
 * Classroom-optimized game engine for middle school English learners.
 */

// ============================================================================
// GAME STATE MANAGEMENT
// ============================================================================
const state = {
  // Team configurations
  teamA: {
    name: "Team A",
    score: 0,
    stats: { correct: 0, taboo: 0, pass: 0 }
  },
  teamB: {
    name: "Team B",
    score: 0,
    stats: { correct: 0, taboo: 0, pass: 0 }
  },

  // Match configurations
  startingTeam: "A",
  currentTeam: "A",
  turnNumberInRound: 1, // 1 for first team, 2 for second team in the round
  totalRounds: 5,
  currentRound: 1,
  turnDuration: 60,
  timeLeft: 60,
  selectedCategory: "ALL",

  // Deck state
  allCards: [],
  activeDeck: [],
  deckIndex: 0,
  currentCard: null,

  // Runtime / Interval state
  timerInterval: null,
  isPaused: false,
  isPlaying: false,
  turnStats: { correct: 0, taboo: 0, pass: 0 },
  turnHistory: [],

  // UI state
  theme: "dark",
  soundEnabled: true
};

// ============================================================================
// DOM ELEMENTS CACHE
// ============================================================================
const DOM = {
  // Screens
  screenSetup: document.getElementById("screen-setup"),
  screenGame: document.getElementById("screen-game"),
  screenGameover: document.getElementById("screen-gameover"),

  // Header controls
  btnBrandHome: document.getElementById("btn-brand-home"),
  btnDeckBrowser: document.getElementById("btn-deck-browser"),
  btnSoundToggle: document.getElementById("btn-sound-toggle"),
  btnThemeToggle: document.getElementById("btn-theme-toggle"),
  btnFullscreenToggle: document.getElementById("btn-fullscreen-toggle"),

  // Setup Screen elements
  inputTeamA: document.getElementById("input-team-a"),
  inputTeamB: document.getElementById("input-team-b"),
  roundsSelector: document.getElementById("rounds-selector"),
  timerSelector: document.getElementById("timer-selector"),
  selectStarter: document.getElementById("select-starter"),
  selectCategory: document.getElementById("select-category"),
  btnStartGame: document.getElementById("btn-start-game"),
  btnBrowseCardsLink: document.getElementById("btn-browse-cards-link"),
  btnResetCardsLink: document.getElementById("btn-reset-cards-link"),
  totalCardCount: document.getElementById("total-card-count"),

  // Match Status Bar
  matchTeamA: document.getElementById("match-team-a"),
  matchTeamB: document.getElementById("match-team-b"),
  liveNameTeamA: document.getElementById("live-name-team-a"),
  liveNameTeamB: document.getElementById("live-name-team-b"),
  liveScoreTeamA: document.getElementById("live-score-team-a"),
  liveScoreTeamB: document.getElementById("live-score-team-b"),
  liveRoundBadge: document.getElementById("live-round-badge"),
  liveCardsCount: document.getElementById("live-cards-count"),

  // Turn History Feed
  turnHistoryList: document.getElementById("turn-history-list"),

  // Taboo Card
  timerBadge: document.getElementById("timer-badge"),
  timerProgressRing: document.getElementById("timer-progress-ring"),
  timerDisplay: document.getElementById("timer-display"),
  activeTabooCard: document.getElementById("active-taboo-card"),
  cardCategory: document.getElementById("card-category"),
  cardLevel: document.getElementById("card-level"),
  cardMainWord: document.getElementById("card-main-word"),
  cardForbiddenList: document.getElementById("card-forbidden-list"),
  btnSpeakWord: document.getElementById("btn-speak-word"),

  // Action Buttons
  btnCorrect: document.getElementById("btn-correct"),
  btnTaboo: document.getElementById("btn-taboo"),
  btnPass: document.getElementById("btn-pass"),
  btnPause: document.getElementById("btn-pause"),

  // Intermission Modal
  modalTurnEnd: document.getElementById("modal-turn-end"),
  intermissionTitle: document.getElementById("intermission-title"),
  intermissionSubtitle: document.getElementById("intermission-subtitle"),
  recapCorrectNum: document.getElementById("recap-correct-num"),
  recapTabooNum: document.getElementById("recap-taboo-num"),
  recapPassNum: document.getElementById("recap-pass-num"),
  nextTeamCallout: document.getElementById("next-team-callout"),
  intermissionNextTeam: document.getElementById("intermission-next-team"),
  btnNextTurnReady: document.getElementById("btn-next-turn-ready"),

  // Pause Modal
  modalPause: document.getElementById("modal-pause"),
  btnResumeGame: document.getElementById("btn-resume-game"),
  btnEndTurnEarly: document.getElementById("btn-end-turn-early"),
  btnExitToSetup: document.getElementById("btn-exit-to-setup"),

  // Game Over elements
  winnerHeadline: document.getElementById("winner-headline"),
  winnerSubtitle: document.getElementById("winner-subtitle"),
  victoryTrophy: document.getElementById("victory-trophy"),
  finalTeamACol: document.getElementById("final-team-a-col"),
  finalTeamBCol: document.getElementById("final-team-b-col"),
  crownTeamA: document.getElementById("crown-team-a"),
  crownTeamB: document.getElementById("crown-team-b"),
  finalNameTeamA: document.getElementById("final-name-team-a"),
  finalNameTeamB: document.getElementById("final-name-team-b"),
  finalScoreTeamA: document.getElementById("final-score-team-a"),
  finalScoreTeamB: document.getElementById("final-score-team-b"),
  statsCorrectA: document.getElementById("stats-correct-a"),
  statsTabooA: document.getElementById("stats-taboo-a"),
  statsPassA: document.getElementById("stats-pass-a"),
  statsCorrectB: document.getElementById("stats-correct-b"),
  statsTabooB: document.getElementById("stats-taboo-b"),
  statsPassB: document.getElementById("stats-pass-b"),
  btnPlayAgain: document.getElementById("btn-play-again"),
  btnNewGame: document.getElementById("btn-new-game"),

  // Deck Inspector Modal
  modalDeck: document.getElementById("modal-deck"),
  btnCloseDeck: document.getElementById("btn-close-deck"),
  deckSearchInput: document.getElementById("deck-search-input"),
  deckCategoryFilter: document.getElementById("deck-category-filter"),
  deckCardsContainer: document.getElementById("deck-cards-container"),
  customCardForm: document.getElementById("custom-card-form"),
  customWord: document.getElementById("custom-word"),
  customCategory: document.getElementById("custom-category"),
  customTaboo: document.getElementById("custom-taboo"),

  // Toast
  toastNotice: document.getElementById("toast-notice")
};

// ============================================================================
// INITIALIZATION
// ============================================================================
function initApp() {
  loadCustomCards();
  setupCategoriesDropdowns();
  setupEventListeners();
  loadSavedTheme();
  updateSoundButtonUI();
  updateTotalCardCounter();
}

/**
 * Merge built-in INITIAL_CARDS with any teacher custom cards from localStorage
 */
function loadCustomCards() {
  let customCards = [];
  try {
    const saved = localStorage.getItem("taboo_custom_cards");
    if (saved) {
      customCards = JSON.parse(saved);
    }
  } catch (e) {
    console.error("Failed to parse custom cards", e);
  }

  state.allCards = [...INITIAL_CARDS, ...customCards];
}

function saveCustomCard(newCard) {
  try {
    let custom = [];
    const saved = localStorage.getItem("taboo_custom_cards");
    if (saved) custom = JSON.parse(saved);
    custom.push(newCard);
    localStorage.setItem("taboo_custom_cards", JSON.stringify(custom));
    loadCustomCards();
    setupCategoriesDropdowns();
    updateTotalCardCounter();
    showToast(`Added "${newCard.word}" to deck!`);
  } catch (e) {
    console.error("Error saving card", e);
  }
}

function updateTotalCardCounter() {
  if (DOM.totalCardCount) {
    DOM.totalCardCount.textContent = state.allCards.length;
  }
}

/**
 * Populate category filter dropdowns
 */
function setupCategoriesDropdowns() {
  const categories = Array.from(new Set(state.allCards.map(c => c.category))).sort();

  // Populate Setup Screen category selector
  DOM.selectCategory.innerHTML = `<option value="ALL">🌟 All Categories (${state.allCards.length} Cards)</option>`;
  categories.forEach(cat => {
    const count = state.allCards.filter(c => c.category === cat).length;
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = `${cat} (${count} cards)`;
    DOM.selectCategory.appendChild(opt);
  });

  // Populate Deck Browser category filter
  DOM.deckCategoryFilter.innerHTML = `<option value="ALL">All Categories (${state.allCards.length})</option>`;
  categories.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    DOM.deckCategoryFilter.appendChild(opt);
  });
}

// ============================================================================
// EVENT LISTENERS & NAVIGATION
// ============================================================================
function setupEventListeners() {
  // Theme Toggle
  DOM.btnThemeToggle.addEventListener("click", () => {
    toggleTheme();
    sound.playClick();
  });

  // Sound Toggle
  DOM.btnSoundToggle.addEventListener("click", () => {
    const enabled = sound.toggle();
    state.soundEnabled = enabled;
    updateSoundButtonUI();
    showToast(enabled ? "Sound enabled 🔊" : "Sound muted 🔇");
  });

  // Fullscreen Toggle
  DOM.btnFullscreenToggle.addEventListener("click", () => {
    toggleFullscreen();
    sound.playClick();
  });

  // Brand Header Click
  DOM.btnBrandHome.addEventListener("click", () => {
    if (state.isPlaying) {
      openPauseModal();
    } else {
      switchScreen("setup");
    }
  });

  // Setup Segmented Buttons (Rounds)
  DOM.roundsSelector.querySelectorAll(".segment-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      DOM.roundsSelector.querySelectorAll(".segment-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.totalRounds = parseInt(btn.dataset.value, 10);
      sound.playClick();
    });
  });

  // Setup Segmented Buttons (Timer)
  DOM.timerSelector.querySelectorAll(".segment-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      DOM.timerSelector.querySelectorAll(".segment-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.turnDuration = parseInt(btn.dataset.value, 10);
      state.timeLeft = state.turnDuration;
      sound.playClick();
    });
  });

  // Start Game Button
  DOM.btnStartGame.addEventListener("click", () => {
    startGame();
  });

  // Shuffle Deck Link
  DOM.btnResetCardsLink.addEventListener("click", () => {
    sound.playClick();
    showToast("Deck shuffled!");
  });

  // Browse Deck Button & Links
  DOM.btnDeckBrowser.addEventListener("click", openDeckBrowser);
  DOM.btnBrowseCardsLink.addEventListener("click", openDeckBrowser);
  DOM.btnCloseDeck.addEventListener("click", closeDeckBrowser);

  // Deck Inspector Search & Filter
  DOM.deckSearchInput.addEventListener("input", filterDeckBrowser);
  DOM.deckCategoryFilter.addEventListener("change", filterDeckBrowser);

  // Custom Card Form Submit
  DOM.customCardForm.addEventListener("submit", e => {
    e.preventDefault();
    const word = DOM.customWord.value.trim().toUpperCase();
    const category = DOM.customCategory.value.trim();
    const taboos = DOM.customTaboo.value
      .split(",")
      .map(w => w.trim())
      .filter(w => w.length > 0);

    if (word && taboos.length >= 3) {
      const newCard = {
        id: "custom-" + Date.now(),
        word,
        taboo: taboos,
        category: category || "Custom Vocabulary",
        level: "A2"
      };
      saveCustomCard(newCard);
      DOM.customWord.value = "";
      DOM.customCategory.value = "";
      DOM.customTaboo.value = "";
      filterDeckBrowser();
    } else {
      showToast("Please provide word & at least 3 forbidden words!");
    }
  });

  // Game Action Buttons
  DOM.btnCorrect.addEventListener("click", handleCorrect);
  DOM.btnTaboo.addEventListener("click", handleTaboo);
  DOM.btnPass.addEventListener("click", handlePass);
  DOM.btnPause.addEventListener("click", openPauseModal);
  DOM.btnSpeakWord.addEventListener("click", speakCurrentWord);

  // Intermission Modal Button (Ready / Next Turn)
  DOM.btnNextTurnReady.addEventListener("click", startNextTurn);

  // Pause Modal Buttons
  DOM.btnResumeGame.addEventListener("click", resumeGame);
  DOM.btnEndTurnEarly.addEventListener("click", () => {
    closePauseModal();
    endTurn();
  });
  DOM.btnExitToSetup.addEventListener("click", () => {
    closePauseModal();
    clearInterval(state.timerInterval);
    state.isPlaying = false;
    switchScreen("setup");
  });

  // Game Over Buttons
  DOM.btnPlayAgain.addEventListener("click", () => {
    startGame(true); // Restart same teams
  });
  DOM.btnNewGame.addEventListener("click", () => {
    switchScreen("setup");
  });

  // Global Keyboard Shortcuts
  window.addEventListener("keydown", handleKeydown);
}

// ============================================================================
// GAME LOGIC & WORKFLOW
// ============================================================================

/**
 * Start a brand new game session
 */
function startGame(playAgain = false) {
  // Capture team names
  const teamAName = DOM.inputTeamA.value.trim() || "Team A";
  const teamBName = DOM.inputTeamB.value.trim() || "Team B";

  state.teamA = {
    name: teamAName,
    score: 0,
    stats: { correct: 0, taboo: 0, pass: 0 }
  };
  state.teamB = {
    name: teamBName,
    score: 0,
    stats: { correct: 0, taboo: 0, pass: 0 }
  };

  state.currentRound = 1;
  state.turnNumberInRound = 1;
  state.selectedCategory = DOM.selectCategory.value;

  // Determine starting team
  const starterChoice = DOM.selectStarter.value;
  if (starterChoice === "random") {
    state.startingTeam = Math.random() < 0.5 ? "A" : "B";
    showToast(`Coin Toss: ${state.startingTeam === "A" ? teamAName : teamBName} starts!`);
  } else {
    state.startingTeam = starterChoice;
  }
  state.currentTeam = state.startingTeam;

  // Build and shuffle active deck
  buildActiveDeck();

  // Reset UI
  DOM.liveNameTeamA.textContent = state.teamA.name;
  DOM.liveNameTeamB.textContent = state.teamB.name;
  DOM.liveScoreTeamA.textContent = "0";
  DOM.liveScoreTeamB.textContent = "0";

  switchScreen("game");
  state.isPlaying = true;

  sound.playClick();
  startTurn();
}

/**
 * Filter and shuffle cards for the game
 */
function buildActiveDeck() {
  let cards = [...state.allCards];
  if (state.selectedCategory !== "ALL") {
    cards = cards.filter(c => c.category === state.selectedCategory);
    // If category has very few cards, fallback to all cards
    if (cards.length < 10) {
      cards = [...state.allCards];
    }
  }

  // Fisher-Yates Shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  state.activeDeck = cards;
  state.deckIndex = 0;
}

/**
 * Start a 60s turn for the active team
 */
function startTurn() {
  clearInterval(state.timerInterval);
  state.isPaused = false;
  state.timeLeft = state.turnDuration;
  state.turnStats = { correct: 0, taboo: 0, pass: 0 };
  state.turnHistory = [];

  // Update DOM turn indicators
  updateMatchHeader();
  renderTurnHistory();

  // Draw card
  nextCard(false);

  // Initialize timer UI
  updateTimerUI();

  // Start Interval loop
  state.timerInterval = setInterval(() => {
    if (!state.isPaused) {
      state.timeLeft--;
      updateTimerUI();

      // Audio ticks
      if (state.timeLeft <= 3 && state.timeLeft > 0) {
        sound.playUrgentTick();
      } else if (state.timeLeft <= 10 && state.timeLeft > 3) {
        sound.playTick();
      }

      // Time expired
      if (state.timeLeft <= 0) {
        clearInterval(state.timerInterval);
        endTurn();
      }
    }
  }, 1000);
}

/**
 * Update the SVG circular timer and digital seconds
 */
function updateTimerUI() {
  DOM.timerDisplay.textContent = state.timeLeft;

  // SVG dashoffset calculation: circumference = 2 * PI * 40 = 251.2
  const circumference = 251.2;
  const progressRatio = state.timeLeft / state.turnDuration;
  const offset = circumference * (1 - progressRatio);
  DOM.timerProgressRing.style.strokeDashoffset = offset;

  // Urgency states
  DOM.timerBadge.classList.remove("warning", "urgent");
  if (state.timeLeft <= 10) {
    DOM.timerBadge.classList.add("urgent");
  } else if (state.timeLeft <= 30) {
    DOM.timerBadge.classList.add("warning");
  }
}

/**
 * Update Scoreboard & Round Indicator
 */
function updateMatchHeader() {
  DOM.liveScoreTeamA.textContent = state.teamA.score;
  DOM.liveScoreTeamB.textContent = state.teamB.score;
  DOM.liveRoundBadge.textContent = `Round ${state.currentRound} / ${state.totalRounds}`;
  DOM.liveCardsCount.textContent = `Card #${state.deckIndex + 1}`;

  // Active speaking indicator
  if (state.currentTeam === "A") {
    DOM.matchTeamA.classList.add("active-turn");
    DOM.matchTeamB.classList.remove("active-turn");
  } else {
    DOM.matchTeamB.classList.add("active-turn");
    DOM.matchTeamA.classList.remove("active-turn");
  }
}

/**
 * Advance to next card in the deck
 */
function nextCard(animate = true) {
  if (state.deckIndex >= state.activeDeck.length) {
    // Reshuffle deck if ran out
    buildActiveDeck();
  }

  state.currentCard = state.activeDeck[state.deckIndex];
  state.deckIndex++;

  renderCard(state.currentCard);
}

/**
 * Render the Taboo card in DOM
 */
function renderCard(card) {
  if (!card) return;

  DOM.cardCategory.textContent = card.category || "General";
  DOM.cardLevel.textContent = card.level || "A1";
  DOM.cardMainWord.textContent = card.word;

  DOM.cardForbiddenList.innerHTML = "";
  card.taboo.forEach(forbidden => {
    const item = document.createElement("div");
    item.className = "forbidden-item";
    item.innerHTML = `<span class="forbidden-cross">✕</span> ${escapeHTML(forbidden)}`;
    DOM.cardForbiddenList.appendChild(item);
  });
}

/**
 * Handle "Correct" Button (+1 Point)
 */
function handleCorrect() {
  if (!state.isPlaying || state.isPaused) return;

  const currentTeamKey = state.currentTeam === "A" ? "teamA" : "teamB";
  state[currentTeamKey].score += 1;
  state[currentTeamKey].stats.correct += 1;
  state.turnStats.correct += 1;

  state.turnHistory.unshift({
    type: "correct",
    word: state.currentCard.word
  });

  sound.playCorrect();
  animateCard("correct");
  renderTurnHistory();
  updateMatchHeader();
  nextCard();
}

/**
 * Handle "Taboo" Button (-1 Point)
 */
function handleTaboo() {
  if (!state.isPlaying || state.isPaused) return;

  const currentTeamKey = state.currentTeam === "A" ? "teamA" : "teamB";
  state[currentTeamKey].score -= 1;
  state[currentTeamKey].stats.taboo += 1;
  state.turnStats.taboo += 1;

  state.turnHistory.unshift({
    type: "taboo",
    word: state.currentCard.word
  });

  sound.playTaboo();
  animateCard("taboo");
  renderTurnHistory();
  updateMatchHeader();
  nextCard();
}

/**
 * Handle "Pass" Button (0 Point change)
 */
function handlePass() {
  if (!state.isPlaying || state.isPaused) return;

  const currentTeamKey = state.currentTeam === "A" ? "teamA" : "teamB";
  state[currentTeamKey].stats.pass += 1;
  state.turnStats.pass += 1;

  state.turnHistory.unshift({
    type: "pass",
    word: state.currentCard.word
  });

  sound.playPass();
  animateCard("pass");
  renderTurnHistory();
  nextCard();
}

/**
 * Apply card visual micro-animations
 */
function animateCard(type) {
  const card = DOM.activeTabooCard;
  card.classList.remove("card-animate-correct", "card-animate-taboo", "card-animate-pass");
  void card.offsetWidth; // Trigger reflow

  if (type === "correct") {
    card.classList.add("card-animate-correct");
  } else if (type === "taboo") {
    card.classList.add("card-animate-taboo");
  } else if (type === "pass") {
    card.classList.add("card-animate-pass");
  }
}

/**
 * Render the side feed of current turn guesses
 */
function renderTurnHistory() {
  DOM.turnHistoryList.innerHTML = "";
  state.turnHistory.slice(0, 10).forEach(item => {
    const li = document.createElement("li");
    li.className = `turn-history-item ${item.type}`;
    let icon = "✓";
    if (item.type === "taboo") icon = "✕";
    if (item.type === "pass") icon = "⏭";
    li.innerHTML = `<span>${icon} ${escapeHTML(item.word)}</span> <span>${item.type.toUpperCase()}</span>`;
    DOM.turnHistoryList.appendChild(li);
  });
}

/**
 * End the current turn (timer reached 0 or ended early)
 */
function endTurn() {
  clearInterval(state.timerInterval);
  sound.playTimeUp();

  // Populate Turn Intermission Modal
  const finishedTeamName = state.currentTeam === "A" ? state.teamA.name : state.teamB.name;
  DOM.intermissionTitle = document.getElementById("intermission-title");
  DOM.intermissionTitle.textContent = `${finishedTeamName}'s Turn Ended!`;

  DOM.recapCorrectNum.textContent = `+${state.turnStats.correct}`;
  DOM.recapTabooNum.textContent = `-${state.turnStats.taboo}`;
  DOM.recapPassNum.textContent = `${state.turnStats.pass}`;

  // Check if round or match is concluding
  if (state.turnNumberInRound === 1) {
    // Switch to second team of current round
    state.turnNumberInRound = 2;
    state.currentTeam = state.currentTeam === "A" ? "B" : "A";
    const nextTeamName = state.currentTeam === "A" ? state.teamA.name : state.teamB.name;

    DOM.intermissionNextTeam.textContent = nextTeamName;
    DOM.nextTeamCallout.className = `next-team-callout team-${state.currentTeam.toLowerCase()}`;
    DOM.btnNextTurnReady.textContent = `START ${nextTeamName.toUpperCase()}'S TURN ▶`;

    openModal(DOM.modalTurnEnd);
  } else {
    // Both teams have played their turns in this round
    if (state.currentRound < state.totalRounds) {
      // Advance to next round
      state.currentRound++;
      state.turnNumberInRound = 1;
      state.currentTeam = state.startingTeam; // Starts with round starter
      const nextTeamName = state.currentTeam === "A" ? state.teamA.name : state.teamB.name;

      DOM.intermissionTitle.textContent = `Round ${state.currentRound - 1} Complete!`;
      DOM.intermissionSubtitle.textContent = `Get ready for Round ${state.currentRound} / ${state.totalRounds}`;
      DOM.intermissionNextTeam.textContent = nextTeamName;
      DOM.nextTeamCallout.className = `next-team-callout team-${state.currentTeam.toLowerCase()}`;
      DOM.btnNextTurnReady.textContent = `START ROUND ${state.currentRound} ▶`;

      openModal(DOM.modalTurnEnd);
    } else {
      // Game Over! All rounds completed!
      endGame();
    }
  }
}

/**
 * Close intermission modal and start the next turn
 */
function startNextTurn() {
  closeModal(DOM.modalTurnEnd);
  startTurn();
}

/**
 * Conclude Game and Show Victory Podium Screen
 */
function endGame() {
  state.isPlaying = false;
  clearInterval(state.timerInterval);

  switchScreen("gameover");

  // Determine winner
  const scoreA = state.teamA.score;
  const scoreB = state.teamB.score;

  DOM.finalNameTeamA.textContent = state.teamA.name;
  DOM.finalScoreTeamA.textContent = scoreA;
  DOM.statsCorrectA.textContent = state.teamA.stats.correct;
  DOM.statsTabooA.textContent = state.teamA.stats.taboo;
  DOM.statsPassA.textContent = state.teamA.stats.pass;

  DOM.finalNameTeamB.textContent = state.teamB.name;
  DOM.finalScoreTeamB.textContent = scoreB;
  DOM.statsCorrectB.textContent = state.teamB.stats.correct;
  DOM.statsTabooB.textContent = state.teamB.stats.taboo;
  DOM.statsPassB.textContent = state.teamB.stats.pass;

  DOM.finalTeamACol.classList.remove("is-winner");
  DOM.finalTeamBCol.classList.remove("is-winner");
  DOM.crownTeamA.style.display = "none";
  DOM.crownTeamB.style.display = "none";

  if (scoreA > scoreB) {
    DOM.winnerHeadline.textContent = `🏆 ${state.teamA.name} Wins!`;
    DOM.winnerSubtitle.textContent = `Magnificent victory with ${scoreA} points!`;
    DOM.finalTeamACol.classList.add("is-winner");
    DOM.crownTeamA.style.display = "block";
  } else if (scoreB > scoreA) {
    DOM.winnerHeadline.textContent = `🏆 ${state.teamB.name} Wins!`;
    DOM.winnerSubtitle.textContent = `Magnificent victory with ${scoreB} points!`;
    DOM.finalTeamBCol.classList.add("is-winner");
    DOM.crownTeamB.style.display = "block";
  } else {
    DOM.winnerHeadline.textContent = `🤝 It's a Tie!`;
    DOM.winnerSubtitle.textContent = `Incredible match! Both teams scored ${scoreA} points!`;
  }

  sound.playVictory();
  triggerConfetti();
}

// ============================================================================
// PAUSE MODAL & TEXT-TO-SPEECH
// ============================================================================
function openPauseModal() {
  if (!state.isPlaying) return;
  state.isPaused = true;
  openModal(DOM.modalPause);
}

function closePauseModal() {
  closeModal(DOM.modalPause);
}

function resumeGame() {
  closePauseModal();
  state.isPaused = false;
}

/**
 * Text-to-speech pronunciation for current card
 */
function speakCurrentWord() {
  if (!state.currentCard || !window.speechSynthesis) return;

  window.speechSynthesis.cancel(); // Stop any pending speech
  const utterance = new SpeechSynthesisUtterance(state.currentCard.word);
  utterance.lang = "en-US";
  utterance.rate = 0.9; // Slightly slower for language learners
  window.speechSynthesis.speak(utterance);

  DOM.btnSpeakWord.style.transform = "scale(1.2)";
  setTimeout(() => {
    DOM.btnSpeakWord.style.transform = "";
  }, 200);
}

// ============================================================================
// KEYBOARD CONTROLS
// ============================================================================
function handleKeydown(e) {
  // Ignore if user is currently typing in an input field
  if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    return;
  }

  // Escape key toggles Pause
  if (e.key === "Escape") {
    if (state.isPlaying) {
      if (state.isPaused) {
        resumeGame();
      } else {
        openPauseModal();
      }
    }
    return;
  }

  // Only handle game controls during active play
  if (!state.isPlaying || state.isPaused) return;

  const key = e.key.toLowerCase();
  const code = e.code;

  if (code === "Space" || key === "c" || code === "ArrowUp") {
    e.preventDefault();
    handleCorrect();
  } else if (key === "x" || key === "t" || code === "ArrowDown") {
    e.preventDefault();
    handleTaboo();
  } else if (key === "p" || code === "ArrowRight") {
    e.preventDefault();
    handlePass();
  } else if (key === "s") {
    e.preventDefault();
    speakCurrentWord();
  }
}

// ============================================================================
// CARD DECK INSPECTOR MODAL
// ============================================================================
function openDeckBrowser() {
  filterDeckBrowser();
  openModal(DOM.modalDeck);
}

function closeDeckBrowser() {
  closeModal(DOM.modalDeck);
}

function filterDeckBrowser() {
  const query = DOM.deckSearchInput.value.toLowerCase().trim();
  const cat = DOM.deckCategoryFilter.value;

  const filtered = state.allCards.filter(card => {
    const matchesCat = cat === "ALL" || card.category === cat;
    const matchesQuery =
      !query ||
      card.word.toLowerCase().includes(query) ||
      card.taboo.some(t => t.toLowerCase().includes(query)) ||
      card.category.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  DOM.deckCardsContainer.innerHTML = "";

  if (filtered.length === 0) {
    DOM.deckCardsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 20px;">No cards found matching your search.</p>`;
    return;
  }

  filtered.forEach(card => {
    const cardEl = document.createElement("div");
    cardEl.className = "mini-card";
    cardEl.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span class="mini-card-word">${escapeHTML(card.word)}</span>
        <span style="font-size: 0.7rem; color: #818cf8;">${escapeHTML(card.category)}</span>
      </div>
      <div class="mini-taboo-tags">
        ${card.taboo.map(t => `<span class="mini-tag">${escapeHTML(t)}</span>`).join("")}
      </div>
    `;
    DOM.deckCardsContainer.appendChild(cardEl);
  });
}

// ============================================================================
// UI HELPERS (THEMES, FULLSCREEN, MODALS, TOAST)
// ============================================================================
function switchScreen(screenName) {
  DOM.screenSetup.classList.remove("active");
  DOM.screenGame.classList.remove("active");
  DOM.screenGameover.classList.remove("active");

  if (screenName === "setup") {
    DOM.screenSetup.classList.add("active");
  } else if (screenName === "game") {
    DOM.screenGame.classList.add("active");
  } else if (screenName === "gameover") {
    DOM.screenGameover.classList.add("active");
  }
}

function openModal(modalEl) {
  modalEl.classList.add("active");
}

function closeModal(modalEl) {
  modalEl.classList.remove("active");
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("taboo_theme", next);
  DOM.btnThemeToggle.textContent = next === "dark" ? "☀️" : "🌙";
  DOM.btnThemeToggle.title = next === "dark" ? "Switch to Daylight / Projector Mode" : "Switch to Neon Dark Mode";
}

function loadSavedTheme() {
  const saved = localStorage.getItem("taboo_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  DOM.btnThemeToggle.textContent = saved === "dark" ? "☀️" : "🌙";
}

function updateSoundButtonUI() {
  DOM.btnSoundToggle.textContent = sound.enabled ? "🔊" : "🔇";
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(err => {
      console.warn("Fullscreen request error:", err);
    });
  } else {
    document.exitFullscreen().catch(err => {
      console.warn("Exit fullscreen error:", err);
    });
  }
}

function showToast(message) {
  DOM.toastNotice.textContent = message;
  DOM.toastNotice.classList.add("show");
  setTimeout(() => {
    DOM.toastNotice.classList.remove("show");
  }, 2200);
}

function escapeHTML(str) {
  const p = document.createElement("p");
  p.textContent = str;
  return p.innerHTML;
}

// ============================================================================
// CELEBRATION / CONFETTI ENGINE
// ============================================================================
function triggerConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ["#06b6d4", "#ec4899", "#10b981", "#f59e0b", "#8b5cf6", "#3b82f6", "#ffffff"];

  for (let i = 0; i < 150; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2 + (Math.random() - 0.5) * 100,
      vx: (Math.random() - 0.5) * 22,
      vy: (Math.random() - 1) * 18 - 4,
      size: Math.random() * 8 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rSpeed: (Math.random() - 0.5) * 12,
      gravity: 0.45,
      opacity: 1
    });
  }

  let animationFrame;
  function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rSpeed;
      p.opacity -= 0.005;

      if (p.opacity > 0) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    });

    if (alive) {
      animationFrame = requestAnimationFrame(updateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  updateConfetti();
}

// Window resize handler for confetti canvas
window.addEventListener("resize", () => {
  const canvas = document.getElementById("confetti-canvas");
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});

// Run initialization once DOM is ready
document.addEventListener("DOMContentLoaded", initApp);
