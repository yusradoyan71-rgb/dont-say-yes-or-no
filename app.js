/**
 * DON'T SAY YES OR NO! - Main Game Application Logic
 * Optimized for middle school English classrooms (7th & 8th Grade, A2-B1)
 */

class DontSayGame {
  constructor() {
    // Game State
    this.state = "setup"; // 'setup' | 'playing' | 'caught' | 'survived'
    this.playerName = "Player 1";
    this.playerNumber = 1;
    this.duration = 30; // seconds
    this.timeRemaining = 30;
    this.timerInterval = null;
    this.timerStartTime = 0;
    this.selectedCategory = "ALL";

    // Scoring & Questions
    this.score = 0;
    this.questionsSurvived = 0;
    this.questionCount = 0;
    this.currentQuestion = null;
    this.usedQuestionIds = new Set();
    this.deck = [];

    // Voice recognition (Optional)
    this.speechRecEnabled = false;
    this.speechRecognizer = null;
    this.isListening = false;

    // Leaderboard
    this.leaderboard = this.loadLeaderboard();

    // DOM Elements Cache
    this.initDOMElements();

    // Setup Event Listeners
    this.bindEvents();

    // Initialize UI
    this.populateSurvivalTips();
    this.updateLeaderboardUI();
    this.updateDeckCountBadge();
    this.initConfetti();
  }

  // =========================================================================
  // DOM INITIALIZATION
  // =========================================================================
  initDOMElements() {
    // Screens
    this.screenMain = document.getElementById("screen-main");
    this.screenGame = document.getElementById("screen-game");

    // Header actions
    this.btnBrandHome = document.getElementById("btn-brand-home");
    this.btnSoundToggle = document.getElementById("btn-sound-toggle");
    this.btnThemeToggle = document.getElementById("btn-theme-toggle");
    this.btnFullscreenToggle = document.getElementById("btn-fullscreen-toggle");
    this.btnOpenTips = document.getElementById("btn-open-tips");
    this.btnOpenLeaderboard = document.getElementById("btn-open-leaderboard");

    // Setup Screen Elements
    this.inputPlayerName = document.getElementById("input-player-name");
    this.btnNextPlayerName = document.getElementById("btn-next-player-name");
    this.durationButtons = document.querySelectorAll(".duration-btn");
    this.selectCategory = document.getElementById("select-category");
    this.deckCountBadge = document.getElementById("deck-count-badge");
    this.toggleSpeechRec = document.getElementById("toggle-speech-rec");
    this.btnStartGame = document.getElementById("btn-start-game");

    // Game Screen Elements
    this.gamePlayerName = document.getElementById("game-player-name");
    this.timerBox = document.getElementById("timer-box");
    this.gameTimerDisplay = document.getElementById("game-timer-display");
    this.timerProgressRing = document.getElementById("timer-progress-ring");
    this.gameScoreDisplay = document.getElementById("game-score-display");
    this.gameSurvivedDisplay = document.getElementById("game-survived-display");
    this.speechBanner = document.getElementById("speech-banner");
    this.speechStatusText = document.getElementById("speech-status-text");

    // Question Card Elements
    this.questionCard = document.getElementById("question-card");
    this.cardCategory = document.getElementById("card-category");
    this.cardQuestionNum = document.getElementById("card-question-num");
    this.cardQuestionText = document.getElementById("card-question-text");
    this.reactionBubble = document.getElementById("reaction-bubble");
    this.reactionText = document.getElementById("reaction-text");
    this.cardHintText = document.getElementById("card-hint-text");

    // Forbidden Words Pills
    this.forbiddenPills = {
      YES: document.getElementById("fb-yes"),
      NO: document.getElementById("fb-no"),
      YEAH: document.getElementById("fb-yeah"),
      NOPE: document.getElementById("fb-nope"),
      YEP: document.getElementById("fb-yep"),
      NAH: document.getElementById("fb-nah")
    };

    // Game Control Buttons
    this.btnNextQuestion = document.getElementById("btn-next-question");
    this.btnCatchYes = document.getElementById("btn-catch-yes");
    this.btnCatchNo = document.getElementById("btn-catch-no");
    this.btnGameNewPlayer = document.getElementById("btn-game-new-player");
    this.btnGameTips = document.getElementById("btn-game-tips");
    this.btnGameHome = document.getElementById("btn-game-home");

    // Modals
    this.modalCaught = document.getElementById("modal-caught");
    this.caughtWordText = document.getElementById("caught-word-text");
    this.caughtFunnyReaction = document.getElementById("caught-funny-reaction");
    this.caughtScore = document.getElementById("caught-score");
    this.caughtSurvivedCount = document.getElementById("caught-survived-count");
    this.caughtTimeLasted = document.getElementById("caught-time-lasted");
    this.btnCaughtAgain = document.getElementById("btn-caught-again");
    this.btnCaughtNextPlayer = document.getElementById("btn-caught-next-player");
    this.btnCaughtHome = document.getElementById("btn-caught-home");

    this.modalVictory = document.getElementById("modal-victory");
    this.victoryRankTitle = document.getElementById("victory-rank-title");
    this.victoryScore = document.getElementById("victory-score");
    this.victorySurvivedCount = document.getElementById("victory-survived-count");
    this.victoryDuration = document.getElementById("victory-duration");
    this.btnVictoryAgain = document.getElementById("btn-victory-again");
    this.btnVictoryNextPlayer = document.getElementById("btn-victory-next-player");
    this.btnVictoryHome = document.getElementById("btn-victory-home");

    this.modalTips = document.getElementById("modal-tips");
    this.btnCloseTips = document.getElementById("btn-close-tips");
    this.btnGotItTips = document.getElementById("btn-got-it-tips");
    this.tipsPositiveList = document.getElementById("tips-positive-list");
    this.tipsNegativeList = document.getElementById("tips-negative-list");
    this.tipsNeutralList = document.getElementById("tips-neutral-list");

    this.modalLeaderboard = document.getElementById("modal-leaderboard");
    this.btnCloseLeaderboard = document.getElementById("btn-close-leaderboard");
    this.btnCloseLeaderboardBottom = document.getElementById("btn-close-leaderboard-bottom");
    this.leaderboardTbody = document.getElementById("leaderboard-tbody");
    this.leaderboardEmpty = document.getElementById("leaderboard-empty");
    this.btnClearLeaderboard = document.getElementById("btn-clear-leaderboard");

    // Canvas
    this.confettiCanvas = document.getElementById("confetti-canvas");
  }

