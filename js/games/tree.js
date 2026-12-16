/* ==========================================================
   GAME 13: TREE DECORATOR (ORNAMENTS & FAIRY LIGHTS)
   ========================================================== */
const TREE_STYLES = [
  {
    name: 'Classic Pine 🌲',
    subtitle: 'Press letters or numbers to hang ornaments on the tree!',
    foliageSvg: `
      <rect x="168" y="324" width="44" height="50" rx="6" fill="#78350f" stroke="#451a03" stroke-width="2.5"/>
      <ellipse cx="190" cy="374" rx="115" ry="14" fill="rgba(255,255,255,0.18)"/>
      <polygon points="190,192 52,334 328,334" fill="#14532d" stroke="#052e16" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="190,126 78,262 302,262" fill="#15803d" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="190,64 114,184 266,184" fill="#16a34a" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/>
    `,
    topperPos: { x: 190, y: 50 }
  },
  {
    name: 'Snowy Alpine Fir ❄️',
    subtitle: 'Decorate this snowy mountain pine!',
    foliageSvg: `
      <rect x="168" y="324" width="44" height="50" rx="6" fill="#78350f" stroke="#451a03" stroke-width="2.5"/>
      <ellipse cx="190" cy="374" rx="125" ry="15" fill="#e0f2fe" opacity="0.9"/>
      <polygon points="190,192 52,334 328,334" fill="#0f766e" stroke="#134e4a" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M52 334 Q90 318 125 334 Q160 320 190 334 Q220 320 255 334 Q290 318 328 334 L314 320 L66 320 Z" fill="#f8fafc"/>
      <polygon points="190,126 78,262 302,262" fill="#0d9488" stroke="#115e59" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M78 262 Q114 248 152 262 Q190 248 228 262 Q266 248 302 262 L290 248 L90 248 Z" fill="#f8fafc"/>
      <polygon points="190,64 114,184 266,184" fill="#14b8a6" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="190,64 166,102 190,94 214,102" fill="#ffffff"/>
    `,
    topperPos: { x: 190, y: 50 }
  },
  {
    name: 'Whoville Swoopy Tree 💚',
    subtitle: 'A whimsical curved holiday tree!',
    foliageSvg: `
      <rect x="170" y="324" width="40" height="50" rx="6" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>
      <ellipse cx="190" cy="374" rx="115" ry="14" fill="rgba(255,255,255,0.18)"/>
      <path d="M190 192 C140 240 85 280 54 334 Q190 348 326 334 C295 280 240 240 190 192 Z" fill="#15803d" stroke="#14532d" stroke-width="2.5"/>
      <path d="M190 124 C150 170 105 210 78 264 Q190 278 302 264 C275 210 230 170 190 124 Z" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>
      <path d="M236 52 C192 50 144 106 112 186 Q190 198 268 186 C236 132 204 92 236 52 Z" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>
    `,
    topperPos: { x: 234, y: 52 }
  },
  {
    name: 'Magic Frost Pine ✨',
    subtitle: 'Hang sparkling ornaments on the winter pine!',
    foliageSvg: `
      <rect x="168" y="324" width="44" height="50" rx="6" fill="#78350f" stroke="#451a03" stroke-width="2.5"/>
      <ellipse cx="190" cy="374" rx="120" ry="14" fill="rgba(186,230,253,0.35)"/>
      <polygon points="190,192 52,334 328,334" fill="#1e3a8a" stroke="#172554" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="190,126 78,262 302,262" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="190,64 114,184 266,184" fill="#2563eb" stroke="#1d4ed8" stroke-width="2.5" stroke-linejoin="round"/>
    `,
    topperPos: { x: 190, y: 50 }
  }
];

const ORNAMENT_SLOTS = [
  { x: 162, y: 146, kind: 'bauble-red' },
  { x: 218, y: 152, kind: 'bell-gold' },
  { x: 134, y: 216, kind: 'candy-cane' },
  { x: 192, y: 210, kind: 'bauble-blue' },
  { x: 248, y: 222, kind: 'bauble-purple' },
  { x: 118, y: 292, kind: 'cookie' },
  { x: 252, y: 292, kind: 'bauble-pink' }
];

