/* ==========================================================
   GAME 12: SNEAKY GRINCH (CHRISTMAS ROOM TOY HEIST)
   ========================================================== */
const GRINCH_ROOMS = [
  {
    name: "Whoville Living Room 🎄",
    backdropSvg: `<svg viewBox="0 0 800 500" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grWall1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e3a5f"/>
          <stop offset="100%" stop-color="#2a4d7a"/>
        </linearGradient>
        <linearGradient id="grFloor1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#6b2e0a"/>
        </linearGradient>
        <radialGradient id="grFireGlow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#9a3412" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <!-- Wallpaper with subtle stripes -->
      <rect width="800" height="350" fill="url(#grWall1)"/>
      <g opacity="0.08" fill="#ffffff">
        <rect x="40" width="24" height="350"/><rect x="120" width="24" height="350"/>
        <rect x="200" width="24" height="350"/><rect x="280" width="24" height="350"/>
        <rect x="360" width="24" height="350"/><rect x="440" width="24" height="350"/>
        <rect x="520" width="24" height="350"/><rect x="600" width="24" height="350"/>
        <rect x="680" width="24" height="350"/><rect x="760" width="24" height="350"/>
      </g>
      <!-- Baseboard & Floor -->
      <rect y="340" width="800" height="14" fill="#fef3c7"/>
      <rect y="354" width="800" height="146" fill="url(#grFloor1)"/>
      <!-- Cozy Oval Rug -->
      <ellipse cx="420" cy="438" rx="260" ry="44" fill="#b91c1c"/>
      <ellipse cx="420" cy="438" rx="232" ry="33" fill="#dc2626" stroke="#fde047" stroke-width="3" stroke-dasharray="10 6"/>

      <!-- Snowy Window (Right) -->
      <rect x="595" y="65" width="150" height="165" rx="12" fill="#0f172a" stroke="#fef3c7" stroke-width="10"/>
      <circle cx="628" cy="100" r="3" fill="#fff"/><circle cx="715" cy="94" r="3.5" fill="#fff"/>
      <circle cx="655" cy="145" r="2.5" fill="#fff"/><circle cx="700" cy="168" r="3" fill="#fff"/>
      <circle cx="624" cy="192" r="2.8" fill="#fff"/><circle cx="722" cy="204" r="2.5" fill="#fff"/>
      <circle cx="712" cy="105" r="14" fill="#fef08a" opacity="0.9"/>
      <line x1="670" y1="65" x2="670" y2="230" stroke="#fef3c7" stroke-width="6"/>
      <line x1="595" y1="148" x2="745" y2="148" stroke="#fef3c7" stroke-width="6"/>
      <!-- Curtain valance -->
      <path d="M582 55 H758 V80 Q715 95 670 80 Q625 95 582 80 Z" fill="#dc2626"/>

      <!-- Stone Fireplace (Center) -->
      <rect x="310" y="170" width="210" height="184" rx="6" fill="#9a3412" stroke="#7c2d12" stroke-width="4"/>
      <rect x="296" y="156" width="238" height="22" rx="6" fill="#78350f"/>
      <!-- Firebox -->
      <path d="M352 354 V246 A63 44 0 0 1 478 246 V354 Z" fill="#1c1917"/>
      <ellipse cx="415" cy="316" rx="58" ry="42" fill="url(#grFireGlow)"/>
      <path d="M388 340 Q402 288 415 320 Q426 278 442 340 Z" fill="#f97316"/>
      <path d="M398 340 Q414 300 430 340 Z" fill="#fef08a"/>
      <rect x="378" y="336" width="74" height="12" rx="5" fill="#451a03"/>
      <!-- Wreath above fireplace -->
      <circle cx="415" cy="96" r="34" fill="none" stroke="#15803d" stroke-width="16"/>
      <circle cx="415" cy="64" r="5" fill="#ef4444"/><circle cx="445" cy="96" r="5" fill="#ef4444"/>
      <circle cx="385" cy="96" r="5" fill="#ef4444"/><circle cx="415" cy="126" r="7" fill="#dc2626"/>

      <!-- Big Christmas Tree (Left) -->
      <rect x="132" y="325" width="36" height="45" rx="4" fill="#78350f"/>
      <polygon points="150,180 34,344 266,344" fill="#14532d"/>
      <polygon points="150,115 56,264 244,264" fill="#15803d"/>
      <polygon points="150,52 84,185 216,185" fill="#16a34a"/>
      <!-- Tree Garland -->
      <path d="M96 155 Q150 182 204 152" stroke="#fde047" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M72 235 Q150 268 228 232" stroke="#fde047" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M52 315 Q150 348 248 312" stroke="#fde047" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    </svg>`,
    items: [
      { name: 'Tree Star', emoji: '⭐', x: 19, y: 14 },
      { name: 'Red Ornament', emoji: '🔴', x: 14, y: 39 },
      { name: 'Candy Cane', emoji: '🍬', x: 25, y: 54 },
      { name: 'Wrapped Gift', emoji: '🎁', x: 13, y: 78 },
      { name: 'Christmas Stocking', emoji: '🧦', x: 43, y: 42 },
      { name: 'Golden Bell', emoji: '🔔', x: 60, y: 31 },
      { name: 'Teddy Bear', emoji: '🧸', x: 75, y: 74 },
      { name: 'Toy Train', emoji: '🚂', x: 52, y: 84 }
    ]
  },
  {
    name: "Santa's Toy Parlor 🧸",
    backdropSvg: `<svg viewBox="0 0 800 500" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grWall2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7f1d1d"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>
        <linearGradient id="grFloor2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>
      </defs>
      <rect width="800" height="350" fill="url(#grWall2)"/>
      <!-- Festive Polka Wallpaper -->
      <g fill="#fde047" opacity="0.12">
        <circle cx="60" cy="60" r="8"/><circle cx="180" cy="60" r="8"/><circle cx="300" cy="60" r="8"/>
        <circle cx="420" cy="60" r="8"/><circle cx="540" cy="60" r="8"/><circle cx="660" cy="60" r="8"/>
        <circle cx="120" cy="140" r="8"/><circle cx="240" cy="140" r="8"/><circle cx="480" cy="140" r="8"/>
        <circle cx="720" cy="140" r="8"/>
      </g>
      <!-- Garland across top -->
      <path d="M0 32 Q130 85 266 32 Q400 85 534 32 Q670 85 800 32" stroke="#15803d" stroke-width="22" fill="none" stroke-linecap="round"/>
      <circle cx="130" cy="56" r="7" fill="#fde047"/><circle cx="400" cy="56" r="7" fill="#38bdf8"/><circle cx="670" cy="56" r="7" fill="#fde047"/>

      <!-- Floor & Starry Rug -->
      <rect y="340" width="800" height="14" fill="#fef3c7"/>
      <rect y="354" width="800" height="146" fill="url(#grFloor2)"/>
      <ellipse cx="400" cy="436" rx="285" ry="46" fill="#1d4ed8"/>
      <ellipse cx="400" cy="436" rx="255" ry="34" fill="#2563eb" stroke="#93c5fd" stroke-width="3"/>

      <!-- Wooden Toy Shelves (Left & Right) -->
      <rect x="48" y="130" width="215" height="16" rx="4" fill="#78350f"/>
      <rect x="48" y="236" width="215" height="16" rx="4" fill="#78350f"/>
      <rect x="540" y="130" width="215" height="16" rx="4" fill="#78350f"/>
      <rect x="540" y="236" width="215" height="16" rx="4" fill="#78350f"/>

      <!-- Center Arched Snowy Window -->
      <path d="M315 275 V145 A85 75 0 0 1 485 145 V275 Z" fill="#0f172a" stroke="#fef3c7" stroke-width="10"/>
      <circle cx="355" cy="145" r="3" fill="#fff"/><circle cx="442" cy="138" r="3.5" fill="#fff"/>
      <circle cx="385" cy="195" r="3" fill="#fff"/><circle cx="428" cy="222" r="2.8" fill="#fff"/>
      <line x1="400" y1="70" x2="400" y2="275" stroke="#fef3c7" stroke-width="6"/>
      <line x1="315" y1="185" x2="485" y2="185" stroke="#fef3c7" stroke-width="6"/>
      <!-- Little Table under window -->
      <rect x="312" y="294" width="176" height="16" rx="4" fill="#78350f"/>
      <rect x="330" y="310" width="14" height="48" fill="#451a03"/>
      <rect x="456" y="310" width="14" height="48" fill="#451a03"/>
    </svg>`,
    items: [
      { name: 'Toy Drum', emoji: '🥁', x: 15, y: 22 },
      { name: 'Toy Robot', emoji: '🤖', x: 26, y: 42 },
      { name: 'Cookies', emoji: '🍪', x: 47, y: 55 },
      { name: 'Snowman Toy', emoji: '⛄', x: 75, y: 22 },
      { name: 'Mini Tree', emoji: '🎄', x: 86, y: 42 },
      { name: 'Fire Truck', emoji: '🚒', x: 20, y: 78 },
      { name: 'Big Gift', emoji: '🎁', x: 56, y: 84 },
      { name: 'Ribbon Bow', emoji: '🎀', x: 80, y: 78 }
    ]
  },
  {
    name: "Christmas Eve Den ❄️",
    backdropSvg: `<svg viewBox="0 0 800 500" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grWall3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f766e"/>
          <stop offset="100%" stop-color="#115e59"/>
        </linearGradient>
        <linearGradient id="grFloor3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>
      </defs>
      <rect width="800" height="350" fill="url(#grWall3)"/>
      <!-- Cozy Cabin Beams -->
      <rect y="340" width="800" height="14" fill="#fde68a"/>
      <rect y="354" width="800" height="146" fill="url(#grFloor3)"/>
      <!-- Festive Green & Gold Rug -->
      <ellipse cx="385" cy="436" rx="270" ry="44" fill="#15803d"/>
      <ellipse cx="385" cy="436" rx="242" ry="32" fill="#16a34a" stroke="#fde047" stroke-width="3"/>

      <!-- Big Window (Left) -->
      <rect x="65" y="70" width="165" height="165" rx="12" fill="#1e1b4b" stroke="#fde68a" stroke-width="10"/>
      <circle cx="105" cy="105" r="3" fill="#fff"/><circle cx="192" cy="112" r="3.5" fill="#fef08a"/>
      <circle cx="132" cy="170" r="2.8" fill="#fff"/><circle cx="176" cy="195" r="3" fill="#fff"/>
      <line x1="147" y1="70" x2="147" y2="235" stroke="#fde68a" stroke-width="6"/>
      <line x1="65" y1="152" x2="230" y2="152" stroke="#fde68a" stroke-width="6"/>

      <!-- Cozy Couch (Center) -->
      <rect x="276" y="218" width="236" height="90" rx="22" fill="#b91c1c"/>
      <rect x="260" y="256" width="38" height="72" rx="14" fill="#991b1b"/>
      <rect x="490" y="256" width="38" height="72" rx="14" fill="#991b1b"/>
      <rect x="286" y="276" width="216" height="52" rx="14" fill="#dc2626"/>

      <!-- Right Christmas Tree -->
      <rect x="634" y="324" width="34" height="44" rx="4" fill="#78350f"/>
      <polygon points="651,176 544,342 758,342" fill="#14532d"/>
      <polygon points="651,112 566,260 736,260" fill="#15803d"/>
      <polygon points="651,50 590,182 712,182" fill="#22c55e"/>
      <path d="M598 152 Q651 180 704 150" stroke="#f87171" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M578 232 Q651 264 724 230" stroke="#fde047" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M558 312 Q651 344 744 310" stroke="#f87171" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    </svg>`,
    items: [
      { name: 'Tree Star', emoji: '⭐', x: 81, y: 14 },
      { name: 'Snowflake', emoji: '❄️', x: 18, y: 31 },
      { name: 'Holiday Candle', emoji: '🕯️', x: 38, y: 48 },
      { name: 'Teddy Bear', emoji: '🧸', x: 56, y: 52 },
      { name: 'Jingle Bell', emoji: '🔔', x: 85, y: 40 },
      { name: 'Toy Sled', emoji: '🛷', x: 18, y: 78 },
      { name: 'Present', emoji: '🎁', x: 74, y: 79 },
      { name: 'Stocking', emoji: '🧦', x: 46, y: 84 }
    ]
  }
];

