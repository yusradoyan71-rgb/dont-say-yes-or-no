/**
 * KEEP OR PASS 🎲 - Main Game Engine
 * Fully functional TV game-show style classroom English game for 7th & 8th graders.
 */

// =============================================================================
// 1. DEFAULT CONFIGURATION & PRESETS
// =============================================================================
const TEAM_PRESETS = [
  { name: "Tigers", avatar: "🐯", color: "var(--team-1)" },
  { name: "Lions", avatar: "🦁", color: "var(--team-2)" },
  { name: "Eagles", avatar: "🦅", color: "var(--team-3)" },
  { name: "Sharks", avatar: "🦈", color: "var(--team-4)" },
  { name: "Dragons", avatar: "🐉", color: "var(--team-5)" },
  { name: "Wolves", avatar: "🐺", color: "var(--team-6)" }
];

const STANDARD_CARD_VALUES = [
  // Moderate values
  { value: 50, label: "+50", type: "positive", icon: "✨" },
  { value: 100, label: "+100", type: "positive", icon: "⭐" },
  { value: 150, label: "+150", type: "positive", icon: "🌟" },
  { value: 200, label: "+200", type: "positive", icon: "🎉" },
  { value: 250, label: "+250", type: "positive", icon: "🔥" },
  { value: 300, label: "+300", type: "positive", icon: "🚀" },
  { value: 400, label: "+400", type: "positive", icon: "💎" },
  { value: 500, label: "+500", type: "positive", icon: "🏆" },
  { value: 750, label: "+750", type: "positive", icon: "👑" },
  { value: 1000, label: "+1000", type: "jackpot", icon: "💎 JACKPOT" },

  // Negative values
  { value: -50, label: "-50", type: "negative", icon: "⚡" },
  { value: -100, label: "-100", type: "negative", icon: "💔" },
  { value: -150, label: "-150", type: "negative", icon: "🌧️" },
  { value: -200, label: "-200", type: "negative", icon: "⚠️" },
  { value: -250, label: "-250", type: "negative", icon: "💥" },
  { value: -300, label: "-300", type: "negative", icon: "💀" },
  { value: -400, label: "-400", type: "negative", icon: "🌪️" },
  { value: -500, label: "-500", type: "negative", icon: "😱" },
  { value: -750, label: "-750", type: "negative", icon: "☠️" },
  { value: -1000, label: "-1000", type: "disaster", icon: "💣 DISASTER" }
];

const SPECIAL_CARDS = [
  { value: 1000, label: "+1000", type: "jackpot", icon: "💎 JACKPOT", title: "JACKPOT!" },
  { value: -1000, label: "-1000", type: "disaster", icon: "💣 DISASTER", title: "TOTAL DISASTER!" },
  { value: 600, label: "+600", type: "positive", icon: "🎁 BONUS", title: "LUCKY BONUS!" },
  { value: 800, label: "+800", type: "positive", icon: "⚡ MEGA POWER", title: "MEGA SURGE!" },
  { value: -800, label: "-800", type: "negative", icon: "🌩️ THUNDERSTRIKE", title: "THUNDERSTRIKE!" }
];

// =============================================================================
// 2. GAME STATE
// =============================================================================
class KeepOrPassGame {
  constructor() {
    this.selectedTeamCount = 4;
    this.selectedRounds = 5;
    this.timerDuration = 45; // in seconds, 0 = off
    this.deckMode = "standard";

    this.teams = [];
    this.currentRound = 1;
    this.currentTeamIndex = 0;
    this.questionDeck = [];
    this.cardDeck = [];

    this.currentQuestion = null;
    this.currentMysteryCard = null;
    this.turnState = "idle"; // "question", "correct_feedback", "incorrect_feedback", "mystery_choice", "reveal", "gameover"
    this.hasMadeDecision = false;

    // Timer handles
    this.timerInterval = null;
    this.timerRemaining = 0;

    // Confetti System
    this.confettiInstance = new ConfettiManager("confetti-canvas");

    this.initDOM();
    this.bindEvents();
  }

