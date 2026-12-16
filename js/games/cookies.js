/* ==========================================================
   GAME 16: SANTA'S COOKIE COUNT (HOLIDAY ADDITION)
   ========================================================== */
const cookiesGame = {
  num1El: document.getElementById('cookies-num1'),
  num2El: document.getElementById('cookies-num2'),
  targetEl: document.getElementById('cookies-target'),
  plateA: document.getElementById('cookies-plate-a'),
  plateB: document.getElementById('cookies-plate-b'),
  santaIconEl: document.getElementById('cookies-santa-icon'),
  santaSpeechEl: document.getElementById('cookies-santa-speech'),
  plateCountEl: document.getElementById('cookies-plate-count'),
  keyBtns: document.querySelectorAll('.cookie-key-btn'),

  currentSum: 0,
  platesServed: 0,
  locked: false,
  nextTimer: null,
  resetWrongTimer: null,

  treats: [
    { emoji: '🍪', name: 'gingerbread cookies' },
    { emoji: '🍬', name: 'peppermint candies' },
    { emoji: '🧁', name: 'holiday cupcakes' },
    { emoji: '☕', name: 'hot cocoas' },
    { emoji: '⭐', name: 'cookie stars' },
    { emoji: '🎁', name: 'mini treats' }
  ],

  init() {
    this.keyBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.getAttribute('data-cookie-key'), 10);
        this.checkAnswer(val);
      });
    });
  },

  start() {
    this.platesServed = 0;
    this.updatePlatesUI();
    this.generateProblem();
  },

  stop() {
    clearTimeout(this.nextTimer);
    clearTimeout(this.resetWrongTimer);
    this.locked = false;
  },

  updatePlatesUI() {
    if (this.plateCountEl) {
      this.plateCountEl.textContent = `🍪 Plates: ${this.platesServed}`;
    }
  },

  generateProblem() {
    clearTimeout(this.nextTimer);
    clearTimeout(this.resetWrongTimer);
    this.locked = false;

    const sum = Math.floor(Math.random() * 8) + 2; // 2 to 9 (single keypress 0-9)
    const a = Math.floor(Math.random() * (sum - 1)) + 1;
    const b = sum - a;

    this.currentSum = sum;
    this.num1El.textContent = a;
    this.num2El.textContent = b;
    this.targetEl.textContent = '?';
    this.targetEl.classList.remove('correct', 'wrong');
    this.santaIconEl.classList.remove('happy');

    const treat = this.treats[Math.floor(Math.random() * this.treats.length)];
    this.santaSpeechEl.textContent = `How many ${treat.name} for Santa?`;

    this.plateA.innerHTML = '';
    for (let i = 0; i < a; i++) {
      const span = document.createElement('span');
      span.className = 'cookie-aid-item';
      span.textContent = treat.emoji;
      this.plateA.appendChild(span);
    }

    this.plateB.innerHTML = '';
    for (let i = 0; i < b; i++) {
      const span = document.createElement('span');
      span.className = 'cookie-aid-item';
      span.textContent = treat.emoji;
      this.plateB.appendChild(span);
    }

    sound.playNewProblem();
    sound.speak(`What is ${a} plus ${b}?`);
  },

  checkAnswer(val) {
    if (this.locked) return;

    if (val === this.currentSum) {
      this.locked = true;
      this.platesServed++;
      this.updatePlatesUI();

      this.targetEl.textContent = val;
      this.targetEl.classList.remove('wrong');
      this.targetEl.classList.add('correct');
      this.santaIconEl.classList.add('happy');
      this.santaSpeechEl.textContent = `Ho Ho Ho! ${val} yummy treats! 🎅`;

      sound.playSuccess();
      sound.speak(`Ho ho ho! ${val}! Yum!`);
      showBanner(`🎅 ${val} Treats for Santa! ⭐+2`);
      updateStars(2);

      this.nextTimer = setTimeout(() => {
        if (state.currentGame === 'cookies') {
          this.generateProblem();
        }
      }, 1450);
    } else {
      this.targetEl.classList.add('wrong');
      sound.playBoop();
      sound.speak('Try counting again!');
      clearTimeout(this.resetWrongTimer);
      this.resetWrongTimer = setTimeout(() => {
        this.targetEl.classList.remove('wrong');
      }, 500);
    }
  },

  handleKeyPress(key) {
    if (key >= '0' && key <= '9') {
      this.checkAnswer(parseInt(key, 10));
    }
  }
};
cookiesGame.init();