const grinchGame = {
  stageEl: document.getElementById('grinch-stage'),
  roomEl: document.getElementById('grinch-room'),
  backdropEl: document.getElementById('grinch-backdrop'),
  itemsLayerEl: document.getElementById('grinch-items-layer'),
  fxLayerEl: document.getElementById('grinch-fx-layer'),
  actorEl: document.getElementById('grinch-actor'),
  spriteEl: document.getElementById('grinch-sprite'),
  sackGroupEl: document.getElementById('grinch-sack-group'),
  heartPopupEl: document.getElementById('grinch-heart-popup'),
  grinchSmilePath: document.getElementById('grinch-smile-path'),
  roomTitleEl: document.getElementById('grinch-room-title'),
  sackCountEl: document.getElementById('grinch-sack-count'),
  sackBadgeEl: document.getElementById('grinch-sack-badge'),
  btnUpper: document.getElementById('grinch-toggle-upper'),
  btnLower: document.getElementById('grinch-toggle-lower'),
  btnNumbers: document.getElementById('grinch-toggle-numbers'),
  btnNext: document.getElementById('grinch-next-btn'),

  includeUpper: true,
  includeLower: true,
  includeNumbers: false,

  currentRoomIndex: 0,
  items: [],
  queue: [],
  isMoving: false,
  stolenCount: 0,
  grinchX: 50,
  grinchY: 74,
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
      if (state.currentGame === 'grinch') {
        this.loadRoom();
      }
    };

    this.btnUpper.addEventListener('click', () => toggleType('upper'));
    this.btnLower.addEventListener('click', () => toggleType('lower'));
    this.btnNumbers.addEventListener('click', () => toggleType('numbers'));

    this.btnNext.addEventListener('click', () => {
      this.currentRoomIndex = (this.currentRoomIndex + 1) % GRINCH_ROOMS.length;
      this.loadRoom();
    });
  },

  start() {
    this.loadRoom();
  },

  stop() {
    this.roundToken++;
    this.clearTimers();
    this.queue = [];
    this.isMoving = false;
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
    const candidates = [];
    if (this.includeUpper) candidates.push(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    if (this.includeLower) candidates.push(...'abcdefghijklmnopqrstuvwxyz');
    if (this.includeNumbers) candidates.push(...'0123456789');
    if (candidates.length === 0) candidates.push(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ');

    // Shuffle candidates
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }

    // Ensure case-insensitive uniqueness so every physical key maps cleanly to 1 item
    const chosen = [];
    const usedLower = new Set();
    for (const ch of candidates) {
      const lower = ch.toLowerCase();
      if (!usedLower.has(lower)) {
        usedLower.add(lower);
        chosen.push(ch);
        if (chosen.length >= count) break;
      }
    }
    return chosen;
  },

  loadRoom() {
    this.roundToken++;
    this.clearTimers();
    this.queue = [];
    this.isMoving = false;
    this.stolenCount = 0;

    const room = GRINCH_ROOMS[this.currentRoomIndex % GRINCH_ROOMS.length];
    this.roomTitleEl.textContent = room.name;
    this.backdropEl.innerHTML = room.backdropSvg;
    this.itemsLayerEl.innerHTML = '';
    this.fxLayerEl.innerHTML = '';

    // Reset Grinch pose & sack
    this.grinchX = 50;
    this.grinchY = 72;
    this.actorEl.style.left = `${this.grinchX}%`;
    this.actorEl.style.top = `${this.grinchY}%`;
    this.spriteEl.classList.remove('walking', 'grabbing', 'celebrating', 'facing-left');
    this.heartPopupEl.classList.remove('grow');
    if (this.grinchSmilePath) {
      this.grinchSmilePath.setAttribute('d', 'M 52 52 Q 64 59 77 48');
    }
    this.updateSackUI();

    const keys = this.pickUniqueKeys(room.items.length);
    this.items = room.items.map((def, idx) => {
      const char = keys[idx];
      const el = document.createElement('div');
      el.className = 'grinch-item';
      el.style.left = `${def.x}%`;
      el.style.top = `${def.y}%`;
      el.title = `Press ${char} to grab ${def.name}`;

      const iconEl = document.createElement('span');
      iconEl.className = 'grinch-item-icon';
      iconEl.textContent = def.emoji;
      iconEl.style.animationDelay = `${(idx * 0.3) % 1.8}s`;

      const badgeEl = document.createElement('span');
      badgeEl.className = 'grinch-item-badge';
      badgeEl.textContent = char;

      el.appendChild(iconEl);
      el.appendChild(badgeEl);

      const itemObj = {
        ...def,
        char,
        el,
        queued: false,
        stolen: false
      };

      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.queueItem(itemObj);
      });

      this.itemsLayerEl.appendChild(el);
      return itemObj;
    });
  },

  updateSackUI() {
    const total = this.items.length || 8;
    this.sackCountEl.textContent = `${this.stolenCount} / ${total}`;

    // Visibly grow the burlap sack as more items get stuffed in!
    const scale = 0.78 + (this.stolenCount / total) * 0.72;
    if (this.sackGroupEl) {
      this.sackGroupEl.style.transform = `scale(${scale.toFixed(2)})`;
    }
  },

  queueItem(itemObj) {
    if (itemObj.queued || itemObj.stolen) return;
    itemObj.queued = true;
    itemObj.el.classList.add('targeted');
    this.queue.push(itemObj);

    if (!this.isMoving) {
      this.processNext();
    }
  },

  processNext() {
    if (this.queue.length === 0) {
      this.isMoving = false;
      return;
    }

    this.isMoving = true;
    const target = this.queue.shift();

    // Stand right beside the item (clamped safely inside room bounds)
    const offsetX = target.x > 50 ? -9 : 9;
    const destX = Math.max(11, Math.min(89, target.x + offsetX));
    const destY = Math.max(22, Math.min(84, target.y + 4));

    const movingLeft = destX < this.grinchX;
    this.spriteEl.classList.toggle('facing-left', movingLeft);
    this.spriteEl.classList.add('walking');

    sound.playGrinchSneak();

    this.grinchX = destX;
    this.grinchY = destY;
    this.actorEl.style.left = `${destX}%`;
    this.actorEl.style.top = `${destY}%`;

    // Arrive & stuff item into sack
    this.schedule(() => {
      this.spriteEl.classList.remove('walking');
      // Face toward the item while grabbing
      this.spriteEl.classList.toggle('facing-left', target.x < this.grinchX);
      this.spriteEl.classList.add('grabbing');

      this.grabItemIntoSack(target);

      this.schedule(() => {
        this.spriteEl.classList.remove('grabbing');
        if (this.stolenCount >= this.items.length) {
          this.onRoomComplete();
        } else {
          this.processNext();
        }
      }, 260);
    }, 390);
  },

  grabItemIntoSack(itemObj) {
    if (itemObj.stolen) return;
    itemObj.stolen = true;
    this.stolenCount++;

    // Compute vector from item to Grinch's sack in pixels
    const roomRect = this.roomEl.getBoundingClientRect();
    const sackOffsetPctX = this.spriteEl.classList.contains('facing-left') ? 4 : -4;
    const flyX = ((this.grinchX + sackOffsetPctX - itemObj.x) / 100) * roomRect.width;
    const flyY = ((this.grinchY - itemObj.y) / 100) * roomRect.height;

    itemObj.el.style.setProperty('--fly-x', `${flyX.toFixed(1)}px`);
    itemObj.el.style.setProperty('--fly-y', `${flyY.toFixed(1)}px`);
    itemObj.el.classList.add('flying');

    sound.playSackStuff();
    const speechText = isNaN(itemObj.char) ? itemObj.char.toUpperCase() : itemObj.char;
    sound.speak(speechText);
    updateStars(1);

    this.updateSackUI();
    this.sackBadgeEl.classList.add('bump');
    this.schedule(() => this.sackBadgeEl.classList.remove('bump'), 220);

    this.spawnSparks(itemObj.x, itemObj.y, ['✨', '💨', '💚', '⭐']);

    this.schedule(() => {
      itemObj.el.classList.add('stolen');
    }, 340);
  },

  spawnSparks(xPct, yPct, icons) {
    for (let i = 0; i < 6; i++) {
      const spark = document.createElement('div');
      spark.className = 'grinch-spark';
      spark.textContent = icons[Math.floor(Math.random() * icons.length)];
      spark.style.left = `${xPct}%`;
      spark.style.top = `${yPct}%`;

      const angle = (Math.PI * 2 * i) / 6;
      const dist = 30 + Math.random() * 26;
      spark.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      spark.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);

      this.fxLayerEl.appendChild(spark);
      this.schedule(() => spark.remove(), 600);
    }
  },

  onRoomComplete() {
    this.isMoving = false;
    // Move Grinch to center for the heart-growing celebration!
    this.grinchX = 50;
    this.grinchY = 66;
    this.actorEl.style.left = '50%';
    this.actorEl.style.top = '66%';
    this.spriteEl.classList.remove('facing-left');
    this.spriteEl.classList.add('celebrating');

    // Warm big Grinch smile
    if (this.grinchSmilePath) {
      this.grinchSmilePath.setAttribute('d', 'M 50 49 Q 64 63 78 49');
    }

    // Trigger heart growing 3 sizes!
    this.heartPopupEl.classList.remove('grow');
    void this.heartPopupEl.offsetWidth;
    this.heartPopupEl.classList.add('grow');

    this.spawnSparks(50, 48, ['❤️', '✨', '⭐', '🎄', '🎁']);
    sound.playJingleFanfare();
    sound.speak("Sack is full! The Grinch's heart grew three sizes!");
    showBanner("Sack Full! Heart Grew 3 Sizes! ❤️ ⭐+5");
    updateStars(5);

    this.schedule(() => {
      if (state.currentGame === 'grinch') {
        this.currentRoomIndex = (this.currentRoomIndex + 1) % GRINCH_ROOMS.length;
        this.loadRoom();
      }
    }, 3800);
  },

  handleKeyPress(key) {
    if (!key || key.length !== 1) return;
    const keyLower = key.toLowerCase();
    const match = this.items.find(item => !item.queued && !item.stolen && item.char.toLowerCase() === keyLower);
    if (match) {
      this.queueItem(match);
    } else {
      sound.playBoop();
    }
  }
};
grinchGame.init();