  // Cache DOM references
  initDOM() {
    // Screens
    this.screenStart = document.getElementById("screen-start");
    this.screenSetup = document.getElementById("screen-setup");
    this.screenGame = document.getElementById("screen-game");
    this.screenGameOver = document.getElementById("screen-gameover");

    // Header elements
    this.headerGameInfo = document.getElementById("header-game-info");
    this.headerRoundText = document.getElementById("header-round-text");
    this.headerTurnIcon = document.getElementById("header-turn-icon");
    this.headerTurnText = document.getElementById("header-turn-text");
    this.btnSoundToggle = document.getElementById("btn-sound-toggle");
    this.btnProjectorToggle = document.getElementById("btn-projector-toggle");
    this.btnFullscreenToggle = document.getElementById("btn-fullscreen-toggle");
    this.btnBrandHome = document.getElementById("btn-brand-home");

    // Modals
    this.modalRules = document.getElementById("modal-how-to-play");
    this.btnOpenRules = document.getElementById("btn-open-rules");
    this.btnCloseRules = document.getElementById("btn-close-rules");
    this.btnHowToPlay = document.getElementById("btn-how-to-play");

    // Setup screen elements
    this.teamCountSelector = document.getElementById("team-count-selector");
    this.teamsInputContainer = document.getElementById("teams-input-container");
    this.roundCountSelector = document.getElementById("round-count-selector");
    this.settingTimer = document.getElementById("setting-timer");
    this.settingDeckType = document.getElementById("setting-deck-type");
    this.btnStartGame = document.getElementById("btn-start-game");
    this.btnSetupBack = document.getElementById("btn-setup-back");
    this.btnLaunchGame = document.getElementById("btn-launch-game");

    // Game screen elements
    this.liveScoreboardList = document.getElementById("scoreboard-teams-list");
    this.activeTeamAvatar = document.getElementById("active-team-avatar");
    this.activeTeamTitle = document.getElementById("active-team-title");
    this.activeTurnSubtitle = document.getElementById("active-turn-subtitle");
    this.turnTimerDisplay = document.getElementById("turn-timer-display");
    this.turnTimerSeconds = document.getElementById("turn-timer-seconds");

    // Stages
    this.stageQuestion = document.getElementById("stage-question");
    this.stageIncorrect = document.getElementById("stage-incorrect");
    this.stageCorrect = document.getElementById("stage-correct");
    this.stageMystery = document.getElementById("stage-mystery");
    this.stageReveal = document.getElementById("stage-reveal");

    // Question Stage DOM
    this.questionCategoryIcon = document.getElementById("question-category-icon");
    this.questionCategoryName = document.getElementById("question-category-name");
    this.questionText = document.getElementById("question-text");
    this.optionsGrid = document.getElementById("options-grid");
    this.btnTeacherCorrect = document.getElementById("btn-teacher-correct");
    this.btnTeacherIncorrect = document.getElementById("btn-teacher-incorrect");
    this.btnPeekAnswer = document.getElementById("btn-peek-answer");

    // Feedback DOM
    this.incorrectRevealedAnswer = document.getElementById("incorrect-revealed-answer");
    this.incorrectExplanation = document.getElementById("incorrect-explanation");
    this.btnIncorrectNext = document.getElementById("btn-incorrect-next");

    this.correctRevealedAnswer = document.getElementById("correct-revealed-answer");
    this.correctExplanation = document.getElementById("correct-explanation");
    this.btnCorrectContinue = document.getElementById("btn-correct-continue");

    // Mystery & Decision DOM
    this.mysteryCardElem = document.getElementById("mystery-card-elem");
    this.keepPassMainChoice = document.getElementById("keep-pass-main-choice");
    this.btnChoiceKeep = document.getElementById("btn-choice-keep");
    this.btnChoicePass = document.getElementById("btn-choice-pass");

    // Pass Target Selection DOM
    this.passTargetSelection = document.getElementById("pass-target-selection");
    this.passTargetTeamsGrid = document.getElementById("pass-target-teams-grid");
    this.btnPassTargetBack = document.getElementById("btn-pass-target-back");

    // Reveal DOM
    this.revealPassTransferBanner = document.getElementById("reveal-pass-transfer-banner");
    this.revealHeadline = document.getElementById("reveal-headline");
    this.revealCommentary = document.getElementById("reveal-commentary");
    this.revealCardElem = document.getElementById("reveal-card-elem");
    this.revealCardBack = document.getElementById("reveal-card-back");
    this.revealCardIcon = document.getElementById("reveal-card-icon");
    this.revealCardPoints = document.getElementById("reveal-card-points");
    this.revealCardSub = document.getElementById("reveal-card-sub");
    this.mathTargetTeamName = document.getElementById("math-target-team-name");
    this.mathPrevScore = document.getElementById("math-prev-score");
    this.mathOperator = document.getElementById("math-operator");
    this.mathCardLabel = document.getElementById("math-card-label");
    this.mathCardValue = document.getElementById("math-card-value");
    this.mathNewScore = document.getElementById("math-new-score");
    this.mathPasserNote = document.getElementById("math-passer-note");
    this.btnRevealNext = document.getElementById("btn-reveal-next");

    // Game Over DOM
    this.winnerHeadline = document.getElementById("winner-headline");
    this.podiumRankings = document.getElementById("podium-rankings");
    this.statMvpAccuracy = document.getElementById("stat-mvp-accuracy");
    this.statMvpGambler = document.getElementById("stat-mvp-gambler");
    this.statMvpDodger = document.getElementById("stat-mvp-dodger");
    this.btnPlayAgain = document.getElementById("btn-play-again");
    this.btnGameOverMenu = document.getElementById("btn-gameover-menu");

    this.selectedTargetTeamIndex = null;
    this.turnActionType = null; // "KEEP" or "PASS"

    this.renderTeamInputs();
  }

