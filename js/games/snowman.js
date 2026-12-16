/* ==========================================================
   GAME 15: BUILD A SNOWMAN
   ========================================================== */
const SNOWMAN_PALETTES = {
  red: { scarf: '#ef4444', scarfDark: '#b91c1c', stripe: '#fde047', hatBand: '#ef4444', mitten: '#dc2626' },
  blue: { scarf: '#2563eb', scarfDark: '#1d4ed8', stripe: '#bae6fd', hatBand: '#38bdf8', mitten: '#2563eb' },
  purple: { scarf: '#9333ea', scarfDark: '#6b21a8', stripe: '#f5d0fe', hatBand: '#c084fc', mitten: '#9333ea' },
  green: { scarf: '#16a34a', scarfDark: '#15803d', stripe: '#fef08a', hatBand: '#22c55e', mitten: '#16a34a' }
};

const SNOWMAN_PARTS = [
  { id: 'base', label: 'Bottom Snowball', phase: 0, bx: 190, by: 276 },
  { id: 'middle', label: 'Middle Snowball', phase: 1, bx: 190, by: 196 },
  { id: 'head', label: 'Snowman Head', phase: 2, bx: 190, by: 126 },
  { id: 'face', label: 'Eyes & Carrot Nose', phase: 3, bx: 190, by: 124 },
  { id: 'scarf', label: 'Scarf & Buttons', phase: 3, bx: 190, by: 184 },
  { id: 'arms', label: 'Stick Arms & Mittens', phase: 3, bx: 108, by: 174 },
  { id: 'hat', label: 'Festive Top Hat', phase: 3, bx: 190, by: 72 }
];

