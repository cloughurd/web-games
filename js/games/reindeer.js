/* ==========================================================
   GAME 17: REINDEER EXPRESS (NORTH POLE MAP ADVENTURE)
   ========================================================== */
const reindeerGame = {
  gridEl: document.getElementById('reindeer-grid'),
  distanceEl: document.getElementById('reindeer-distance'),
  btnUpper: document.getElementById('reindeer-toggle-upper'),
  btnLower: document.getElementById('reindeer-toggle-lower'),
  btnNumbers: document.getElementById('reindeer-toggle-numbers'),
  btnNew: document.getElementById('reindeer-new-btn'),
  charBtns: document.querySelectorAll('.reindeer-char-btn'),

  includeUpper: true,
  includeLower: true,
  includeNumbers: true,

  selectedChar: '🦌',
  cols: 6,
  rows: 4,
  currentRow: 3,
  currentCol: 0,
  stepsTaken: 0,
  tiles: [],
  collectibles: ['🔔', '🎁', '🍬', '🍪'],
  autoResetTimer: null,
  reachedGoal: false,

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
      if (state.currentGame === 'reindeer') {
        this.start();
      }
    };

    this.btnUpper.addEventListener('click', () => toggleType('upper'));
    this.btnLower.addEventListener('click', () => toggleType('lower'));
    this.btnNumbers.addEventListener('click', () => toggleType('numbers'));

    this.btnNew.addEventListener('click', () => this.start());

    this.charBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.charBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedChar = btn.getAttribute('data-reindeer-char');
        this.renderCharacter();
      });
    });
  },

  start() {
    clearTimeout(this.autoResetTimer);
    this.reachedGoal = false;
    this.currentRow = 3;
    this.currentCol = 0;
    this.stepsTaken = 0;
    this.distanceEl.textContent = 'Steps: 0';
    this.buildMap();
  },

  stop() {
    clearTimeout(this.autoResetTimer);
  },

  getPool() {
    const pool = [];
    if (this.includeUpper) pool.push(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    if (this.includeLower) pool.push(...'abcdefghijklmnopqrstuvwxyz');
    if (this.includeNumbers) pool.push(...'0123456789');
    if (pool.length === 0) pool.push(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    return pool;
  },

  buildMap() {
    this.gridEl.innerHTML = '';
    this.tiles = [];

    const rawPool = [...this.getPool()];
    for (let i = rawPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rawPool[i], rawPool[j]] = [rawPool[j], rawPool[i]];
    }

    // Deduplicate case-insensitively so e.g. 'A' and 'a' never both appear on the grid
    const uniquePool = [];
    const seenLower = new Set();
    for (const ch of rawPool) {
      const lower = ch.toLowerCase();
      if (!seenLower.has(lower)) {
        seenLower.add(lower);
        uniquePool.push(ch);
      }
    }

    const totalCells = this.rows * this.cols;
    const gridChars = Array.from({ length: this.rows }, () => Array(this.cols).fill(''));

    if (uniquePool.length >= totalCells) {
      let idx = 0;
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          gridChars[r][c] = uniquePool[idx++];
        }
      }
    } else {
      // Only possible when 123-only (10 digits for 24 tiles): ensure no cell has duplicate adjacent choices
      let charIdx = 0;
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const forbidden = new Set();
          for (let dr = -2; dr <= 0; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const nr = r + dr;
              const nc = c + dc;
              if (nr >= 0 && nc >= 0 && nc < this.cols && (nr < r || nc < c) && Math.abs(dr) + Math.abs(dc) <= 2) {
                forbidden.add(gridChars[nr][nc].toLowerCase());
              }
            }
          }
          let chosen = uniquePool[charIdx % uniquePool.length];
          for (let tries = 0; tries < uniquePool.length; tries++) {
            const candidate = uniquePool[(charIdx + tries) % uniquePool.length];
            if (!forbidden.has(candidate.toLowerCase())) {
              chosen = candidate;
              charIdx = charIdx + tries + 1;
              break;
            }
          }
          gridChars[r][c] = chosen;
        }
      }
    }

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const isStart = (r === 3 && c === 0);
        const isWorkshop = (r === 0 && c === 5);
        const char = gridChars[r][c];

        const tileEl = document.createElement('div');
        tileEl.className = 'reindeer-tile';

        let item = null;
        if (!isStart && !isWorkshop && Math.random() < 0.3) {
          item = this.collectibles[Math.floor(Math.random() * this.collectibles.length)];
        }

        if (isStart) tileEl.classList.add('tile-start');
        if (isWorkshop) tileEl.classList.add('tile-workshop');

        const letterEl = document.createElement('span');
        letterEl.className = 'reindeer-letter';
        letterEl.textContent = char;
        tileEl.appendChild(letterEl);

        if (item) {
          const itemEl = document.createElement('span');
          itemEl.className = 'reindeer-item';
          itemEl.textContent = item;
          tileEl.appendChild(itemEl);
        }

        const tileObj = {
          row: r,
          col: c,
          char,
          item,
          isStart,
          isWorkshop,
          el: tileEl
        };

        tileEl.addEventListener('click', () => {
          if (!this.reachedGoal && this.isAdjacent(tileObj.row, tileObj.col)) {
            this.moveToTile(tileObj);
          }
        });

        this.gridEl.appendChild(tileEl);
        this.tiles.push(tileObj);
      }
    }

    this.updateAdjacentHighlights();
    this.renderCharacter();
  },

  isAdjacent(r, c) {
    return Math.abs(r - this.currentRow) + Math.abs(c - this.currentCol) === 1;
  },

  getAdjacentTiles() {
    return this.tiles.filter(t => this.isAdjacent(t.row, t.col));
  },

  updateAdjacentHighlights() {
    this.tiles.forEach(t => {
      t.el.classList.toggle('tile-adjacent', !this.reachedGoal && this.isAdjacent(t.row, t.col));
    });
  },

  renderCharacter() {
    const oldSprite = this.gridEl.querySelector('.reindeer-sprite');
    if (oldSprite) oldSprite.remove();

    const currentTile = this.tiles.find(t => t.row === this.currentRow && t.col === this.currentCol);
    if (currentTile) {
      const sprite = document.createElement('div');
      sprite.className = 'reindeer-sprite';
      sprite.textContent = this.selectedChar;
      currentTile.el.appendChild(sprite);
    }
  },

  moveToTile(tileObj) {
    if (this.reachedGoal) return;
    const prevTile = this.tiles.find(t => t.row === this.currentRow && t.col === this.currentCol);
    if (prevTile) {
      prevTile.el.classList.add('tile-visited');
    }

    this.currentRow = tileObj.row;
    this.currentCol = tileObj.col;
    this.stepsTaken++;
    this.distanceEl.textContent = `Steps: ${this.stepsTaken}`;

    sound.playHop();
    const speechText = isNaN(tileObj.char) ? tileObj.char.toUpperCase() : tileObj.char;
    sound.speak(speechText);
    updateStars(1);

    if (tileObj.item) {
      sound.playGem();
      showBanner(`${tileObj.item} Collected! ⭐+1`);
      updateStars(1);
      const itemEl = tileObj.el.querySelector('.reindeer-item');
      if (itemEl) itemEl.remove();
      tileObj.item = null;
    }

    this.renderCharacter();

    if (tileObj.isWorkshop) {
      this.onWorkshopReached(tileObj);
    } else {
      this.updateAdjacentHighlights();
    }
  },

  onWorkshopReached(tileObj) {
    this.reachedGoal = true;
    this.updateAdjacentHighlights();
    tileObj.el.style.transform = 'scale(1.15)';
    sound.playJingleFanfare();
    sound.speak("You reached Santa's Workshop! Merry Christmas!");
    showBanner("Santa's Workshop Reached! 🎅 ⭐+5");
    updateStars(5);

    this.autoResetTimer = setTimeout(() => {
      if (state.currentGame === 'reindeer') {
        this.start();
      }
    }, 3600);
  },

  handleKeyPress(key) {
    if (!key || key.length !== 1 || this.reachedGoal) return;
    const keyLower = key.toLowerCase();
    const match = this.getAdjacentTiles().find(t => t.char.toLowerCase() === keyLower);
    if (match) {
      this.moveToTile(match);
    }
  }
};
reindeerGame.init();