  // =========================================================================
  // EVENT BINDINGS
  // =========================================================================
  bindEvents() {
    // Header actions
    this.btnBrandHome.addEventListener("click", () => this.goToSetup());
    this.btnSoundToggle.addEventListener("click", () => this.toggleSound());
    this.btnThemeToggle.addEventListener("click", () => this.toggleTheme());
    this.btnFullscreenToggle.addEventListener("click", () => this.toggleFullscreen());
    this.btnOpenTips.addEventListener("click", () => this.openModal(this.modalTips));
    this.btnOpenLeaderboard.addEventListener("click", () => this.openModal(this.modalLeaderboard));

    // Setup controls
    this.durationButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        soundFX.playPop();
        this.durationButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.duration = parseInt(btn.dataset.time, 10);
      });
    });

    this.btnNextPlayerName.addEventListener("click", () => {
      soundFX.playPop();
      this.playerNumber++;
      this.inputPlayerName.value = `Player ${this.playerNumber}`;
    });

    this.selectCategory.addEventListener("change", (e) => {
      this.selectedCategory = e.target.value;
      this.updateDeckCountBadge();
    });

    this.toggleSpeechRec.addEventListener("change", (e) => {
      this.speechRecEnabled = e.target.checked;
      if (this.speechRecEnabled) {
        this.initSpeechRecognition();
      } else {
        this.stopSpeechRecognition();
      }
    });

    this.btnStartGame.addEventListener("click", () => this.startGame());

    // In-game controls
    this.btnNextQuestion.addEventListener("click", () => this.handleNextQuestion());
    this.btnCatchYes.addEventListener("click", () => this.handleCaught("YES"));
    this.btnCatchNo.addEventListener("click", () => this.handleCaught("NO"));
    this.btnGameNewPlayer.addEventListener("click", () => this.handleNextPlayer());
    this.btnGameTips.addEventListener("click", () => this.openModal(this.modalTips));
    this.btnGameHome.addEventListener("click", () => this.goToSetup());

    // Modal Caught buttons
    this.btnCaughtAgain.addEventListener("click", () => {
      this.closeModals();
      this.startGame();
    });
    this.btnCaughtNextPlayer.addEventListener("click", () => {
      this.closeModals();
      this.handleNextPlayer();
    });
    this.btnCaughtHome.addEventListener("click", () => {
      this.closeModals();
      this.goToSetup();
    });

    // Modal Victory buttons
    this.btnVictoryAgain.addEventListener("click", () => {
      this.closeModals();
      this.startGame();
    });
    this.btnVictoryNextPlayer.addEventListener("click", () => {
      this.closeModals();
      this.handleNextPlayer();
    });
    this.btnVictoryHome.addEventListener("click", () => {
      this.closeModals();
      this.goToSetup();
    });

    // Modal Tips buttons
    this.btnCloseTips.addEventListener("click", () => this.closeModals());
    this.btnGotItTips.addEventListener("click", () => this.closeModals());

    // Modal Leaderboard buttons
    this.btnCloseLeaderboard.addEventListener("click", () => this.closeModals());
    this.btnCloseLeaderboardBottom.addEventListener("click", () => this.closeModals());
    this.btnClearLeaderboard.addEventListener("click", () => this.clearLeaderboard());

    // Global Keyboard Shortcuts
    window.addEventListener("keydown", (e) => this.handleKeyboardShortcuts(e));
  }

  // =========================================================================
  // GAMEPLAY LIFECYCLE
  // =========================================================================
  startGame() {
    soundFX.playStart();
    this.closeModals();

    // Read and sanitize player name
    const rawName = this.inputPlayerName.value.trim();
    this.playerName = rawName || `Player ${this.playerNumber}`;

    // Reset scores & stats
    this.score = 0;
    this.questionsSurvived = 0;
    this.questionCount = 0;
    this.timeRemaining = this.duration;
    this.usedQuestionIds.clear();

    // Prepare Question Deck
    this.prepareDeck();

    // Update Game UI
    this.gamePlayerName.textContent = this.playerName.toUpperCase();
    this.gameScoreDisplay.textContent = "0";
    this.gameSurvivedDisplay.textContent = "0";
    this.gameTimerDisplay.textContent = this.duration;

    // Reset Timer Styling
    this.timerBox.classList.remove("timer-warning", "timer-danger");
    this.updateTimerProgress(1);

    // Switch Screens
    this.screenMain.classList.remove("active");
    this.screenGame.classList.add("active");
    this.state = "playing";

    // Load First Question
    this.loadNextQuestion(false);

    // Start Timer
    this.startTimer();

    // Start Speech Recognition if active
    if (this.speechRecEnabled) {
      this.startSpeechRecognition();
    }
  }

  prepareDeck() {
    if (this.selectedCategory === "ALL") {
      this.deck = [...QUESTION_BANK];
    } else {
      this.deck = QUESTION_BANK.filter(q => q.category === this.selectedCategory);
      if (this.deck.length === 0) {
        this.deck = [...QUESTION_BANK];
      }
    }
  }

  startTimer() {
    this.clearInterval();
    this.timerStartTime = Date.now();
    const totalMs = this.duration * 1000;
    let lastSecond = this.duration;

    this.timerInterval = setInterval(() => {
      const elapsedMs = Date.now() - this.timerStartTime;
      const remainingMs = Math.max(0, totalMs - elapsedMs);
      const remainingSec = Math.ceil(remainingMs / 1000);

      this.timeRemaining = remainingSec;
      this.gameTimerDisplay.textContent = remainingSec;

      // Update Circle Progress
      const progressFraction = remainingMs / totalMs;
      this.updateTimerProgress(progressFraction);

      // Warning styling & audio ticking
      if (remainingSec <= 10) {
        this.timerBox.classList.add("timer-danger");
        this.timerBox.classList.remove("timer-warning");
      } else if (remainingSec <= 15) {
        this.timerBox.classList.add("timer-warning");
        this.timerBox.classList.remove("timer-danger");
      } else {
        this.timerBox.classList.remove("timer-warning", "timer-danger");
      }

      // Second tick audio trigger
      if (remainingSec !== lastSecond && remainingSec > 0) {
        lastSecond = remainingSec;
        soundFX.playTick(remainingSec <= 10);
      }

      // Timer Complete -> Victory!
      if (remainingMs <= 0) {
        this.clearInterval();
        this.handleVictory();
      }
    }, 100);
  }

  updateTimerProgress(fraction) {
    // Circumference = 2 * PI * 44 = ~276.46
    const circumference = 276.46;
    const offset = circumference * (1 - fraction);
    this.timerProgressRing.style.strokeDashoffset = offset;
  }

  clearInterval() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  // =========================================================================
  // QUESTION MANAGEMENT & SURVIVAL
  // =========================================================================
  loadNextQuestion(isSurvival = true) {
    if (this.state !== "playing") return;

    // Filter questions not yet used
    let available = this.deck.filter(q => !this.usedQuestionIds.has(q.id));

    // If all used up, reset used set
    if (available.length === 0) {
      this.usedQuestionIds.clear();
      available = [...this.deck];
    }

    // Pick random question
    const randomIndex = Math.floor(Math.random() * available.length);
    const question = available[randomIndex];

    this.currentQuestion = question;
    this.usedQuestionIds.add(question.id);
    this.questionCount++;

    // Trigger card flip animation
    this.questionCard.classList.remove("card-flip");
    void this.questionCard.offsetWidth; // force reflow
    this.questionCard.classList.add("card-flip");

    // Populate question card UI
    this.cardCategory.textContent = question.category;
    this.cardQuestionNum.textContent = `Question #${this.questionCount}`;
    this.cardQuestionText.textContent = question.text;
    this.cardHintText.textContent = question.tip ? `"${question.tip}"` : '"Definitely!" or "Never!"';

    // Show dynamic reaction toast
    if (isSurvival) {
      const randomReaction = SURVIVAL_REACTIONS[Math.floor(Math.random() * SURVIVAL_REACTIONS.length)];
      this.reactionText.textContent = randomReaction;
    } else {
      this.reactionText.textContent = "Answer without YES or NO!";
    }
  }

  handleNextQuestion() {
    if (this.state !== "playing") return;

    // Play pleasant point chime
    soundFX.playNext();

    // Increment score & survived questions
    this.score += 1;
    this.questionsSurvived += 1;

    // Update UI counters
    this.gameScoreDisplay.textContent = this.score;
    this.gameSurvivedDisplay.textContent = this.questionsSurvived;

    // Score pop animation
    this.gameScoreDisplay.animate([
      { transform: "scale(1)" },
      { transform: "scale(1.4)", color: "#10b981" },
      { transform: "scale(1)" }
    ], { duration: 300 });

    // Load next question with survival reaction
    this.loadNextQuestion(true);
  }

  // =========================================================================
  // CAUGHT TRIGGER
  // =========================================================================
  handleCaught(caughtType = "FORBIDDEN WORD") {
    if (this.state !== "playing") return;

    this.state = "caught";
    this.clearInterval();
    this.stopSpeechRecognition();

    // Play comical buzzer & cartoon fail wobble
    soundFX.playCaught();

    // Flash forbidden pills
    this.flashForbiddenWords(caughtType);

    // Calculate time lasted
    const timeLasted = this.duration - this.timeRemaining;

    // Populate Caught Modal
    let badgeText = "FORBIDDEN WORD DETECTED";
    if (caughtType === "YES") {
      badgeText = "CAUGHT ON: YES / YEAH / YEP";
    } else if (caughtType === "NO") {
      badgeText = "CAUGHT ON: NO / NOPE / NAH";
    } else if (typeof caughtType === "string") {
      badgeText = `CAUGHT ON: ${caughtType.toUpperCase()}`;
    }

    this.caughtWordText.textContent = badgeText;
    this.caughtFunnyReaction.textContent = CAUGHT_REACTIONS[Math.floor(Math.random() * CAUGHT_REACTIONS.length)];
    this.caughtScore.textContent = this.score;
    this.caughtSurvivedCount.textContent = this.questionsSurvived;
    this.caughtTimeLasted.textContent = `${timeLasted}s`;

    // Save to Leaderboard
    this.recordScore({
      player: this.playerName,
      duration: `${this.duration}s`,
      survived: this.questionsSurvived,
      score: this.score,
      result: "CAUGHT 🚨",
      timestamp: Date.now()
    });

    // Display modal with slight delay for dramatic effect
    setTimeout(() => {
      this.openModal(this.modalCaught);
    }, 400);
  }

  flashForbiddenWords(type) {
    const pillsToFlash = [];
    if (type === "YES") {
      pillsToFlash.push(this.forbiddenPills.YES, this.forbiddenPills.YEAH, this.forbiddenPills.YEP);
    } else if (type === "NO") {
      pillsToFlash.push(this.forbiddenPills.NO, this.forbiddenPills.NOPE, this.forbiddenPills.NAH);
    } else if (this.forbiddenPills[type]) {
      pillsToFlash.push(this.forbiddenPills[type]);
    } else {
      pillsToFlash.push(...Object.values(this.forbiddenPills));
    }

    pillsToFlash.forEach(pill => {
      if (pill) {
        pill.classList.add("caught-flash");
        setTimeout(() => pill.classList.remove("caught-flash"), 1200);
      }
    });
  }

  // =========================================================================
  // VICTORY / SURVIVAL TRIGGER
  // =========================================================================
  handleVictory() {
    this.state = "survived";
    this.clearInterval();
    this.stopSpeechRecognition();

    // Play grand victory fanfare
    soundFX.playVictory();

    // Launch Confetti
    this.triggerConfetti();

    // Determine Victory Rank Title
    let rank = VICTORY_TITLES[VICTORY_TITLES.length - 1];
    for (const r of VICTORY_TITLES) {
      if (this.score >= r.minScore) {
        rank = r;
        break;
      }
    }

    this.victoryRankTitle.textContent = rank.title;
    this.victoryScore.textContent = this.score;
    this.victorySurvivedCount.textContent = this.questionsSurvived;
    this.victoryDuration.textContent = `${this.duration}s (Full Time)`;

    // Save to Leaderboard
    this.recordScore({
      player: this.playerName,
      duration: `${this.duration}s`,
      survived: this.questionsSurvived,
      score: this.score,
      result: "SURVIVED 🎉",
      timestamp: Date.now()
    });

    // Display Victory Modal
    this.openModal(this.modalVictory);
  }

  // =========================================================================
  // NEW PLAYER & HOME NAVIGATION
  // =========================================================================
  handleNextPlayer() {
    this.playerNumber++;
    this.inputPlayerName.value = `Player ${this.playerNumber}`;
    this.startGame();
  }

  goToSetup() {
    this.clearInterval();
    this.stopSpeechRecognition();
    this.closeModals();
    this.state = "setup";
    this.screenGame.classList.remove("active");
    this.screenMain.classList.add("active");
  }

  // =========================================================================
  // MODALS & OVERLAYS
  // =========================================================================
  openModal(modalElement) {
    if (!modalElement) return;
    modalElement.classList.add("active");
  }

  closeModals() {
    document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("active"));
  }

  populateSurvivalTips() {
    // Positive
    this.tipsPositiveList.innerHTML = SURVIVAL_CHEAT_SHEET.positive.map(item => `
      <li>
        <span class="tip-phrase">${item.phrase}</span>
        <span class="tip-meaning">${item.meaning}</span>
        <span class="tip-ex">${item.example}</span>
      </li>
    `).join("");

    // Negative
    this.tipsNegativeList.innerHTML = SURVIVAL_CHEAT_SHEET.negative.map(item => `
      <li>
        <span class="tip-phrase">${item.phrase}</span>
        <span class="tip-meaning">${item.meaning}</span>
        <span class="tip-ex">${item.example}</span>
      </li>
    `).join("");

    // Neutral
    this.tipsNeutralList.innerHTML = SURVIVAL_CHEAT_SHEET.neutral.map(item => `
      <li>
        <span class="tip-phrase">${item.phrase}</span>
        <span class="tip-meaning">${item.meaning}</span>
        <span class="tip-ex">${item.example}</span>
      </li>
    `).join("");
  }

  // =========================================================================
  // LEADERBOARD MANAGEMENT
  // =========================================================================
  loadLeaderboard() {
    try {
      const saved = localStorage.getItem("dont_say_leaderboard");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  saveLeaderboard() {
    try {
      localStorage.setItem("dont_say_leaderboard", JSON.stringify(this.leaderboard));
    } catch (e) {
      console.warn("Storage save error", e);
    }
  }

  recordScore(entry) {
    this.leaderboard.unshift(entry);
    if (this.leaderboard.length > 50) {
      this.leaderboard.pop();
    }
    this.saveLeaderboard();
    this.updateLeaderboardUI();
  }

  updateLeaderboardUI() {
    if (this.leaderboard.length === 0) {
      this.leaderboardTbody.innerHTML = "";
      this.leaderboardEmpty.style.display = "block";
      return;
    }

    this.leaderboardEmpty.style.display = "none";
    this.leaderboardTbody.innerHTML = this.leaderboard.map((item, index) => {
      const rankBadge = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`;
      const isSurvived = item.result.includes("SURVIVED");
      const badgeClass = isSurvived ? "badge-survived" : "badge-caught";

      return `
        <tr>
          <td><strong>${rankBadge}</strong></td>
          <td>${this.escapeHTML(item.player)}</td>
          <td>${item.duration}</td>
          <td>${item.survived} Qs</td>
          <td><strong>${item.score} pts</strong></td>
          <td><span class="${badgeClass}">${item.result}</span></td>
        </tr>
      `;
    }).join("");
  }

  clearLeaderboard() {
    soundFX.playPop();
    this.leaderboard = [];
    this.saveLeaderboard();
    this.updateLeaderboardUI();
  }

  escapeHTML(str) {
    const p = document.createElement("p");
    p.textContent = str;
    return p.innerHTML;
  }

  updateDeckCountBadge() {
    let count = QUESTION_BANK.length;
    if (this.selectedCategory !== "ALL") {
      count = QUESTION_BANK.filter(q => q.category === this.selectedCategory).length;
    }
    this.deckCountBadge.textContent = `${count} Questions`;
  }

  // =========================================================================
  // HEADER CONTROLS (Theme, Sound, Fullscreen)
  // =========================================================================
  toggleSound() {
    const enabled = soundFX.toggle();
    this.btnSoundToggle.textContent = enabled ? "🔊" : "🔇";
  }

  toggleTheme() {
    soundFX.playPop();
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "projector" ? "dark" : "projector";
    document.documentElement.setAttribute("data-theme", nextTheme);
    this.btnThemeToggle.textContent = nextTheme === "projector" ? "🌙" : "📽️";
    localStorage.setItem("dont_say_theme", nextTheme);
  }

  toggleFullscreen() {
    soundFX.playPop();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.warn(`Error enabling fullscreen: ${err.message}`);
      });
      this.btnFullscreenToggle.textContent = "✕";
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        this.btnFullscreenToggle.textContent = "⛶";
      }
    }
  }

  // =========================================================================
  // KEYBOARD SHORTCUTS
  // =========================================================================
  handleKeyboardShortcuts(e) {
    // Ignore keystrokes when typing inside text inputs
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;

    const key = e.key.toLowerCase();

    if (this.state === "playing") {
      if (e.code === "Space" || e.key === "ArrowRight") {
        e.preventDefault();
        this.handleNextQuestion();
      } else if (key === "y") {
        e.preventDefault();
        this.handleCaught("YES");
      } else if (key === "n") {
        e.preventDefault();
        this.handleCaught("NO");
      } else if (key === "p") {
        e.preventDefault();
        this.handleNextPlayer();
      } else if (key === "h") {
        e.preventDefault();
        this.goToSetup();
      }
    } else if (this.state === "caught" || this.state === "survived") {
      if (key === "r" || e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        this.closeModals();
        this.startGame();
      } else if (key === "p") {
        e.preventDefault();
        this.closeModals();
        this.handleNextPlayer();
      } else if (key === "h") {
        e.preventDefault();
        this.closeModals();
        this.goToSetup();
      }
    } else if (this.state === "setup") {
      if (e.key === "Enter") {
        e.preventDefault();
        this.startGame();
      }
    }

    // Global Shortcuts
    if (key === "m") {
      this.toggleSound();
    } else if (key === "f") {
      this.toggleFullscreen();
    } else if (e.key === "Escape") {
      this.closeModals();
    }
  }

  // =========================================================================
  // OPTIONAL SPEECH RECOGNITION (Web Speech API)
  // =========================================================================
  initSpeechRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      alert("Speech recognition is not supported in this browser. You can still use the manual buttons!");
      this.toggleSpeechRec.checked = false;
      this.speechRecEnabled = false;
      return;
    }

    if (!this.speechRecognizer) {
      this.speechRecognizer = new SpeechRec();
      this.speechRecognizer.continuous = true;
      this.speechRecognizer.interimResults = true;
      this.speechRecognizer.lang = "en-US";

      this.speechRecognizer.onresult = (event) => {
        if (this.state !== "playing") return;

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcript = event.results[i][0].transcript.toLowerCase().trim();
          const words = transcript.split(/\s+/);

          const forbiddenList = ["yes", "no", "yeah", "nope", "yep", "nah"];
          for (const w of words) {
            const cleanWord = w.replace(/[^a-z]/g, "");
            if (forbiddenList.includes(cleanWord)) {
              this.handleCaught(cleanWord.toUpperCase());
              return;
            }
          }
        }
      };

      this.speechRecognizer.onerror = (event) => {
        console.warn("Speech recognition error:", event.error);
      };

      this.speechRecognizer.onend = () => {
        if (this.state === "playing" && this.speechRecEnabled) {
          try {
            this.speechRecognizer.start();
          } catch (e) { }
        }
      };
    }
  }

  startSpeechRecognition() {
    if (!this.speechRecognizer) this.initSpeechRecognition();
    if (this.speechRecognizer && !this.isListening) {
      try {
        this.speechRecognizer.start();
        this.isListening = true;
        this.speechBanner.classList.remove("hidden");
      } catch (e) {
        console.warn("Could not start speech recognition:", e);
      }
    }
  }

  stopSpeechRecognition() {
    if (this.speechRecognizer && this.isListening) {
      try {
        this.speechRecognizer.stop();
        this.isListening = false;
        this.speechBanner.classList.add("hidden");
      } catch (e) { }
    }
  }

  // =========================================================================
  // CONFETTI CELEBRATION ENGINE
  // =========================================================================
  initConfetti() {
    this.confettiCtx = this.confettiCanvas.getContext("2d");
    this.confettiParticles = [];
    this.confettiActive = false;

    const resizeCanvas = () => {
      this.confettiCanvas.width = window.innerWidth;
      this.confettiCanvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
  }

  triggerConfetti() {
    this.confettiParticles = [];
    const colors = ["#fbbf24", "#f43f5e", "#10b981", "#38bdf8", "#a855f7", "#ec4899", "#f59e0b"];

    for (let i = 0; i < 180; i++) {
      this.confettiParticles.push({
        x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 200,
        y: window.innerHeight * 0.4,
        vx: (Math.random() - 0.5) * 18,
        vy: (Math.random() - 0.8) * 16 - 4,
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        gravity: 0.35,
        opacity: 1
      });
    }

    this.confettiActive = true;
    this.animateConfetti();
  }

  animateConfetti() {
    if (!this.confettiActive) return;

    this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);
    let aliveCount = 0;

    for (const p of this.confettiParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.vRot;
      p.vx *= 0.98;

      if (p.y > this.confettiCanvas.height * 0.6) {
        p.opacity -= 0.012;
      }

      if (p.opacity > 0 && p.y < this.confettiCanvas.height) {
        aliveCount++;
        this.confettiCtx.save();
        this.confettiCtx.translate(p.x, p.y);
        this.confettiCtx.rotate((p.rotation * Math.PI) / 180);
        this.confettiCtx.fillStyle = p.color;
        this.confettiCtx.globalAlpha = Math.max(0, p.opacity);
        this.confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        this.confettiCtx.restore();
      }
    }

    if (aliveCount > 0) {
      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(() => this.animateConfetti());
      }
    } else {
      this.confettiActive = false;
      this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);
    }
  }
}

// Instantiate Game on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  window.game = new DontSayGame();

  // Restore saved theme
  const savedTheme = localStorage.getItem("dont_say_theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
    const themeBtn = document.getElementById("btn-theme-toggle");
    if (themeBtn) {
      themeBtn.textContent = savedTheme === "projector" ? "🌙" : "📽️";
    }
  }
});

// Export for testing
if (typeof module !== "undefined" && module.exports) {
  module.exports = { DontSayGame };
}