const snowmanGame = {
  stageEl: document.getElementById('snowman-stage'),
  titleEl: document.getElementById('snowman-title'),
  subtitleEl: document.getElementById('snowman-subtitle'),
  partsGroupEl: document.getElementById('snowman-parts-group'),
  keypadEl: document.getElementById('snowman-keypad'),
  actionsBarEl: document.getElementById('snowman-actions-bar'),
  btnUpper: document.getElementById('snowman-toggle-upper'),
  btnLower: document.getElementById('snowman-toggle-lower'),
  btnNumbers: document.getElementById('snowman-toggle-numbers'),
  btnNew: document.getElementById('snowman-new-btn'),
  btnNext: document.getElementById('snowman-next-btn'),

  includeUpper: true,
  includeLower: true,
  includeNumbers: true,

  parts: [],
  outfitTheme: 'red',
  isComplete: false,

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
      if (state.currentGame === 'snowman') {
        this.newSnowman();
      }
    };

    this.btnUpper.addEventListener('click', () => toggleType('upper'));
    this.btnLower.addEventListener('click', () => toggleType('lower'));
    this.btnNumbers.addEventListener('click', () => toggleType('numbers'));

    this.btnNew.addEventListener('click', () => this.newSnowman());
    this.btnNext.addEventListener('click', () => this.newSnowman());

    const colorBtns = this.stageEl.querySelectorAll('.snowman-color-btn');
    colorBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        colorBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.outfitTheme = btn.dataset.color;
        this.render();
        if (this.isComplete) sound.playSnowPop();
      });
    });
  },

  start() {
    this.newSnowman();
  },

  stop() {},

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

  newSnowman() {
    this.isComplete = false;
    this.stageEl.classList.remove('dancing');
    this.actionsBarEl.classList.remove('show');
    this.titleEl.textContent = 'Build a Snowman! ⛄';
    this.subtitleEl.textContent = 'Press the letter or number to stack the first snowball!';

    const keys = this.pickUniqueKeys(SNOWMAN_PARTS.length);
    this.parts = SNOWMAN_PARTS.map((p, idx) => ({
      ...p,
      char: keys[idx],
      built: false
    }));

    this.render();
  },

  getCurrentPhase() {
    if (!this.parts[0].built) return 0;
    if (!this.parts[1].built) return 1;
    if (!this.parts[2].built) return 2;
    return 3;
  },

  getActiveParts() {
    const phase = this.getCurrentPhase();
    return this.parts.filter(p => !p.built && p.phase === phase);
  },

  getPartSvg(id) {
    const c = SNOWMAN_PALETTES[this.outfitTheme] || SNOWMAN_PALETTES.red;
    switch (id) {
      case 'base':
        return `<circle cx="190" cy="276" r="64" fill="#ffffff" stroke="#bae6fd" stroke-width="3.5"/>`;
      case 'middle':
        return `<circle cx="190" cy="196" r="48" fill="#ffffff" stroke="#bae6fd" stroke-width="3.5"/>`;
      case 'head':
        return `<circle cx="190" cy="126" r="36" fill="#ffffff" stroke="#bae6fd" stroke-width="3.5"/>`;
      case 'face':
        return `
          <circle cx="177" cy="118" r="4.8" fill="#1e293b"/><circle cx="178.5" cy="116.5" r="1.5" fill="#fff"/>
          <circle cx="203" cy="118" r="4.8" fill="#1e293b"/><circle cx="204.5" cy="116.5" r="1.5" fill="#fff"/>
          <circle cx="168" cy="130" r="5.5" fill="#fda4af" opacity="0.65"/>
          <circle cx="212" cy="130" r="5.5" fill="#fda4af" opacity="0.65"/>
          <polygon points="190,124 228,131 190,136" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
          <path d="M176 140 Q190 151 204 140" stroke="#1e293b" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        `;
      case 'scarf':
        return `
          <rect x="154" y="152" width="72" height="15" rx="7.5" fill="${c.scarf}"/>
          <rect x="200" y="158" width="17" height="48" rx="6" fill="${c.scarfDark}"/>
          <rect x="200" y="172" width="17" height="6" fill="${c.stripe}"/>
          <rect x="200" y="186" width="17" height="6" fill="${c.stripe}"/>
          <circle cx="190" cy="184" r="5.5" fill="#1e293b"/>
          <circle cx="190" cy="204" r="5.5" fill="#1e293b"/>
          <circle cx="190" cy="224" r="5.5" fill="#1e293b"/>
        `;
      case 'arms':
        return `
          <path d="M144 190 L92 162 M108 171 L100 150" stroke="#78350f" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="88" cy="160" r="11" fill="${c.mitten}"/>
          <path d="M236 190 L288 162 M272 171 L280 150" stroke="#78350f" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="292" cy="160" r="11" fill="${c.mitten}"/>
        `;
      case 'hat':
        return `
          <rect x="148" y="88" width="84" height="11" rx="5.5" fill="#1e293b"/>
          <rect x="163" y="44" width="54" height="48" rx="7" fill="#334155"/>
          <rect x="163" y="79" width="54" height="10" fill="${c.hatBand}"/>
          <circle cx="209" cy="81" r="4.5" fill="#fde047"/>
        `;
      default:
        return '';
    }
  },

  getSlotOutlineSvg(part) {
    if (part.id === 'base') {
      return `<circle cx="190" cy="276" r="64" class="snowman-slot-outline"/>`;
    }
    if (part.id === 'middle') {
      return `<circle cx="190" cy="196" r="48" class="snowman-slot-outline"/>`;
    }
    if (part.id === 'head') {
      return `<circle cx="190" cy="126" r="36" class="snowman-slot-outline"/>`;
    }
    return `<circle cx="${part.bx}" cy="${part.by}" r="22" class="snowman-slot-outline"/>`;
  },

  render(newlyBuilt = null) {
    this.partsGroupEl.innerHTML = '';

    // 1. Render built parts in proper layering order
    this.parts.forEach(part => {
      if (!part.built) return;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      if (part === newlyBuilt) {
        g.setAttribute('class', 'snowman-part-placed');
      }
      g.innerHTML = this.getPartSvg(part.id);
      this.partsGroupEl.appendChild(g);
    });

    // 2. Render active dotted slots + letter badges
    const active = this.getActiveParts();
    active.forEach(part => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'snowman-slot');
      g.innerHTML = `
        ${this.getSlotOutlineSvg(part)}
        <g transform="translate(${part.bx}, ${part.by})">
          <circle r="17" class="snowman-badge-circle"/>
          <text class="snowman-badge-text" text-anchor="middle" dominant-baseline="central">${part.char}</text>
        </g>
      `;
      g.addEventListener('click', () => this.buildPiece(part.char));
      this.partsGroupEl.appendChild(g);
    });

    this.renderKeypad();
  },

  renderKeypad() {
    this.keypadEl.innerHTML = '';
    const active = this.getActiveParts();

    active.forEach(part => {
      const btn = document.createElement('button');
      btn.className = 'snowman-key-btn';
      btn.textContent = part.char;
      btn.title = `Add ${part.label} (${part.char})`;
      btn.addEventListener('click', () => this.buildPiece(part.char));
      this.keypadEl.appendChild(btn);
    });
  },

  buildPiece(key) {
    if (!key || this.isComplete) return;
    const keyLower = key.toLowerCase();
    const active = this.getActiveParts();
    const match = active.find(p => p.char.toLowerCase() === keyLower);

    if (match) {
      match.built = true;
      sound.playSnowPop();
      const speechText = isNaN(match.char) ? match.char.toUpperCase() : match.char;
      sound.speak(speechText);
      updateStars(1);

      const phase = this.getCurrentPhase();
      if (this.parts.every(p => p.built)) {
        this.onComplete(match);
      } else if (phase < 3) {
        this.subtitleEl.textContent = `Great! Next up: ${this.parts[phase].label}!`;
        this.render(match);
      } else {
        this.subtitleEl.textContent = 'Dress your snowman in any order! 🧣🎩🥕';
        this.render(match);
      }
    } else {
      sound.playBoop();
    }
  },

  onComplete(lastPart = null) {
    this.isComplete = true;
    this.render(lastPart);
    this.stageEl.classList.add('dancing');
    this.titleEl.textContent = 'Frosty Came to Life! ⛄✨';
    this.subtitleEl.textContent = 'Pick a scarf & hat color or build another snowman!';
    this.actionsBarEl.classList.add('show');

    sound.playJingleFanfare();
    sound.speak('Hooray! Your snowman came to life!');
    showBanner('⛄ Snowman Built! ⭐+5');
    updateStars(5);
  },

  handleKeyPress(key) {
    if (!key || key.length !== 1 || this.isComplete) return;
    this.buildPiece(key);
  }
};
snowmanGame.init();
