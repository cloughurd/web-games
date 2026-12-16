/* ==========================================================
   GAME 14: SANTA'S CHIMNEY DROP
   ========================================================== */
const CHIMNEY_STREETS = [
  'Candy Cane Lane 🍬',
  'Snowflake Avenue ❄️',
  'Gingerbread Street 🍪',
  'Jingle Bell Row 🔔',
  'Starlight Heights ⭐'
];

const chimneyGame = {
  sceneEl: document.getElementById('chimney-scene'),
  housesEl: document.getElementById('chimney-houses'),
  sleighEl: document.getElementById('santa-sleigh'),
  sleighInnerEl: document.getElementById('santa-sleigh-inner'),
  streetTitleEl: document.getElementById('chimney-street-title'),
  scoreEl: document.getElementById('chimney-score'),
  btnUpper: document.getElementById('chimney-toggle-upper'),
  btnLower: document.getElementById('chimney-toggle-lower'),
  btnNumbers: document.getElementById('chimney-toggle-numbers'),
  btnNext: document.getElementById('chimney-next-btn'),

  includeUpper: true,
  includeLower: true,
  includeNumbers: false,

  streetIndex: 0,
  houses: [],
  queue: [],
  isFlying: false,
  deliveredCount: 0,
  totalDelivered: 0,
  sleighX: 50,
  roundToken: 0,
  timers: [],

  init() {
    const toggleType = (type) => {
      const activeCount = (this.includeUpper ? 1 : 0) + (this.includeLower ? 1 : 0) + (this.includeNumbers ? 1 : 0);
      if (type === 'upper') {
        if (this.includeUpper && activeCount <= 1) return;
        this.includeUpper = !this.includeUpper;
        this.btnUpper.classList.toggle('active', this.includeUpper);
      } else if (type === 'lower') {
        if (this.includeLower && activeCount <= 1) return;
        this.includeLower = !this.includeLower;
        this.btnLower.classList.toggle('active', this.includeLower);
      } else if (type === 'numbers') {
        if (this.includeNumbers && activeCount <= 1) return;
        this.includeNumbers = !this.includeNumbers;
        this.btnNumbers.classList.toggle('active', this.includeNumbers);
      }
      if (state.currentGame === 'chimney') {
        this.loadStreet();
      }
    };

    this.btnUpper.addEventListener('click', () => toggleType('upper'));
    this.btnLower.addEventListener('click', () => toggleType('lower'));
    this.btnNumbers.addEventListener('click', () => toggleType('numbers'));

    this.btnNext.addEventListener('click', () => {
      this.streetIndex = (this.streetIndex + 1) % CHIMNEY_STREETS.length;
      this.loadStreet();
    });
  },

  start() {
    this.loadStreet();
  },

  stop() {
    this.roundToken++;
    this.clearTimers();
    this.queue = [];
    this.isFlying = false;
  },

  schedule(fn, delay) {
    const token = this.roundToken;
    const id = setTimeout(() => {
      if (token !== this.roundToken) return;
      fn();
    }, delay);
    this.timers.push(id);
    return id;
  },

  clearTimers() {
    this.timers.forEach(id => clearTimeout(id));
    this.timers = [];
  },

  pickUniqueKeys(count) {
    const pool = [];
    if (this.includeUpper) pool.push(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    if (this.includeLower) pool.push(...'abcdefghijklmnopqrstuvwxyz');
    if (this.includeNumbers) pool.push(...'0123456789');
    if (pool.length === 0) pool.push(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ');

    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    const chosen = [];
    const usedLower = new Set();
    for (const ch of pool) {
      const lower = ch.toLowerCase();
      if (!usedLower.has(lower)) {
        usedLower.add(lower);
        chosen.push(ch);
        if (chosen.length >= count) break;
      }
    }
    return chosen;
  },

  loadStreet() {
    this.roundToken++;
    this.clearTimers();
    this.queue = [];
    this.isFlying = false;
    this.deliveredCount = 0;

    // Clean stray falling gifts or sparks
    this.sceneEl.querySelectorAll('.chimney-falling-gift, .chimney-spark').forEach(el => el.remove());

    const streetName = CHIMNEY_STREETS[this.streetIndex % CHIMNEY_STREETS.length];
    this.streetTitleEl.textContent = streetName;
    this.housesEl.innerHTML = '';

    this.sleighX = 50;
    this.sleighEl.style.left = '50%';
    this.sleighInnerEl.classList.remove('facing-left');

    const keys = this.pickUniqueKeys(5);
    const colorOrder = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5);

    this.houses = keys.map((char, idx) => {
      const houseEl = document.createElement('div');
      houseEl.className = `chimney-house house-color-${colorOrder[idx]}`;
      houseEl.innerHTML = `
        <div class="chimney-stack">
          <span class="chimney-badge">${char}</span>
        </div>
        <div class="house-roof"></div>
        <div class="house-body">
          <div class="house-windows">
            <div class="house-window"></div>
            <div class="house-window"></div>
          </div>
          <div class="house-door"></div>
        </div>
      `;

      const centerXPct = 11 + idx * 19.5;
      const houseObj = {
        idx,
        char,
        xPct: centerXPct,
        el: houseEl,
        badgeEl: houseEl.querySelector('.chimney-badge'),
        queued: false,
        delivered: false
      };

      houseEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.queueHouse(houseObj);
      });

      this.housesEl.appendChild(houseEl);
      return houseObj;
    });

    this.updateScoreUI();
  },

  updateScoreUI() {
    this.scoreEl.textContent = `${this.deliveredCount} / ${this.houses.length} delivered`;
  },

  queueHouse(houseObj) {
    if (houseObj.queued || houseObj.delivered) return;
    houseObj.queued = true;
    houseObj.el.classList.add('targeted');
    this.queue.push(houseObj);

    if (!this.isFlying) {
      this.processNext();
    }
  },

  processNext() {
    if (this.queue.length === 0) {
      this.isFlying = false;
      return;
    }

    this.isFlying = true;
    const target = this.queue.shift();

    // Fly sleigh above target chimney
    const movingLeft = target.xPct < this.sleighX;
    this.sleighInnerEl.classList.toggle('facing-left', movingLeft);
    this.sleighX = target.xPct;
    this.sleighEl.style.left = `${target.xPct}%`;
    sound.playSleighWhoosh();

    // Drop present once sleigh arrives
    this.schedule(() => {
      const gift = document.createElement('div');
      gift.className = 'chimney-falling-gift';
      gift.textContent = '🎁';
      gift.style.left = `${target.xPct + 2}%`;
      this.sceneEl.appendChild(gift);

      sound.playDrop();
      const speechText = isNaN(target.char) ? target.char.toUpperCase() : target.char;
      sound.speak(speechText);

      // Present lands in chimney
      this.schedule(() => {
        gift.remove();
        this.completeHouse(target);

        if (this.deliveredCount >= this.houses.length) {
          this.onStreetComplete();
        } else {
          this.processNext();
        }
      }, 420);
    }, 390);
  },

  completeHouse(houseObj) {
    if (houseObj.delivered) return;
    houseObj.delivered = true;
    this.deliveredCount++;
    this.totalDelivered++;

    houseObj.el.classList.remove('targeted');
    houseObj.el.classList.add('delivered');
    houseObj.badgeEl.textContent = '🎁';

    sound.playGem();
    updateStars(1);
    this.updateScoreUI();
    this.spawnSparks(houseObj.xPct + 2, 54);
  },

  spawnSparks(xPct, yPct) {
    const icons = ['✨', '⭐', '❄️', '❤️'];
    for (let i = 0; i < 6; i++) {
      const spark = document.createElement('div');
      spark.className = 'chimney-spark';
      spark.textContent = icons[Math.floor(Math.random() * icons.length)];
      spark.style.left = `${xPct}%`;
      spark.style.top = `${yPct}%`;

      const angle = -Math.PI * (0.15 + (0.7 * i) / 5);
      const dist = 34 + Math.random() * 24;
      spark.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      spark.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);

      this.sceneEl.appendChild(spark);
      this.schedule(() => spark.remove(), 620);
    }
  },

  onStreetComplete() {
    this.isFlying = false;
    sound.playJingleFanfare();
    sound.speak('Ho ho ho! Every house got a present!');
    showBanner('Street Delivered! 🎅 ⭐+5');
    updateStars(5);

    this.schedule(() => {
      if (state.currentGame === 'chimney') {
        this.streetIndex = (this.streetIndex + 1) % CHIMNEY_STREETS.length;
        this.loadStreet();
      }
    }, 3100);
  },

  handleKeyPress(key) {
    if (!key || key.length !== 1) return;
    const keyLower = key.toLowerCase();
    const match = this.houses.find(h => !h.queued && !h.delivered && h.char.toLowerCase() === keyLower);
    if (match) {
      this.queueHouse(match);
    } else {
      sound.playBoop();
    }
  }
};
chimneyGame.init();