  // ===========================================================================
  // 3. EVENT BINDING
  // ===========================================================================
  bindEvents() {
    // Navigation & Modals
    this.btnStartGame.addEventListener("click", () => {
      soundEngine.playPop();
      this.showScreen("setup");
    });

    this.btnSetupBack.addEventListener("click", () => {
      soundEngine.playPop();
      this.showScreen("start");
    });

    this.btnBrandHome.addEventListener("click", () => {
      soundEngine.playPop();
      if (this.turnState !== "idle" && this.turnState !== "gameover") {
        if (confirm("Are you sure you want to exit the current game and return to the main menu?")) {
          this.stopTimer();
          this.showScreen("start");
        }
      } else {
        this.showScreen("start");
      }
    });

    this.btnHowToPlay.addEventListener("click", () => this.openRulesModal());
    this.btnOpenRules.addEventListener("click", () => this.openRulesModal());
    this.btnCloseRules.addEventListener("click", () => this.closeRulesModal());
    this.modalRules.addEventListener("click", (e) => {
      if (e.target === this.modalRules) this.closeRulesModal();
    });

    // Sound & Display Toggles
    this.btnSoundToggle.addEventListener("click", () => {
      const enabled = soundEngine.toggle();
      this.btnSoundToggle.textContent = enabled ? "🔊" : "🔇";
      this.btnSoundToggle.title = enabled ? "Mute Sound" : "Unmute Sound";
      if (enabled) soundEngine.playPop();
    });

    this.btnProjectorToggle.addEventListener("click", () => {
      soundEngine.playPop();
      document.body.classList.toggle("projector-mode");
    });

    this.btnFullscreenToggle.addEventListener("click", () => {
      soundEngine.playPop();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => console.warn(err));
      } else {
        document.exitFullscreen().catch(err => console.warn(err));
      }
    });

    // Setup Screen Controls
    this.teamCountSelector.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      soundEngine.playPop();
      this.teamCountSelector.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      this.selectedTeamCount = parseInt(btn.dataset.teams, 10);
      this.renderTeamInputs();
    });

    this.roundCountSelector.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      soundEngine.playPop();
      this.roundCountSelector.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      this.selectedRounds = parseInt(btn.dataset.rounds, 10);
    });

    this.btnLaunchGame.addEventListener("click", () => {
      soundEngine.playPop();
      this.startNewGame();
    });

    // Teacher Controls (Question Phase)
    this.btnTeacherCorrect.addEventListener("click", () => this.handleTeacherCorrect());
    this.btnTeacherIncorrect.addEventListener("click", () => this.handleTeacherIncorrect());

    this.btnPeekAnswer.addEventListener("click", () => {
      if (!this.currentQuestion) return;
      const opt = this.currentQuestion.options[this.currentQuestion.correctIndex];
      alert(`Teacher Hint:\nCorrect Answer: ${opt}\nExplanation: ${this.currentQuestion.explanation}`);
    });

    // Feedback Transitions
    this.btnIncorrectNext.addEventListener("click", () => {
      soundEngine.playPop();
      this.advanceToNextTurn();
    });

    this.btnCorrectContinue.addEventListener("click", () => {
      soundEngine.playPop();
      this.enterMysteryCardPhase();
    });

    // Keep or Pass Decision
    this.btnChoiceKeep.addEventListener("click", () => this.handleDecisionKeep());
    this.btnChoicePass.addEventListener("click", () => this.handleDecisionPass());
    this.btnPassTargetBack.addEventListener("click", () => this.cancelPassTargetSelection());

    // Reveal Next Turn
    this.btnRevealNext.addEventListener("click", () => {
      soundEngine.playPop();
      this.advanceToNextTurn();
    });

    // Game Over Actions
    this.btnPlayAgain.addEventListener("click", () => {
      soundEngine.playPop();
      this.restartSameTeams();
    });

    this.btnGameOverMenu.addEventListener("click", () => {
      soundEngine.playPop();
      this.showScreen("start");
    });

    // Global Keyboard Shortcuts for Teachers
    window.addEventListener("keydown", (e) => this.handleKeyboardShortcut(e));
  }

  openRulesModal() {
    soundEngine.playPop();
    this.modalRules.classList.add("active");
  }

  closeRulesModal() {
    soundEngine.playPop();
    this.modalRules.classList.remove("active");
  }

  // Switch Active Screen
  showScreen(name) {
    [this.screenStart, this.screenSetup, this.screenGame, this.screenGameOver].forEach(s => s.classList.remove("active"));

    if (name === "start") {
      this.screenStart.classList.add("active");
      this.headerGameInfo.style.display = "none";
      this.turnState = "idle";
    } else if (name === "setup") {
      this.screenSetup.classList.add("active");
      this.headerGameInfo.style.display = "none";
    } else if (name === "game") {
      this.screenGame.classList.add("active");
      this.headerGameInfo.style.display = "flex";
    } else if (name === "gameover") {
      this.screenGameOver.classList.add("active");
      this.headerGameInfo.style.display = "none";
    }
  }

  // Switch Active Sub-Stage inside Game Arena
  showStage(stageName) {
    [this.stageQuestion, this.stageIncorrect, this.stageCorrect, this.stageMystery, this.stageReveal].forEach(st => st.classList.remove("active"));

    if (stageName === "question") this.stageQuestion.classList.add("active");
    if (stageName === "incorrect") this.stageIncorrect.classList.add("active");
    if (stageName === "correct") this.stageCorrect.classList.add("active");
    if (stageName === "mystery") this.stageMystery.classList.add("active");
    if (stageName === "reveal") this.stageReveal.classList.add("active");
  }

  // Render input fields for team customization
  renderTeamInputs() {
    this.teamsInputContainer.innerHTML = "";
    for (let i = 0; i < this.selectedTeamCount; i++) {
      const preset = TEAM_PRESETS[i] || { name: `Team ${i + 1}`, avatar: "⭐", color: "var(--neon-cyan)" };

      const card = document.createElement("div");
      card.className = "team-input-card";
      card.innerHTML = `
        <div class="team-avatar-badge">${preset.avatar}</div>
        <div class="team-input-fields">
          <span class="team-num-label">TEAM ${i + 1}</span>
          <input type="text" class="team-name-input" id="team-input-${i}" value="${preset.name}" placeholder="Team ${i + 1} Name" maxlength="20">
        </div>
      `;
      this.teamsInputContainer.appendChild(card);
    }
  }

  // ===========================================================================
  // 4. GAME INITIALIZATION & DECKS
  // ===========================================================================
  startNewGame() {
    // Read custom team names from setup inputs
    this.teams = [];
    for (let i = 0; i < this.selectedTeamCount; i++) {
      const input = document.getElementById(`team-input-${i}`);
      const preset = TEAM_PRESETS[i] || { name: `Team ${i + 1}`, avatar: "⭐", color: "var(--neon-cyan)" };
      const teamName = (input && input.value.trim()) ? input.value.trim() : preset.name;

      this.teams.push({
        id: i + 1,
        name: teamName,
        avatar: preset.avatar,
        color: preset.color,
        score: 0,
        correctCount: 0,
        wrongCount: 0,
        keepCount: 0,
        passCount: 0,
        highestGain: 0,
        bestPassDodge: 0
      });
    }

    this.totalRounds = this.selectedRounds;
    this.timerDuration = parseInt(this.settingTimer.value, 10);
    this.deckMode = this.settingDeckType.value;

    this.currentRound = 1;
    this.currentTeamIndex = 0;

    // Build fresh shuffled question deck (guaranteed no repeats)
    this.buildQuestionDeck();
    this.buildMysteryCardDeck();

    this.showScreen("game");
    this.renderScoreboard();
    this.startTurn();
  }

  restartSameTeams() {
    this.teams.forEach(t => {
      t.score = 0;
      t.correctCount = 0;
      t.wrongCount = 0;
      t.keepCount = 0;
      t.passCount = 0;
      t.highestGain = 0;
      t.bestPassDodge = 0;
    });

    this.currentRound = 1;
    this.currentTeamIndex = 0;

    this.buildQuestionDeck();
    this.buildMysteryCardDeck();

    this.showScreen("game");
    this.renderScoreboard();
    this.startTurn();
  }

  buildQuestionDeck() {
    const rawList = typeof QUESTION_BANK !== 'undefined' ? QUESTION_BANK : [];
    // Deep clone and shuffle (Fisher-Yates)
    this.questionDeck = [...rawList].sort(() => Math.random() - 0.5);
  }

  buildMysteryCardDeck() {
    let pool = [...STANDARD_CARD_VALUES, ...STANDARD_CARD_VALUES]; // Double standard pool
    if (this.deckMode === "special") {
      pool = [...pool, ...SPECIAL_CARDS, ...SPECIAL_CARDS];
    }
    this.cardDeck = pool.sort(() => Math.random() - 0.5);
  }

  drawMysteryCard() {
    if (this.cardDeck.length === 0) {
      this.buildMysteryCardDeck();
    }
    return this.cardDeck.pop();
  }

  // ===========================================================================
  // 5. TURN LIFECYCLE
  // ===========================================================================
  startTurn() {
    this.hasMadeDecision = false;
    this.selectedTargetTeamIndex = null;
    this.turnActionType = null;
    if (this.keepPassMainChoice) this.keepPassMainChoice.style.display = "block";
    if (this.passTargetSelection) this.passTargetSelection.style.display = "none";
    if (this.btnPassTargetBack) this.btnPassTargetBack.style.display = "inline-flex";
    if (this.revealPassTransferBanner) this.revealPassTransferBanner.style.display = "none";
    if (this.mathPasserNote) this.mathPasserNote.style.display = "none";

    const currentTeam = this.teams[this.currentTeamIndex];

    // Update Header
    this.headerRoundText.textContent = `ROUND ${this.currentRound} / ${this.totalRounds}`;
    this.headerTurnIcon.textContent = currentTeam.avatar;
    this.headerTurnText = document.getElementById("header-turn-text");
    this.headerTurnText.textContent = `TEAM ${this.currentTeamIndex + 1} / ${this.teams.length}`;

    // Update Banner
    this.activeTeamAvatar.textContent = currentTeam.avatar;
    this.activeTeamTitle.textContent = `${currentTeam.name.toUpperCase()}'S TURN`;
    this.activeTurnSubtitle.textContent = "ANSWER THE QUESTION!";

    // Highlight active team on scoreboard
    this.renderScoreboard();

    // Pick next question from deck
    if (this.questionDeck.length === 0) {
      this.buildQuestionDeck();
    }
    this.currentQuestion = this.questionDeck.pop();

    // Prepare Question Stage UI
    this.questionCategoryIcon.textContent = this.currentQuestion.categoryIcon || "📚";
    this.questionCategoryName.textContent = this.currentQuestion.category || "English";
    this.questionText.textContent = this.currentQuestion.question;

    // Render 4 Options
    for (let i = 0; i < 4; i++) {
      const optCard = document.getElementById(`option-card-${i}`);
      const optText = document.getElementById(`option-text-${i}`);
      optCard.classList.remove("correct-highlight");
      if (this.currentQuestion.options && this.currentQuestion.options[i]) {
        // Strip out leading "A) ", "B) " if already present in option string, or preserve neatly
        optText.textContent = this.currentQuestion.options[i].replace(/^[A-D]\)\s*/, "");
        optCard.style.display = "flex";
      } else {
        optCard.style.display = "none";
      }
    }

    this.turnState = "question";
    this.showStage("question");
    soundEngine.playWhoosh();

    // Start Timer if enabled
    this.startTimer();
  }

  // Timer logic
  startTimer() {
    this.stopTimer();
    if (this.timerDuration <= 0) {
      this.turnTimerDisplay.style.display = "none";
      return;
    }

    this.timerRemaining = this.timerDuration;
    this.turnTimerDisplay.style.display = "inline-flex";
    this.turnTimerDisplay.classList.remove("warning");
    this.turnTimerSeconds.textContent = `${this.timerRemaining}s`;

    this.timerInterval = setInterval(() => {
      this.timerRemaining--;
      this.turnTimerSeconds.textContent = `${this.timerRemaining}s`;

      if (this.timerRemaining <= 5 && this.timerRemaining > 0) {
        this.turnTimerDisplay.classList.add("warning");
        soundEngine.playTimerWarning();
      } else if (this.timerRemaining > 5) {
        soundEngine.playTimerTick();
      }

      if (this.timerRemaining <= 0) {
        this.stopTimer();
      }
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  // ===========================================================================
  // 6. TEACHER ANSWER CONTROLS
  // ===========================================================================
  handleTeacherCorrect() {
    if (this.turnState !== "question") return;
    this.stopTimer();
    const currentTeam = this.teams[this.currentTeamIndex];
    currentTeam.correctCount++;

    soundEngine.playCorrect();

    // Highlight correct option
    const correctIdx = this.currentQuestion.correctIndex;
    const correctCard = document.getElementById(`option-card-${correctIdx}`);
    if (correctCard) correctCard.classList.add("correct-highlight");

    // Populate Correct Feedback Stage
    const correctOpt = this.currentQuestion.options[correctIdx];
    this.correctRevealedAnswer.textContent = correctOpt;
    this.correctExplanation.textContent = this.currentQuestion.explanation || "";

    this.turnState = "correct_feedback";
    this.showStage("correct");
  }

  handleTeacherIncorrect() {
    if (this.turnState !== "question") return;
    this.stopTimer();
    const currentTeam = this.teams[this.currentTeamIndex];
    currentTeam.wrongCount++;

    soundEngine.playIncorrect();

    // Highlight correct option for educational learning
    const correctIdx = this.currentQuestion.correctIndex;
    const correctOpt = this.currentQuestion.options[correctIdx];
    this.incorrectRevealedAnswer.textContent = correctOpt;
    this.incorrectExplanation.textContent = this.currentQuestion.explanation || "";

    this.turnState = "incorrect_feedback";
    this.showStage("incorrect");
  }

  // ===========================================================================
  // 7. MYSTERY CARD PHASE & DECISION
  // ===========================================================================
  enterMysteryCardPhase() {
    this.turnState = "mystery_choice";
    this.selectedTargetTeamIndex = null;
    this.turnActionType = null;
    this.hasMadeDecision = false;

    // Draw the card point object secretly (Value is NOT placed into HTML yet!)
    this.currentMysteryCard = this.drawMysteryCard();

    // Reset mystery card element to unflipped state
    this.mysteryCardElem.classList.remove("flipped", "shake-suspense");
    if (this.keepPassMainChoice) this.keepPassMainChoice.style.display = "block";
    if (this.passTargetSelection) this.passTargetSelection.style.display = "none";
    if (this.btnPassTargetBack) this.btnPassTargetBack.style.display = "inline-flex";

    this.showStage("mystery");
  }

  handleDecisionKeep() {
    if (this.turnState !== "mystery_choice" || this.hasMadeDecision) return;
    this.hasMadeDecision = true;
    this.turnActionType = "KEEP";

    soundEngine.startSuspense();
    this.mysteryCardElem.classList.add("shake-suspense");

    // Dramatic reveal sequence
    setTimeout(() => {
      soundEngine.stopSuspense();
      this.executeKeepReveal();
    }, 700);
  }

  executeKeepReveal() {
    const currentTeam = this.teams[this.currentTeamIndex];
    const card = this.currentMysteryCard;
    const previousScore = currentTeam.score;

    currentTeam.keepCount++;
    currentTeam.score += card.value;

    if (card.value > currentTeam.highestGain) {
      currentTeam.highestGain = card.value;
    }

    // Sound effect and card styling
    let reactionText = "🔥 GREAT CHOICE!";
    let reactionClass = "positive";

    if (card.type === "jackpot" || card.value >= 750) {
      soundEngine.playJackpot();
      this.confettiInstance.fireCelebration(1.5);
      reactionText = "💎 JACKPOT! MASSIVE SCORE!";
      reactionClass = "positive";
    } else if (card.type === "disaster" || card.value <= -750) {
      soundEngine.playDisaster();
      reactionText = "💣 TOTAL DISASTER! OH NO!";
      reactionClass = "negative";
    } else if (card.value > 0) {
      soundEngine.playPositiveReveal();
      reactionText = "🔥 GREAT CHOICE! POINTS EARNED!";
      reactionClass = "positive";
    } else {
      soundEngine.playNegativeReveal();
      reactionText = "💀 OH NO! A TOUGH LOSS!";
      reactionClass = "negative";
    }

    // Hide pass transfer banner on KEEP
    if (this.revealPassTransferBanner) this.revealPassTransferBanner.style.display = "none";

    // Set Reveal Card styling
    this.revealHeadline.textContent = `🔓 REVEALED: ${card.label} POINTS!`;
    this.revealHeadline.className = `reveal-status-headline ${reactionClass}`;
    this.revealCommentary.textContent = reactionText;
    this.revealCommentary.className = `reveal-commentary ${reactionClass}`;

    this.revealCardBack.className = `card-face card-face-back ${card.type}`;
    this.revealCardIcon.textContent = card.icon.includes(" ") ? card.icon.split(" ")[0] : card.icon;
    this.revealCardPoints.textContent = card.label;
    this.revealCardSub.textContent = "POINTS";

    // Set Score Math Breakdown for Current Team
    if (this.mathTargetTeamName) this.mathTargetTeamName.textContent = `${currentTeam.avatar} ${currentTeam.name.toUpperCase()}`;
    this.mathPrevScore.textContent = previousScore;
    this.mathOperator.textContent = card.value >= 0 ? "+" : "-";
    this.mathCardLabel.textContent = "Mystery Card";
    this.mathCardValue.textContent = `${Math.abs(card.value)} pts`;
    this.mathNewScore.textContent = currentTeam.score;
    if (this.mathPasserNote) this.mathPasserNote.style.display = "none";

    // Show floating delta popup on scoreboard
    this.showFloatingDelta(this.currentTeamIndex, card.value);

    // Update scoreboard immediately
    this.renderScoreboard();

    this.turnState = "reveal";
    this.showStage("reveal");
  }

  handleDecisionPass() {
    if (this.turnState !== "mystery_choice" || this.hasMadeDecision) return;

    if (this.teams.length <= 1) {
      alert("Cannot pass when only 1 team is playing!");
      return;
    }

    // Switch to target selection phase WITHOUT revealing the card value!
    this.turnState = "pass_target_selection";
    soundEngine.playPop();

    if (this.keepPassMainChoice) this.keepPassMainChoice.style.display = "none";
    if (this.passTargetSelection) this.passTargetSelection.style.display = "flex";
    if (this.btnPassTargetBack) this.btnPassTargetBack.style.display = "inline-flex";

    this.renderPassTargetTeams();
  }

  cancelPassTargetSelection() {
    if (this.turnState !== "pass_target_selection" || this.hasMadeDecision) return;
    this.turnState = "mystery_choice";
    soundEngine.playPop();

    if (this.passTargetSelection) this.passTargetSelection.style.display = "none";
    if (this.keepPassMainChoice) this.keepPassMainChoice.style.display = "block";
  }

  renderPassTargetTeams() {
    if (!this.passTargetTeamsGrid) return;
    this.passTargetTeamsGrid.innerHTML = "";

    this.teams.forEach((team, index) => {
      // Current team CANNOT pass to itself
      if (index === this.currentTeamIndex) return;

      const card = document.createElement("div");
      card.className = "pass-target-card";
      card.setAttribute("style", `--team-border-color: ${team.color}`);
      card.innerHTML = `
        <div class="pass-target-avatar">${team.avatar}</div>
        <div class="pass-target-info">
          <span class="pass-target-name">${team.name}</span>
          <span class="pass-target-score">${team.score} POINTS</span>
        </div>
      `;

      card.addEventListener("click", () => this.selectPassTarget(index));
      this.passTargetTeamsGrid.appendChild(card);
    });
  }

  selectPassTarget(targetTeamIndex) {
    if (this.turnState !== "pass_target_selection" || this.hasMadeDecision) return;
    this.hasMadeDecision = true;
    this.selectedTargetTeamIndex = targetTeamIndex;
    this.turnActionType = "PASS";

    // Disable buttons & back button to lock decision
    if (this.btnPassTargetBack) this.btnPassTargetBack.style.display = "none";
    if (this.passTargetTeamsGrid) {
      const targetCards = this.passTargetTeamsGrid.querySelectorAll(".pass-target-card");
      targetCards.forEach(c => c.style.pointerEvents = "none");
    }

    soundEngine.startSuspense();
    this.mysteryCardElem.classList.add("shake-suspense");

    // Dramatic reveal sequence
    setTimeout(() => {
      soundEngine.stopSuspense();
      this.executePassReveal(targetTeamIndex);
    }, 700);
  }

  executePassReveal(targetTeamIndex) {
    const passingTeam = this.teams[this.currentTeamIndex];
    const targetTeam = this.teams[targetTeamIndex];
    const card = this.currentMysteryCard;
    const previousTargetScore = targetTeam.score;

    this.turnActionType = "PASS";
    passingTeam.passCount++;

    // Apply card value to TARGET team's score!
    targetTeam.score += card.value;

    let reactionHeadline = "";
    let reactionText = "";
    let reactionClass = "";

    if (card.value > 0) {
      // Positive card passed -> Target team gets points, passing team gave advantage!
      soundEngine.playPositiveReveal();
      reactionHeadline = "😱 YOU GAVE THEM POINTS!";
      reactionText = `${targetTeam.avatar} ${targetTeam.name.toUpperCase()} GETS ${card.label}!\nYou just gave them a big advantage! 😂`;
      reactionClass = "pass-missed";
    } else {
      // Negative card passed -> Target team loses points, smart pass by current team!
      soundEngine.playNegativeReveal();
      reactionHeadline = "😎 SMART PASS!";
      reactionText = `${targetTeam.avatar} ${targetTeam.name.toUpperCase()} LOSES ${Math.abs(card.value)} POINTS!\nThat was a VERY smart pass! 😈`;
      reactionClass = "pass-smart";

      if (Math.abs(card.value) > passingTeam.bestPassDodge) {
        passingTeam.bestPassDodge = Math.abs(card.value);
      }
    }

    // Show Pass Transfer Announcement Banner
    if (this.revealPassTransferBanner) {
      this.revealPassTransferBanner.style.display = "inline-flex";
      this.revealPassTransferBanner.textContent = `${passingTeam.avatar} ${passingTeam.name.toUpperCase()} PASSED THE CARD TO ${targetTeam.avatar} ${targetTeam.name.toUpperCase()}!`;
    }

    // Set Reveal Card styling
    this.revealHeadline.textContent = reactionHeadline;
    this.revealHeadline.className = `reveal-status-headline ${reactionClass}`;
    this.revealCommentary.textContent = reactionText;
    this.revealCommentary.className = `reveal-commentary ${reactionClass}`;

    this.revealCardBack.className = `card-face card-face-back ${card.type}`;
    this.revealCardIcon.textContent = card.icon.includes(" ") ? card.icon.split(" ")[0] : card.icon;
    this.revealCardPoints.textContent = card.label;
    this.revealCardSub.textContent = "POINTS";

    // Set Score Math Breakdown for TARGET Team
    if (this.mathTargetTeamName) this.mathTargetTeamName.textContent = `${targetTeam.avatar} ${targetTeam.name.toUpperCase()} (RECEIVING TEAM)`;
    this.mathPrevScore.textContent = previousTargetScore;
    this.mathOperator.textContent = card.value >= 0 ? "+" : "-";
    this.mathCardLabel.textContent = "Passed Mystery Card";
    this.mathCardValue.textContent = `${Math.abs(card.value)} pts`;
    this.mathNewScore.textContent = targetTeam.score;

    // Note for passing team (Score unchanged)
    if (this.mathPasserNote) {
      this.mathPasserNote.style.display = "block";
      this.mathPasserNote.textContent = `${passingTeam.avatar} ${passingTeam.name.toUpperCase()}: Score unchanged (${passingTeam.score} pts)`;
    }

    // Show floating delta popup on scoreboard for TARGET TEAM!
    this.showFloatingDelta(targetTeamIndex, card.value);

    // Update scoreboard immediately
    this.renderScoreboard();

    this.turnState = "reveal";
    this.showStage("reveal");
  }

  // ===========================================================================
  // 8. TURN & ROUND ADVANCEMENT
  // ===========================================================================
  advanceToNextTurn() {
    this.currentTeamIndex++;

    // Check if round completed
    if (this.currentTeamIndex >= this.teams.length) {
      this.currentTeamIndex = 0;
      this.currentRound++;
    }

    // Check if entire game finished
    if (this.currentRound > this.totalRounds) {
      this.showFinalScreen();
      return;
    }

    this.startTurn();
  }

  // ===========================================================================
  // 9. LIVE SCOREBOARD & FLOATING DELTAS
  // ===========================================================================
  renderScoreboard() {
    this.liveScoreboardList.innerHTML = "";

    this.teams.forEach((team, index) => {
      const chip = document.createElement("div");
      chip.className = `sb-team-chip ${index === this.currentTeamIndex ? "active-turn" : ""}`;
      chip.id = `sb-team-chip-${index}`;

      chip.innerHTML = `
        <span class="sb-team-avatar">${team.avatar}</span>
        <span class="sb-team-name">${team.name}</span>
        <span class="sb-team-score" id="sb-team-score-${index}">${team.score}</span>
      `;
      this.liveScoreboardList.appendChild(chip);
    });
  }

  showFloatingDelta(teamIndex, deltaValue) {
    const chip = document.getElementById(`sb-team-chip-${teamIndex}`);
    if (!chip) return;

    const popup = document.createElement("div");
    popup.className = `score-delta-popup ${deltaValue >= 0 ? "positive" : "negative"}`;
    popup.textContent = deltaValue >= 0 ? `+${deltaValue}` : `${deltaValue}`;
    chip.appendChild(popup);

    setTimeout(() => popup.remove(), 1800);
  }

  // ===========================================================================
  // 10. FINAL GAME OVER SCREEN
  // ===========================================================================
  showFinalScreen() {
    this.turnState = "gameover";
    this.stopTimer();

    // Sort teams by total score descending
    const rankedTeams = [...this.teams].sort((a, b) => b.score - a.score);
    const winner = rankedTeams[0];

    // Winner Banner
    this.winnerHeadline.textContent = `🏆 ${winner.name.toUpperCase()} ARE THE CHAMPIONS!`;

    // Render Podium
    this.podiumRankings.innerHTML = "";
    const rankBadges = ["🥇", "🥈", "🥉", "4️⃣", "5️⃣", "6️⃣"];

    rankedTeams.forEach((team, idx) => {
      const card = document.createElement("div");
      card.className = `podium-rank-card ${idx === 0 ? "rank-1" : idx === 1 ? "rank-2" : idx === 2 ? "rank-3" : ""}`;
      card.innerHTML = `
        <div class="rank-badge">${rankBadges[idx] || `${idx + 1}th`}</div>
        <div class="rank-team-info">
          <div class="rank-team-name">${team.avatar} ${team.name}</div>
          <div class="rank-team-sub">Correct: ${team.correctCount} • Keeps: ${team.keepCount} • Passes: ${team.passCount}</div>
        </div>
        <div class="rank-team-score">${team.score} pts</div>
      `;
      this.podiumRankings.appendChild(card);
    });

    // Calculate MVP Highlights
    const mostAccurate = [...this.teams].sort((a, b) => {
      const accA = (a.correctCount + a.wrongCount) > 0 ? (a.correctCount / (a.correctCount + a.wrongCount)) : 0;
      const accB = (b.correctCount + b.wrongCount) > 0 ? (b.correctCount / (b.correctCount + b.wrongCount)) : 0;
      return accB - accA;
    })[0];

    const highestAccuracyPct = (mostAccurate.correctCount + mostAccurate.wrongCount) > 0
      ? Math.round((mostAccurate.correctCount / (mostAccurate.correctCount + mostAccurate.wrongCount)) * 100)
      : 100;

    const biggestGambler = [...this.teams].sort((a, b) => b.highestGain - a.highestGain)[0];
    const bestDodger = [...this.teams].sort((a, b) => b.bestPassDodge - a.bestPassDodge)[0];

    this.statMvpAccuracy.textContent = `${mostAccurate.avatar} ${mostAccurate.name} (${highestAccuracyPct}%)`;
    this.statMvpGambler.textContent = `${biggestGambler.avatar} ${biggestGambler.name} (+${biggestGambler.highestGain} pts)`;
    this.statMvpDodger.textContent = `${bestDodger.avatar} ${bestDodger.name} (-${bestDodger.bestPassDodge} pts dodged)`;

    this.showScreen("gameover");

    // Victory audio & confetti
    soundEngine.playVictory();
    this.confettiInstance.fireCelebration(4.0);
  }

  // ===========================================================================
  // 11. KEYBOARD SHORTCUTS
  // ===========================================================================
  handleKeyboardShortcut(e) {
    const key = e.key.toUpperCase();

    // Do not trigger if typing in an input field
    if (document.activeElement && document.activeElement.tagName === "INPUT") return;

    if (this.turnState === "question") {
      if (key === "C" || key === "1") {
        e.preventDefault();
        this.handleTeacherCorrect();
      } else if (key === "X" || key === "2") {
        e.preventDefault();
        this.handleTeacherIncorrect();
      }
    } else if (this.turnState === "correct_feedback") {
      if (key === " " || key === "ENTER") {
        e.preventDefault();
        this.enterMysteryCardPhase();
      }
    } else if (this.turnState === "incorrect_feedback") {
      if (key === " " || key === "ENTER") {
        e.preventDefault();
        this.advanceToNextTurn();
      }
    } else if (this.turnState === "mystery_choice") {
      if (key === "K") {
        e.preventDefault();
        this.handleDecisionKeep();
      } else if (key === "P") {
        e.preventDefault();
        this.handleDecisionPass();
      }
    } else if (this.turnState === "pass_target_selection") {
      if (key === "ESCAPE" || key === "BACKSPACE") {
        e.preventDefault();
        this.cancelPassTargetSelection();
      } else {
        const num = parseInt(key, 10);
        if (!isNaN(num)) {
          const eligible = this.teams
            .map((t, idx) => ({ ...t, originalIndex: idx }))
            .filter(t => t.originalIndex !== this.currentTeamIndex);
          if (num >= 1 && num <= eligible.length) {
            e.preventDefault();
            this.selectPassTarget(eligible[num - 1].originalIndex);
          }
        }
      }
    } else if (this.turnState === "reveal") {
      if (key === " " || key === "ENTER") {
        e.preventDefault();
        this.advanceToNextTurn();
      }
    }
  }
}

// =============================================================================
// 12. CONFETTI PARTICLE SYSTEM (Canvas Based)
// =============================================================================
class ConfettiManager {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.animationId = null;

    this.resize();
    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  fireCelebration(durationSeconds = 3) {
    if (!this.canvas || !this.ctx) return;
    this.resize();

    const colors = ["#f59e0b", "#10b981", "#06b6d4", "#ec4899", "#a855f7", "#ffffff", "#facc15"];
    const count = 140;

    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: -10 - Math.random() * 200,
        w: 8 + Math.random() * 10,
        h: 6 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: -3 + Math.random() * 6,
        vy: 3 + Math.random() * 6,
        rotation: Math.random() * 360,
        vRot: -6 + Math.random() * 12,
        opacity: 1
      });
    }

    if (!this.animationId) {
      this.animate();
    }

    setTimeout(() => {
      // Fade out
      this.particles.forEach(p => p.fading = true);
    }, durationSeconds * 1000);
  }

  animate() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;

      if (p.fading) {
        p.opacity -= 0.02;
      }

      if (p.opacity <= 0 || p.y > this.canvas.height + 50) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = p.opacity;
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      this.animationId = requestAnimationFrame(() => this.animate());
    } else {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.animationId = null;
    }
  }
}

// Instantiate game upon DOM load
let gameInstance = null;
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    gameInstance = new KeepOrPassGame();
  });
}

// Export for automated testing in Node.js
if (typeof module !== "undefined" && module.exports) {
  module.exports = { KeepOrPassGame, STANDARD_CARD_VALUES, SPECIAL_CARDS, TEAM_PRESETS };
}