const FAIRY_LIGHT_POINTS = [
  { x: 146, y: 168 }, { x: 175, y: 176 }, { x: 205, y: 174 }, { x: 234, y: 166 },
  { x: 106, y: 240 }, { x: 144, y: 250 }, { x: 188, y: 254 }, { x: 232, y: 248 }, { x: 270, y: 238 },
  { x: 82, y: 312 }, { x: 132, y: 322 }, { x: 186, y: 325 }, { x: 240, y: 322 }, { x: 292, y: 312 }
];

const LIGHT_PALETTES = {
  gold: ['#fef08a', '#facc15', '#fde68a', '#fbbf24'],
  rainbow: ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#c084fc', '#fb7185'],
  frost: ['#ffffff', '#bae6fd', '#38bdf8', '#818cf8'],
  candy: ['#ef4444', '#ffffff', '#22c55e', '#f87171']
};

const treeGame = {
  stageEl: document.getElementById('tree-stage'),
  titleEl: document.getElementById('tree-title'),
  subtitleEl: document.getElementById('tree-subtitle'),
  foliageGroupEl: document.getElementById('tree-foliage-group'),
  lightsGroupEl: document.getElementById('tree-lights-group'),
  ornamentsGroupEl: document.getElementById('tree-ornaments-group'),
  keypadEl: document.getElementById('tree-keypad'),
  actionsBarEl: document.getElementById('tree-actions-bar'),
  btnUpper: document.getElementById('tree-toggle-upper'),
  btnLower: document.getElementById('tree-toggle-lower'),
  btnNumbers: document.getElementById('tree-toggle-numbers'),
  btnNew: document.getElementById('tree-new-btn'),
  btnNext: document.getElementById('tree-next-btn'),

  includeUpper: true,
  includeLower: true,
  includeNumbers: true,

  currentStyleIndex: 0,
  currentStyle: null,
  ornaments: [],
  topper: null,
  lightTheme: 'gold',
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
      if (state.currentGame === 'tree') {
        this.loadTree(false);
      }
    };

    this.btnUpper.addEventListener('click', () => toggleType('upper'));
    this.btnLower.addEventListener('click', () => toggleType('lower'));
    this.btnNumbers.addEventListener('click', () => toggleType('numbers'));

    this.btnNew.addEventListener('click', () => this.loadTree(true));
    this.btnNext.addEventListener('click', () => this.loadTree(true));

    const themeBtns = this.stageEl.querySelectorAll('.tree-theme-btn');
    themeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        themeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.lightTheme = btn.dataset.theme;
        this.renderLights();
        if (this.isComplete) {
          sound.playOrnamentHang();
        }
      });
    });
  },

  start() {
    this.loadTree(false);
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

  loadTree(advanceStyle = false) {
    if (advanceStyle) {
      this.currentStyleIndex = (this.currentStyleIndex + 1) % TREE_STYLES.length;
    }
    this.isComplete = false;
    this.stageEl.classList.remove('lit-up');
    this.actionsBarEl.classList.remove('show');

    this.currentStyle = TREE_STYLES[this.currentStyleIndex];
    this.titleEl.textContent = `Decorate: ${this.currentStyle.name}`;
    this.subtitleEl.textContent = this.currentStyle.subtitle;

    const keys = this.pickUniqueKeys(ORNAMENT_SLOTS.length + 1);
    this.ornaments = ORNAMENT_SLOTS.map((slot, idx) => ({
      ...slot,
      char: keys[idx],
      hung: false
    }));

    this.topper = {
      x: this.currentStyle.topperPos.x,
      y: this.currentStyle.topperPos.y,
      char: keys[ORNAMENT_SLOTS.length],
      hung: false
    };

    this.foliageGroupEl.innerHTML = this.currentStyle.foliageSvg;
    this.renderLights();
    this.renderOrnaments();
  },

  renderLights() {
    const palette = LIGHT_PALETTES[this.lightTheme] || LIGHT_PALETTES.gold;
    const wireSvg = `
      <path d="M132 162 Q190 184 248 162" stroke="rgba(255,255,255,0.28)" stroke-width="2" fill="none"/>
      <path d="M98 236 Q190 264 282 234" stroke="rgba(255,255,255,0.28)" stroke-width="2" fill="none"/>
      <path d="M74 308 Q190 336 306 306" stroke="rgba(255,255,255,0.28)" stroke-width="2" fill="none"/>
    `;
    const bulbsSvg = FAIRY_LIGHT_POINTS.map((pt, i) => {
      const col = palette[i % palette.length];
      return `<circle class="tree-light-bulb" cx="${pt.x}" cy="${pt.y}" r="5.5" fill="${col}" style="color:${col}"/>`;
    }).join('');
    this.lightsGroupEl.innerHTML = wireSvg + bulbsSvg;
  },

  getOrnamentSvg(kind) {
    switch (kind) {
      case 'bauble-red':
        return `
          <rect x="-4" y="-21" width="8" height="5" rx="1.5" fill="#facc15"/>
          <circle r="16" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <path d="M-14 -4 Q0 4 14 -4 M-14 5 Q0 13 14 5" stroke="#fde047" stroke-width="3" fill="none"/>
          <circle cx="-5" cy="-6" r="3.5" fill="rgba(255,255,255,0.5)"/>`;
      case 'bell-gold':
        return `
          <path d="M0 -17 C-10 -17 -13 -4 -16 10 H16 C13 -4 10 -17 0 -17 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>
          <circle cx="0" cy="12" r="4.5" fill="#ca8a04"/>
          <path d="M-7 -15 Q0 -21 7 -15" stroke="#ef4444" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      case 'candy-cane':
        return `
          <path d="M6 15 V-6 A8 8 0 0 0 -10 -6" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/>
          <path d="M6 15 V-6 A8 8 0 0 0 -10 -6" stroke="#ef4444" stroke-width="7" stroke-dasharray="6 6" fill="none" stroke-linecap="round"/>`;
      case 'bauble-blue':
        return `
          <rect x="-4" y="-21" width="8" height="5" rx="1.5" fill="#e2e8f0"/>
          <circle r="16" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
          <path d="M0 -10 V10 M-10 0 H10 M-7 -7 L7 7 M-7 7 L7 -7" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>`;
      case 'bauble-purple':
        return `
          <rect x="-4" y="-21" width="8" height="5" rx="1.5" fill="#fde047"/>
          <circle r="16" fill="#a855f7" stroke="#6b21a8" stroke-width="2"/>
          <circle cx="-5" cy="-4" r="2.8" fill="#fef08a"/><circle cx="6" cy="4" r="3" fill="#fef08a"/><circle cx="4" cy="-6" r="2.2" fill="#fff"/>`;
      case 'cookie':
        return `
          <polygon points="0,-16 5,-5 17,-4 8,4 11,16 0,9 -11,16 -8,4 -17,-4 -5,-5" fill="#d97706" stroke="#fffbeb" stroke-width="2.5" stroke-linejoin="round"/>
          <circle cx="0" cy="0" r="3.5" fill="#ef4444"/>`;
      default:
        return `
          <rect x="-4" y="-21" width="8" height="5" rx="1.5" fill="#facc15"/>
          <circle r="16" fill="#ec4899" stroke="#9d174d" stroke-width="2"/>
          <circle cx="-5" cy="-5" r="4" fill="rgba(255,255,255,0.55)"/>
          <path d="M-12 6 Q0 12 12 6" stroke="#fbcfe8" stroke-width="3" fill="none"/>`;
    }
  },

  allOrnamentsHung() {
    return this.ornaments.every(o => o.hung);
  },

  renderOrnaments(newlyHung = null) {
    this.ornamentsGroupEl.innerHTML = '';

    // Render 7 branch ornaments / hooks
    this.ornaments.forEach(item => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('transform', `translate(${item.x}, ${item.y})`);

      if (item.hung) {
        const inner = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        if (item === newlyHung) {
          inner.setAttribute('class', 'tree-ornament-placed');
        }
        inner.innerHTML = this.getOrnamentSvg(item.kind);
        g.appendChild(inner);
      } else {
        g.setAttribute('class', 'tree-hook');
        g.innerHTML = `
          <circle r="19" class="tree-hook-ring"/>
          <circle r="15" class="tree-badge-circle"/>
          <text class="tree-badge-text" text-anchor="middle" dominant-baseline="central">${item.char}</text>
        `;
        g.addEventListener('click', () => this.hangPiece(item.char));
      }
      this.ornamentsGroupEl.appendChild(g);
    });

    // Render Topper slot (interactive once all 7 ornaments are hung, or placed when complete)
    const tg = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    tg.setAttribute('transform', `translate(${this.topper.x}, ${this.topper.y})`);

    if (this.topper.hung) {
      const starG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      starG.setAttribute('class', this.topper === newlyHung ? 'tree-ornament-placed tree-star-glow' : 'tree-star-glow');
      starG.innerHTML = `
        <polygon points="0,-28 8,-10 28,-8 13,5 17,24 0,14 -17,24 -13,5 -28,-8 -8,-10"
          fill="#facc15" stroke="#fef08a" stroke-width="2.5" stroke-linejoin="round"/>
      `;
      tg.appendChild(starG);
    } else if (this.allOrnamentsHung()) {
      tg.setAttribute('class', 'tree-hook tree-hook-topper');
      tg.innerHTML = `
        <circle r="24" class="tree-hook-ring"/>
        <circle r="17" class="tree-badge-circle"/>
        <text class="tree-badge-text" text-anchor="middle" dominant-baseline="central">${this.topper.char}</text>
      `;
      tg.addEventListener('click', () => this.hangPiece(this.topper.char));
    } else {
      // Subtle star outline preview at the top
      tg.innerHTML = `
        <polygon points="0,-20 6,-7 20,-5 9,4 12,18 0,10 -12,18 -9,4 -20,-5 -6,-7"
          fill="rgba(254,240,138,0.12)" stroke="rgba(254,240,138,0.45)" stroke-width="2" stroke-dasharray="4 3"/>
      `;
    }
    this.ornamentsGroupEl.appendChild(tg);

    this.renderKeypad();
  },

  renderKeypad() {
    this.keypadEl.innerHTML = '';

    if (this.allOrnamentsHung() && !this.topper.hung) {
      const btn = document.createElement('button');
      btn.className = 'tree-key-btn topper-key';
      btn.textContent = `⭐ ${this.topper.char}`;
      btn.title = `Place Star Topper (${this.topper.char})`;
      btn.addEventListener('click', () => this.hangPiece(this.topper.char));
      this.keypadEl.appendChild(btn);
      return;
    }

    this.ornaments.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'tree-key-btn' + (item.hung ? ' hung-done' : '');
      btn.textContent = item.char;
      if (!item.hung) {
        btn.addEventListener('click', () => this.hangPiece(item.char));
      }
      this.keypadEl.appendChild(btn);
    });
  },

  hangPiece(key) {
    if (!key || this.isComplete) return;
    const keyLower = key.toLowerCase();

    if (this.allOrnamentsHung() && !this.topper.hung) {
      if (this.topper.char.toLowerCase() === keyLower) {
        this.topper.hung = true;
        this.isComplete = true;
        this.renderOrnaments(this.topper);
        this.stageEl.classList.add('lit-up');
        this.titleEl.textContent = `${this.currentStyle.name} is Lit Up! ✨`;
        this.subtitleEl.textContent = 'Pick your favorite fairy light colors below!';
        this.actionsBarEl.classList.add('show');

        sound.playTreeLights();
        sound.speak('Merry Christmas! Your tree is glowing!');
        showBanner('🎄 Tree Lit Up! ⭐+5');
        updateStars(5);
      } else {
        sound.playBoop();
      }
      return;
    }

    const match = this.ornaments.find(o => !o.hung && o.char.toLowerCase() === keyLower);
    if (match) {
      match.hung = true;
      sound.playOrnamentHang();
      const speechText = isNaN(match.char) ? match.char.toUpperCase() : match.char;
      sound.speak(speechText);
      updateStars(1);

      if (this.allOrnamentsHung()) {
        this.subtitleEl.textContent = `Now press [ ${this.topper.char} ] to place the glowing Star Topper! ⭐`;
      }
      this.renderOrnaments(match);
    } else {
      sound.playBoop();
    }
  },

  handleKeyPress(key) {
    if (!key || key.length !== 1 || this.isComplete) return;
    this.hangPiece(key);
  }
};
treeGame.init();
