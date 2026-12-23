/* ==========================================================
   RAINBOW FAIRY ADVENTURE ENGINE
   7 Distinct Keyboard-First Mini-Games + Jack Frost Finale
   ========================================================== */

class RainbowFairyAdventure {
  constructor() {
    this.storageKey = 'kid_arcade_fairies_v1';
    this.active = false;
    this.timers = [];

    // View mode: 'map' | 'level' | 'levelWin' | 'boss'
    this.view = 'map';
    this.currentFairyIdx = 0;
    this.levelState = null;
    this.bossState = null;

    this.GAME_META = {
      maze:     { title: 'Goblin Hedge Maze',       icon: '🌿', hint: 'Arrow Keys' },
      ladder:   { title: 'Treehouse Ladder Climb',  icon: '🪜', hint: 'Arrow Keys' },
      disguise: { title: 'Goblin Disguise Party',   icon: '🎭', hint: 'Letter Keys' },
      peekaboo: { title: 'Peek-a-Boo Meadow',       icon: '🌼', hint: 'Letter Keys' },
      river:    { title: 'Lily Pad River Crossing', icon: '🐸', hint: 'Number Keys' },
      ice:      { title: 'Frozen Waterfall Melt',   icon: '❄️', hint: 'Letters + GEM' },
      match:    { title: 'Enchanted Fairy Match',   icon: '🃏', hint: 'Numbers 1–8' }
    };

    this.DEFAULT_ORDER = ['maze', 'ladder', 'disguise', 'peekaboo', 'river', 'ice', 'match'];

    this.DISGUISE_POOL = [
      { key: 'B', word: 'Balloon',    emoji: '🎈' },
      { key: 'C', word: 'Cupcake',    emoji: '🧁' },
      { key: 'F', word: 'Flower',     emoji: '🌸' },
      { key: 'G', word: 'Gift',       emoji: '🎁' },
      { key: 'H', word: 'Hat',        emoji: '🎩' },
      { key: 'M', word: 'Mushroom',   emoji: '🍄' },
      { key: 'P', word: 'Pie',        emoji: '🥧' },
      { key: 'S', word: 'Star',       emoji: '⭐' },
      { key: 'T', word: 'Teapot',     emoji: '🫖' },
      { key: 'W', word: 'Watermelon', emoji: '🍉' }
    ];

    this.PEEKABOO_POOL = [
      { key: 'A', word: 'Acorn',    emoji: '🌰' },
      { key: 'B', word: 'Bush',     emoji: '🌿' },
      { key: 'C', word: 'Chest',    emoji: '🧰' },
      { key: 'F', word: 'Flower',   emoji: '🌺' },
      { key: 'H', word: 'Hut',      emoji: '🏡' },
      { key: 'L', word: 'Log',      emoji: '🪵' },
      { key: 'M', word: 'Mushroom', emoji: '🍄' },
      { key: 'N', word: 'Nest',     emoji: '🪺' },
      { key: 'P', word: 'Pumpkin',  emoji: '🎃' },
      { key: 'R', word: 'Rock',     emoji: '🪨' },
      { key: 'T', word: 'Teapot',   emoji: '🫖' },
      { key: 'W', word: 'Well',     emoji: '⛲' }
    ];

    this.ICE_POOL = [
      { key: 'A', word: 'Apple',     emoji: '🍎' },
      { key: 'B', word: 'Butterfly', emoji: '🦋' },
      { key: 'C', word: 'Crown',     emoji: '👑' },
      { key: 'D', word: 'Duck',      emoji: '🦆' },
      { key: 'H', word: 'Heart',     emoji: '💖' },
      { key: 'K', word: 'Key',       emoji: '🔑' },
      { key: 'L', word: 'Leaf',      emoji: '🍃' },
      { key: 'M', word: 'Moon',      emoji: '🌙' },
      { key: 'P', word: 'Penguin',   emoji: '🐧' },
      { key: 'S', word: 'Star',      emoji: '⭐' },
      { key: 'T', word: 'Tulip',     emoji: '🌷' },
      { key: 'W', word: 'Wand',      emoji: '🪄' }
    ];

    this.MATCH_ICONS = ['🦄', '🦋', '👑', '🪄', '🧁', '🌈', '⭐', '🌸'];

    this.WOODLAND_FRIENDS = [
      { emoji: '🐰', label: 'Bunny waves hi!' },
      { emoji: '🦋', label: 'Butterfly flutters!' },
      { emoji: '🦔', label: 'Hedgehog giggles!' },
      { emoji: '🐿️', label: 'Squirrel peeks out!' },
      { emoji: '🐞', label: 'Ladybug says hello!' }
    ];

    this.save = this.loadSave();

    this.stageEl = document.getElementById('fairy-stage');
    this.gemStripEl = document.getElementById('fa-gem-strip');
    this.mapBtnEl = document.getElementById('fa-map-btn');
    this.heroBtns = document.querySelectorAll('.fa-hero-btn');

    this.bindStaticUI();
  }

  /* ---------- Persistence & Utilities ---------- */
  loadSave() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.gamesOrder) && parsed.gamesOrder.length === 7) {
          return {
            hero: ['both', 'kirsty', 'rachel'].includes(parsed.hero) ? parsed.hero : 'both',
            completed: Array.isArray(parsed.completed) ? parsed.completed : [],
            gamesOrder: parsed.gamesOrder,
            roundsWon: Number.isFinite(parsed.roundsWon) ? parsed.roundsWon : 0
          };
        }
      }
    } catch (_) {}
    return {
      hero: 'both',
      completed: [],
      gamesOrder: [...this.DEFAULT_ORDER],
      roundsWon: 0
    };
  }

  persistSave() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.save));
    } catch (_) {}
  }

  shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  setTimer(fn, ms) {
    let id;
    id = setTimeout(() => {
      this.timers = this.timers.filter(t => t !== id);
      if (this.active) fn();
    }, ms);
    this.timers.push(id);
    return id;
  }

  clearTimers() {
    this.timers.forEach(id => clearTimeout(id));
    this.timers = [];
  }

  formatWordHighlight(word) {
    return `<span class="fa-word-label"><span class="fa-first-letter">${word[0]}</span>${word.slice(1)}</span>`;
  }

  heroName() {
    if (this.save.hero === 'kirsty') return 'Kirsty';
    if (this.save.hero === 'rachel') return 'Rachel';
    return 'Kirsty & Rachel';
  }

  allSevenDone() {
    return this.save.completed.length >= 7;
  }

  nextUnfinishedIdx() {
    for (let i = 0; i < 7; i++) {
      if (!this.save.completed.includes(i)) return i;
    }
    return -1;
  }

  /* ---------- Static Top Bar Wiring ---------- */
  bindStaticUI() {
    if (this.mapBtnEl) {
      this.mapBtnEl.addEventListener('click', () => {
        sound.playPop();
        this.showMap();
      });
    }

    this.heroBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-hero');
        this.save.hero = choice;
        this.persistSave();
        this.updateHeroButtons();
        sound.playPop();
        this.rerenderCurrentView();
      });
    });
  }

  updateHeroButtons() {
    this.heroBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-hero') === this.save.hero);
    });
  }

  renderTopGemStrip() {
    if (!this.gemStripEl) return;
    const slots = RAINBOW_FAIRIES.map((f, idx) => {
      const done = this.save.completed.includes(idx);
      const isCurrent = this.view === 'level' && this.currentFairyIdx === idx;
      const style = done ? `background:${f.color};` : '';
      return `
        <button class="fa-gem-slot ${done ? 'done' : ''} ${isCurrent ? 'current' : ''}"
          style="${style}" data-idx="${idx}"
          title="${f.colorName} • ${f.name} (Press ${f.key} on Map)">
          ${f.key}
        </button>
      `;
    }).join('');

    const unlocked = this.allSevenDone();
    const castleHtml = `
      <button class="fa-castle-slot ${unlocked ? 'unlocked' : ''}" id="fa-strip-castle"
        title="${unlocked ? 'Confront Jack Frost!' : 'Rescue all 7 fairies to unlock Jack Frost’s Castle!'}">
        🏰
      </button>
    `;

    this.gemStripEl.innerHTML = slots + castleHtml;

    this.gemStripEl.querySelectorAll('.fa-gem-slot').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        sound.playPop();
        this.startLevel(idx);
      });
    });

    const castleBtn = document.getElementById('fa-strip-castle');
    if (castleBtn) {
      castleBtn.addEventListener('click', () => {
        if (this.allSevenDone()) {
          sound.playRainbowBlast();
          this.startBoss();
        } else {
          sound.playBoop();
          this.setToast(`Rescue all 7 fairies first! (${this.save.completed.length}/7 found)`);
        }
      });
    }
  }

  /* ---------- Lifecycle ---------- */
  start() {
    this.active = true;
    this.clearTimers();
    this.updateHeroButtons();
    this.showMap();
  }

  stop() {
    this.active = false;
    this.clearTimers();
  }

  rerenderCurrentView() {
    if (this.view === 'map') this.renderMap();
    else if (this.view === 'level') this.renderLevel();
    else if (this.view === 'levelWin') this.renderLevelWin();
    else if (this.view === 'boss') this.renderBoss();
  }

  setToast(msg) {
    const el = this.stageEl.querySelector('.fa-status-toast');
    if (el) el.textContent = msg;
  }

  /* ==========================================================
     OVERWORLD RAINBOW MAP
     ========================================================== */
  showMap() {
    this.clearTimers();
    this.view = 'map';
    this.levelState = null;
    this.bossState = null;
    this.renderTopGemStrip();
    this.renderMap();
  }

  startNewRound(shuffleGames = true) {
    this.save.completed = [];
    this.save.gamesOrder = shuffleGames ? this.shuffle(this.DEFAULT_ORDER) : [...this.DEFAULT_ORDER];
    this.persistSave();
    sound.playFairySparkle();
    this.showMap();
  }

  renderMap() {
    const nextIdx = this.nextUnfinishedIdx();
    const readyForBoss = this.allSevenDone();

    // 7-band SVG rainbow arch that fills in as fairies are rescued
    const archRadii = [190, 174, 158, 142, 126, 110, 94];
    const bandsSvg = RAINBOW_FAIRIES.map((f, i) => {
      const done = this.save.completed.includes(i);
      const r = archRadii[i];
      const stroke = done ? f.color : '#cbd5e1';
      const opacity = done ? '0.95' : '0.42';
      return `<path d="M ${260 - r} 150 A ${r} ${r * 0.72} 0 0 1 ${260 + r} 150"
        fill="none" stroke="${stroke}" stroke-width="13" stroke-linecap="round" opacity="${opacity}"/>`;
    }).join('');

    const nodesHtml = RAINBOW_FAIRIES.map((f, idx) => {
      const done = this.save.completed.includes(idx);
      const isNext = idx === nextIdx;
      const gameId = this.save.gamesOrder[idx];
      const meta = this.GAME_META[gameId];
      return `
        <div class="fa-map-node ${done ? 'done' : ''} ${isNext ? 'next-stop' : ''}"
          style="--node-color:${f.color}" data-idx="${idx}">
          ${done ? '<span class="fa-node-check">✓</span>' : ''}
          <span class="fa-keycap fa-keycap-colored" style="background:${f.color}">${f.key}</span>
          <div>${done ? FairyArt.gem(f, 34) : FairyArt.fairy(f, 40)}</div>
          <div class="fa-node-name">${f.name}</div>
          <div class="fa-node-game">${meta.icon} ${meta.title}</div>
        </div>
      `;
    }).join('');

    const nextFairy = nextIdx >= 0 ? RAINBOW_FAIRIES[nextIdx] : null;
    const actionBtnHtml = readyForBoss
      ? `<button class="fa-primary-btn fa-castle-btn" id="fa-map-go">❄️ Confront Jack Frost! <span class="fa-keycap">SPACE</span></button>`
      : `<button class="fa-primary-btn" id="fa-map-go">✨ Rescue ${nextFairy.name} (${nextFairy.colorName}) <span class="fa-keycap">SPACE</span></button>`;

    this.stageEl.innerHTML = `
      <div class="fa-map-wrap">
        <div class="fa-map-banner">
          <div class="fa-map-title">🌈 Rainbow Fairy Adventure</div>
          <div class="fa-map-sub">
            ${readyForBoss
              ? `All 7 fairies & gems found! Time for ${this.heroName()} to kick Jack Frost out of the Ice Castle!`
              : `Help ${this.heroName()} rescue all 7 Rainbow Fairies & gems (${this.save.completed.length}/7 rescued)!`
            }
          </div>
        </div>

        <div class="fa-rainbow-scene">
          <svg viewBox="0 0 520 156" class="fa-rainbow-arch-svg" aria-label="Fairyland Rainbow Progress">
            ${bandsSvg}
            <!-- Fluffy clouds at rainbow ends -->
            <g fill="#ffffff" opacity="0.95">
              <circle cx="62" cy="144" r="22"/><circle cx="84" cy="138" r="26"/><circle cx="108" cy="146" r="20"/>
              <circle cx="412" cy="144" r="22"/><circle cx="436" cy="138" r="26"/><circle cx="458" cy="146" r="20"/>
            </g>
            <!-- Mini hero on left cloud & Jack Frost's castle on right -->
            <text x="80" y="144" text-anchor="middle" font-size="22">✨</text>
            <text x="436" y="138" text-anchor="middle" font-size="28">${readyForBoss ? '🌈' : '🏰'}</text>
          </svg>

          <div class="fa-map-nodes">${nodesHtml}</div>
        </div>

        <div class="fa-status-toast">
          ${this.save.roundsWon > 0 ? `👑 Jack Frost kicked out ${this.save.roundsWon} ${this.save.roundsWon === 1 ? 'time' : 'times'}!` : ''}
        </div>

        <div class="fa-map-actions">
          <div>${FairyArt.hero(this.save.hero, 54)}</div>
          ${actionBtnHtml}
          <button class="fa-secondary-btn" id="fa-new-round" title="Shuffle games & start a fresh 7-fairy adventure">
            🎲 New Shuffled Round
          </button>
          ${this.save.roundsWon > 0 ? `<span class="fa-trophy-pill">👑 ${this.save.roundsWon}</span>` : ''}
        </div>

        <div class="fa-key-hint-bar">
          ⌨️ Press <b>SPACE</b> for next stop · or press <b>R O Y G B I V</b> to pick any fairy${readyForBoss ? ' · <b>J</b> for Jack Frost!' : ''}
        </div>
      </div>
    `;

    this.stageEl.querySelectorAll('.fa-map-node').forEach(node => {
      node.addEventListener('click', () => {
        const idx = parseInt(node.getAttribute('data-idx'), 10);
        sound.playPop();
        this.startLevel(idx);
      });
    });

    const goBtn = document.getElementById('fa-map-go');
    if (goBtn) {
      goBtn.addEventListener('click', () => {
        if (readyForBoss) {
          sound.playRainbowBlast();
          this.startBoss();
        } else {
          sound.playPop();
          this.startLevel(nextIdx);
        }
      });
    }

    const newRoundBtn = document.getElementById('fa-new-round');
    if (newRoundBtn) {
      newRoundBtn.addEventListener('click', () => {
        this.startNewRound(true);
      });
    }
  }

  /* ==========================================================
     LEVEL ROUTER & LEVEL-COMPLETE SCREEN
     ========================================================== */
  startLevel(fairyIdx) {
    this.clearTimers();
    this.view = 'level';
    this.currentFairyIdx = fairyIdx;
    const fairy = RAINBOW_FAIRIES[fairyIdx];
    const gameType = this.save.gamesOrder[fairyIdx];

    if (gameType === 'maze') this.initMazeLevel(fairy);
    else if (gameType === 'ladder') this.initLadderLevel(fairy);
    else if (gameType === 'disguise') this.initDisguiseLevel(fairy);
    else if (gameType === 'peekaboo') this.initPeekabooLevel(fairy);
    else if (gameType === 'river') this.initRiverLevel(fairy);
    else if (gameType === 'ice') this.initIceLevel(fairy);
    else this.initMatchLevel(fairy);

    this.renderTopGemStrip();
    this.renderLevel();
    sound.playNewProblem();
  }

  completeCurrentLevel() {
    const idx = this.currentFairyIdx;
    const fairy = RAINBOW_FAIRIES[idx];
    if (!this.save.completed.includes(idx)) {
      this.save.completed.push(idx);
      this.persistSave();
      updateStars(2);
    }
    sound.playGem();
    this.setTimer(() => sound.playSuccess(), 160);
    showBanner(`${fairy.gemName} Collected! ✨`);
    if (sound.isVoiceEnabled()) {
      sound.speak(`Yay! You rescued ${fairy.name} and found the ${fairy.gemName}!`);
    }

    this.view = 'levelWin';
    this.renderTopGemStrip();
    this.renderLevelWin();
  }

  renderLevelWin() {
    const fairy = RAINBOW_FAIRIES[this.currentFairyIdx];
    const nextIdx = this.nextUnfinishedIdx();
    const readyForBoss = this.allSevenDone();
    const nextFairy = nextIdx >= 0 ? RAINBOW_FAIRIES[nextIdx] : null;

    this.stageEl.innerHTML = `
      <div class="fa-level-win-card" style="--fa-accent:${fairy.color}">
        <div class="fa-win-art-row">
          ${FairyArt.hero(this.save.hero, 66)}
          ${FairyArt.fairy(fairy, 74)}
          ${FairyArt.gem(fairy, 58)}
        </div>
        <h2 style="font-family:var(--font-display);font-size:1.7rem;color:${fairy.dark}">
          ${fairy.name} the ${fairy.colorName} Fairy is Free!
        </h2>
        <p style="font-weight:700;color:#475569;font-size:1.05rem;">
          The ${fairy.colorName} stripe of the rainbow is glowing again! (${this.save.completed.length}/7 Gems)
        </p>
        <div class="fa-map-actions">
          ${readyForBoss
            ? `<button class="fa-primary-btn fa-castle-btn" id="fa-win-next">❄️ Go to Jack Frost's Castle! <span class="fa-keycap">SPACE</span></button>`
            : `<button class="fa-primary-btn" id="fa-win-next">✨ Next: ${nextFairy.name} (${nextFairy.colorName}) <span class="fa-keycap">SPACE</span></button>`
          }
          <button class="fa-secondary-btn" id="fa-win-map">🗺️ Rainbow Map</button>
        </div>
      </div>
    `;

    document.getElementById('fa-win-next').addEventListener('click', () => {
      if (readyForBoss) {
        sound.playRainbowBlast();
        this.startBoss();
      } else {
        sound.playPop();
        this.startLevel(nextIdx);
      }
    });
    document.getElementById('fa-win-map').addEventListener('click', () => {
      sound.playPop();
      this.showMap();
    });
  }

  renderLevelHUD(fairy, gameType, objectiveText) {
    const meta = this.GAME_META[gameType];
    return `
      <div class="fa-level-hud" style="--fa-accent:${fairy.color}">
        <div class="fa-level-title">
          <span class="fa-level-badge">${fairy.key} · ${fairy.colorName}</span>
          <span class="fa-level-name">${meta.icon} ${meta.title}</span>
        </div>
        <div class="fa-objective-pill">${objectiveText}</div>
      </div>
    `;
  }

  renderLevel() {
    if (!this.levelState) return;
    const type = this.levelState.type;
    if (type === 'maze') this.renderMazeLevel();
    else if (type === 'ladder') this.renderLadderLevel();
    else if (type === 'disguise') this.renderDisguiseLevel();
    else if (type === 'peekaboo') this.renderPeekabooLevel();
    else if (type === 'river') this.renderRiverLevel();
    else if (type === 'ice') this.renderIceLevel();
    else if (type === 'match') this.renderMatchLevel();
  }

  /* ==========================================================
     MINI-GAME 1: GOBLIN HEDGE MAZE (ARROW KEYS)
     ========================================================== */
  initMazeLevel(fairy) {
    const cols = 7;
    const rows = 5;
    const cells = Array.from({ length: rows }, (_, r) =>
      Array.from({ length: cols }, (_, c) => ({
        r, c,
        walls: { n: true, s: true, e: true, w: true },
        visited: false
      }))
    );

    // Randomized DFS maze generation
    const stack = [{ r: 0, c: 0 }];
    const seen = new Set(['0,0']);
    const dirs = [
      { dr: -1, dc: 0, w1: 'n', w2: 's' },
      { dr: 1,  dc: 0, w1: 's', w2: 'n' },
      { dr: 0,  dc: 1, w1: 'e', w2: 'w' },
      { dr: 0,  dc: -1, w1: 'w', w2: 'e' }
    ];

    while (stack.length > 0) {
      const cur = stack[stack.length - 1];
      const neighbors = this.shuffle(dirs).filter(d => {
        const nr = cur.r + d.dr;
        const nc = cur.c + d.dc;
        return nr >= 0 && nr < rows && nc >= 0 && nc < cols && !seen.has(`${nr},${nc}`);
      });
      if (neighbors.length === 0) {
        stack.pop();
      } else {
        const pick = neighbors[0];
        const nr = cur.r + pick.dr;
        const nc = cur.c + pick.dc;
        cells[cur.r][cur.c].walls[pick.w1] = false;
        cells[nr][nc].walls[pick.w2] = false;
        seen.add(`${nr},${nc}`);
        stack.push({ r: nr, c: nc });
      }
    }

    // Add 4 extra openings so the maze has friendly loops for a 4-year-old
    for (let k = 0; k < 4; k++) {
      const r = Math.floor(Math.random() * rows);
      const c = Math.floor(Math.random() * cols);
      const pick = this.shuffle(dirs).find(d => {
        const nr = r + d.dr;
        const nc = c + d.dc;
        return nr >= 0 && nr < rows && nc >= 0 && nc < cols && cells[r][c].walls[d.w1];
      });
      if (pick) {
        cells[r][c].walls[pick.w1] = false;
        cells[r + pick.dr][c + pick.dc].walls[pick.w2] = false;
      }
    }

    // BFS from (0,0) to pick fair, well-spaced Fairy and Gem spots
    const bfs = (startR, startC) => {
      const dist = {};
      const parent = {};
      const q = [{ r: startR, c: startC }];
      dist[`${startR},${startC}`] = 0;
      while (q.length > 0) {
        const cur = q.shift();
        const curKey = `${cur.r},${cur.c}`;
        for (const d of dirs) {
          if (cells[cur.r][cur.c].walls[d.w1]) continue;
          const nr = cur.r + d.dr;
          const nc = cur.c + d.dc;
          const nk = `${nr},${nc}`;
          if (dist[nk] === undefined) {
            dist[nk] = dist[curKey] + 1;
            parent[nk] = curKey;
            q.push({ r: nr, c: nc });
          }
        }
      }
      return { dist, parent };
    };

    const { dist: fromStart, parent: parentStart } = bfs(0, 0);
    const farCells = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (fromStart[`${r},${c}`] >= 4) farCells.push({ r, c });
      }
    }

    const fairyPos = this.shuffle(farCells)[0] || { r: rows - 1, c: cols - 1 };

    // Trace guaranteed safe path Start -> Fairy so NEITHER blocking goblins NOR the locked gem can trap the player
    const safeKeys = new Set(['0,0', `${fairyPos.r},${fairyPos.c}`]);
    let trace = `${fairyPos.r},${fairyPos.c}`;
    while (parentStart[trace]) {
      safeKeys.add(trace);
      trace = parentStart[trace];
    }

    const { dist: fromFairy } = bfs(fairyPos.r, fairyPos.c);
    const gemCandidates = farCells.filter(
      p => !safeKeys.has(`${p.r},${p.c}`) && fromFairy[`${p.r},${p.c}`] >= 3
    );
    const fallbackGemCandidates = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (!safeKeys.has(`${r},${c}`)) fallbackGemCandidates.push({ r, c });
      }
    }
    const gemPos = this.shuffle(gemCandidates)[0] || this.shuffle(fallbackGemCandidates)[0] || { r: 0, c: cols - 1 };
    safeKeys.add(`${gemPos.r},${gemPos.c}`);

    const goblinCandidates = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const k = `${r},${c}`;
        if (!safeKeys.has(k) && fromStart[k] >= 2) goblinCandidates.push({ r, c });
      }
    }

    const goblins = this.shuffle(goblinCandidates).slice(0, 2);
    cells[0][0].visited = true;

    this.levelState = {
      type: 'maze',
      fairy,
      cols,
      rows,
      cells,
      player: { r: 0, c: 0 },
      fairyPos,
      gemPos,
      goblins,
      foundFairy: false,
      toast: `Use Arrow Keys to find ${fairy.name} the ${fairy.colorName} Fairy!`
    };
  }

  renderMazeLevel() {
    const s = this.levelState;
    const f = s.fairy;
    const obj = s.foundFairy
      ? `✨ ${f.name} is with you! Now reach the ${f.gemName}!`
      : `🧚 Step 1: Find ${f.name} in the maze!`;

    let gridHtml = '';
    for (let r = 0; r < s.rows; r++) {
      for (let c = 0; c < s.cols; c++) {
        const cell = s.cells[r][c];
        const isPlayer = s.player.r === r && s.player.c === c;
        const isFairy = !s.foundFairy && s.fairyPos.r === r && s.fairyPos.c === c;
        const isGem = s.gemPos.r === r && s.gemPos.c === c;
        const isGoblin = s.goblins.some(g => g.r === r && g.c === c);
        const hasEntity = isPlayer || isFairy || isGem || isGoblin;

        const wallClasses = [
          cell.walls.n ? 'wall-n' : '',
          cell.walls.s ? 'wall-s' : '',
          cell.walls.e ? 'wall-e' : '',
          cell.walls.w ? 'wall-w' : '',
          cell.visited ? 'visited' : '',
          hasEntity ? 'has-entity' : '',
          (isGem && !s.foundFairy) ? 'gem-locked' : ''
        ].filter(Boolean).join(' ');

        let inner = '';
        if (isPlayer) {
          inner = FairyArt.hero(this.save.hero, 44) +
            (s.foundFairy ? `<span class="fa-follower-mini">${FairyArt.fairy(f, 38)}</span>` : '');
        } else if (isFairy) {
          inner = FairyArt.fairy(f, 46);
        } else if (isGoblin) {
          inner = FairyArt.goblin('guard', 42);
        } else if (isGem) {
          inner = FairyArt.gem(f, 38) + (!s.foundFairy ? '<span class="fa-cell-lock-badge">❄️</span>' : '');
        }

        gridHtml += `<div class="fa-maze-cell ${wallClasses}" data-r="${r}" data-c="${c}">${inner}</div>`;
      }
    }

    this.stageEl.innerHTML = `
      ${this.renderLevelHUD(f, 'maze', obj)}
      <div class="fa-status-toast">${s.toast}</div>
      <div class="fa-maze-grid" style="grid-template-columns: repeat(${s.cols}, 1fr)">
        ${gridHtml}
      </div>
      <div class="fa-key-hint-bar">
        ⌨️ Use <b>↑ ↓ ← → Arrow Keys</b> to walk through the hedge maze!
      </div>
    `;

    // Gentle click-adjacent-cell fallback
    this.stageEl.querySelectorAll('.fa-maze-cell').forEach(el => {
      el.addEventListener('click', () => {
        const r = parseInt(el.getAttribute('data-r'), 10);
        const c = parseInt(el.getAttribute('data-c'), 10);
        const dr = r - s.player.r;
        const dc = c - s.player.c;
        if (Math.abs(dr) + Math.abs(dc) === 1) {
          if (dr === -1) this.handleMazeMove('ArrowUp');
          else if (dr === 1) this.handleMazeMove('ArrowDown');
          else if (dc === -1) this.handleMazeMove('ArrowLeft');
          else if (dc === 1) this.handleMazeMove('ArrowRight');
        }
      });
    });
  }

  handleMazeMove(key) {
    const s = this.levelState;
    const map = {
      ArrowUp:    { dr: -1, dc: 0, wall: 'n' },
      ArrowDown:  { dr: 1,  dc: 0, wall: 's' },
      ArrowLeft:  { dr: 0,  dc: -1, wall: 'w' },
      ArrowRight: { dr: 0,  dc: 1, wall: 'e' }
    };
    const move = map[key];
    if (!move) return;

    const curCell = s.cells[s.player.r][s.player.c];
    if (curCell.walls[move.wall]) {
      sound.playBoop();
      return;
    }

    const nr = s.player.r + move.dr;
    const nc = s.player.c + move.dc;

    // Check goblin collision
    const gobIdx = s.goblins.findIndex(g => g.r === nr && g.c === nc);
    if (gobIdx !== -1) {
      if (!s.foundFairy) {
        sound.playGoblinGiggle();
        s.toast = `😜 Silly goblin blocks the path! Go around to find ${s.fairy.name} first!`;
        this.renderMazeLevel();
        return;
      } else {
        s.goblins.splice(gobIdx, 1);
        sound.playFairySparkle();
        s.toast = `✨ ${s.fairy.name} zapped the goblin away with fairy dust!`;
      }
    }

    // Check locked gem before fairy
    if (!s.foundFairy && nr === s.gemPos.r && nc === s.gemPos.c) {
      sound.playBoop();
      s.toast = `❄️ The ${s.fairy.gemName} is frozen! Find ${s.fairy.name} first to melt it!`;
      this.renderMazeLevel();
      return;
    }

    s.player.r = nr;
    s.player.c = nc;
    s.cells[nr][nc].visited = true;
    sound.playHop();

    // Check fairy rescue
    if (!s.foundFairy && nr === s.fairyPos.r && nc === s.fairyPos.c) {
      s.foundFairy = true;
      sound.playFairySparkle();
      s.toast = `🧚 Yay! ${s.fairy.name} joined you! Now grab the ${s.fairy.gemName}!`;
      if (sound.isVoiceEnabled()) sound.speak(`You found ${s.fairy.name}! Now get the gem!`);
      this.renderMazeLevel();
      return;
    }

    // Check gem win
    if (s.foundFairy && nr === s.gemPos.r && nc === s.gemPos.c) {
      this.completeCurrentLevel();
      return;
    }

    this.renderMazeLevel();
  }

  /* ==========================================================
     MINI-GAME 2: TREEHOUSE LADDER CLIMB (ARROW KEYS)
     ========================================================== */
  initLadderLevel(fairy) {
    const cols = 7;
    // Floors: 0 (ground) -> 1 -> 2 (Fairy) -> 3 (Gem penthouse)
    const ladder01 = 1 + Math.floor(Math.random() * 5); // 1..5
    const shroom0Choices = [1, 2, 3, 4, 5, 6].filter(c => c !== ladder01);
    const shroom0 = this.shuffle(shroom0Choices)[0];

    const ladders12 = this.shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 2);
    const fairyColChoices = [0, 1, 2, 3, 4, 5, 6].filter(c => !ladders12.includes(c));
    const fairyCol = this.shuffle(fairyColChoices)[0];

    const rainbowLadderColChoices = [0, 1, 2, 3, 4, 5, 6].filter(c => c !== fairyCol);
    const rainbowLadderCol = this.shuffle(rainbowLadderColChoices)[0];

    const gemColChoices = [0, 1, 2, 3, 4, 5, 6].filter(c => c !== rainbowLadderCol);
    const gemCol = this.shuffle(gemColChoices)[0];

    // Friendly goblin sitting near the top ladder until Fairy shoos him
    this.levelState = {
      type: 'ladder',
      fairy,
      cols,
      player: { floor: 0, col: 0 },
      ladders: [
        { from: 0, to: 1, col: ladder01, rainbow: false },
        { from: 1, to: 2, col: ladders12[0], rainbow: false },
        { from: 1, to: 2, col: ladders12[1], rainbow: false },
        { from: 2, to: 3, col: rainbowLadderCol, rainbow: true }
      ],
      shroom0,
      fairyCol,
      gemCol,
      foundFairy: false,
      toast: `Walk (← →) and climb ladders (↑ ↓) to rescue ${fairy.name}! Try the bouncy mushroom too!`
    };
  }

  renderLadderLevel() {
    const s = this.levelState;
    const f = s.fairy;
    const obj = s.foundFairy
      ? `🌈 Rainbow ladder unrolled! Climb up to the ${f.gemName}!`
      : `🧚 Step 1: Climb to Floor 3 to rescue ${f.name}!`;

    let rowsHtml = '';
    for (let floor = 3; floor >= 0; floor--) {
      let cellsHtml = '';
      for (let col = 0; col < s.cols; col++) {
        // Does a ladder rise UP from this floor at this col?
        const upLadder = s.ladders.find(l => l.from === floor && l.col === col);
        const isPlayer = s.player.floor === floor && s.player.col === col;
        const isFairy = !s.foundFairy && floor === 2 && col === s.fairyCol;
        const isGem = floor === 3 && col === s.gemCol;
        const isShroom = floor === 0 && col === s.shroom0;
        const isGoblin = !s.foundFairy && floor === 2 && upLadder && upLadder.rainbow;

        let ladderRail = '';
        if (upLadder) {
          const locked = upLadder.rainbow && !s.foundFairy;
          ladderRail = `<div class="fa-ladder-rails ${upLadder.rainbow ? 'rainbow-ladder' : ''} ${locked ? 'locked-ladder' : ''}"></div>`;
        }

        let entity = '';
        if (isPlayer) {
          entity = `<div class="fa-ladder-entity">${FairyArt.hero(this.save.hero, 44)}${s.foundFairy ? `<span class="fa-follower-mini">${FairyArt.fairy(f, 36)}</span>` : ''}</div>`;
        } else if (isFairy) {
          entity = `<div class="fa-ladder-entity">${FairyArt.fairy(f, 48)}</div>`;
        } else if (isGem) {
          entity = `<div class="fa-ladder-entity">${FairyArt.gem(f, 42)}</div>`;
        } else if (isGoblin) {
          entity = `<div class="fa-ladder-entity">${FairyArt.goblin('guard', 42)}</div>`;
        } else if (isShroom) {
          entity = `<span class="fa-bouncy-shroom" title="Bouncy Mushroom!">🍄</span>`;
        }

        cellsHtml += `<div class="fa-ladder-cell" data-floor="${floor}" data-col="${col}">${ladderRail}${entity}</div>`;
      }
      rowsHtml += `<div class="fa-ladder-row">${cellsHtml}</div>`;
    }

    this.stageEl.innerHTML = `
      ${this.renderLevelHUD(f, 'ladder', obj)}
      <div class="fa-status-toast">${s.toast}</div>
      <div class="fa-ladder-board">${rowsHtml}</div>
      <div class="fa-key-hint-bar">
        ⌨️ <b>← →</b> walk along branches · <b>↑ ↓</b> climb ladders · Step on 🍄 to boing up!
      </div>
    `;

    // Gentle click-adjacent fallback
    this.stageEl.querySelectorAll('.fa-ladder-cell').forEach(el => {
      el.addEventListener('click', () => {
        const fl = parseInt(el.getAttribute('data-floor'), 10);
        const co = parseInt(el.getAttribute('data-col'), 10);
        if (fl === s.player.floor && co === s.player.col - 1) this.handleLadderMove('ArrowLeft');
        else if (fl === s.player.floor && co === s.player.col + 1) this.handleLadderMove('ArrowRight');
        else if (co === s.player.col && fl === s.player.floor + 1) this.handleLadderMove('ArrowUp');
        else if (co === s.player.col && fl === s.player.floor - 1) this.handleLadderMove('ArrowDown');
      });
    });
  }

  handleLadderMove(key) {
    const s = this.levelState;
    const p = s.player;

    if (key === 'ArrowLeft') {
      if (p.col <= 0) { sound.playBoop(); return; }
      p.col -= 1;
      sound.playHop();
    } else if (key === 'ArrowRight') {
      if (p.col >= s.cols - 1) { sound.playBoop(); return; }
      p.col += 1;
      sound.playHop();
    } else if (key === 'ArrowUp') {
      const upLadder = s.ladders.find(l => l.from === p.floor && l.col === p.col);
      if (!upLadder) {
        sound.playBoop();
        s.toast = '🪜 Walk to a ladder (or 🍄 mushroom) to climb up!';
        this.renderLadderLevel();
        return;
      }
      if (upLadder.rainbow && !s.foundFairy) {
        sound.playGoblinGiggle();
        s.toast = `😜 A silly goblin rolled up the rainbow ladder! Rescue ${s.fairy.name} on this floor first!`;
        this.renderLadderLevel();
        return;
      }
      p.floor += 1;
      sound.playHop();
    } else if (key === 'ArrowDown') {
      const downLadder = s.ladders.find(l => l.to === p.floor && l.col === p.col);
      if (!downLadder) {
        sound.playBoop();
        return;
      }
      p.floor -= 1;
      sound.playHop();
    } else {
      return;
    }

    // Auto-bounce mushroom on floor 0!
    if (p.floor === 0 && p.col === s.shroom0) {
      sound.playSqueak();
      p.floor = 1;
      s.toast = '🍄 Boing!! The bouncy mushroom launched you up a branch!';
    }

    // Rescue Fairy on Floor 2
    if (!s.foundFairy && p.floor === 2 && p.col === s.fairyCol) {
      s.foundFairy = true;
      sound.playFairySparkle();
      s.toast = `✨ ${s.fairy.name} shooed the goblin and unrolled the Rainbow Ladder! Climb up!`;
      if (sound.isVoiceEnabled()) sound.speak(`Yay! ${s.fairy.name} unrolled the rainbow ladder!`);
      this.renderLadderLevel();
      return;
    }

    // Collect Gem on Floor 3
    if (s.foundFairy && p.floor === 3 && p.col === s.gemCol) {
      this.completeCurrentLevel();
      return;
    }

    this.renderLadderLevel();
  }

  /* ==========================================================
     MINI-GAME 3: GOBLIN DISGUISE PARTY (MEANINGFUL LETTERS)
     ========================================================== */
  initDisguiseLevel(fairy) {
    const picked = this.shuffle(this.DISGUISE_POOL).slice(0, 7);
    const goblinIndices = new Set(this.shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 3));
    const props = picked.map((item, idx) => ({
      ...item,
      isGoblin: goblinIndices.has(idx),
      busted: false,
      checked: false
    }));

    this.levelState = {
      type: 'disguise',
      fairy,
      props,
      bustedCount: 0,
      foundFairy: false,
      wiggleKey: null,
      toast: `Spot the 3 sneaky goblins in disguise (green ears & boots!) and press their starting letters!`
    };
  }

  renderDisguiseLevel() {
    const s = this.levelState;
    const f = s.fairy;
    const remaining = 3 - s.bustedCount;
    const obj = s.foundFairy
      ? `💎 ${f.name} is free! Bust the last sneaky goblin hiding the ${f.gemName}!`
      : `🎭 Bust ${2 - s.bustedCount} more disguised ${2 - s.bustedCount === 1 ? 'goblin' : 'goblins'} to free ${f.name}!`;

    const propsHtml = s.props.map(p => `
      <div class="fa-prop-card ${p.busted ? 'busted' : ''} ${p.checked ? 'checked-ok' : ''} ${s.wiggleKey === p.key ? 'wiggle' : ''}"
        data-key="${p.key}">
        <span class="fa-keycap">${p.key}</span>
        ${FairyArt.disguisedProp(p, p.isGoblin, p.busted)}
        ${this.formatWordHighlight(p.word)}
      </div>
    `).join('');

    this.stageEl.innerHTML = `
      ${this.renderLevelHUD(f, 'disguise', obj)}
      <div class="fa-status-toast">${s.toast}</div>
      <div class="fa-party-stage">
        <div class="fa-party-top">
          ${FairyArt.hero(this.save.hero, 52)}
          <div class="fa-trapped-bubble ${s.foundFairy ? 'freed' : ''}">
            ${FairyArt.fairy(f, 44)}
            <span>${s.foundFairy ? `${f.name} is free! Find the last goblin!` : `${f.name} is trapped! (${remaining} goblins left)`}</span>
          </div>
          <div class="fa-trapped-bubble">
            ${FairyArt.gem(f, 36)}
            <span>Hidden by Goblin #3!</span>
          </div>
        </div>
        <div class="fa-party-grid">${propsHtml}</div>
      </div>
      <div class="fa-key-hint-bar">
        ⌨️ Look for pointy green ears &amp; brown boots, then press that item's <b>first letter</b>!
      </div>
    `;

    this.stageEl.querySelectorAll('.fa-prop-card').forEach(el => {
      el.addEventListener('click', () => {
        this.handleDisguiseKey(el.getAttribute('data-key'));
      });
    });
  }

  handleDisguiseKey(rawKey) {
    const s = this.levelState;
    const k = rawKey.toUpperCase();
    const prop = s.props.find(p => p.key === k);
    if (!prop) return;

    if (prop.busted) {
      sound.playPop();
      return;
    }

    if (prop.isGoblin) {
      prop.busted = true;
      s.bustedCount += 1;
      s.wiggleKey = null;

      if (s.bustedCount === 2 && !s.foundFairy) {
        s.foundFairy = true;
        sound.playFairySparkle();
        s.toast = `✨ Busted! ${s.fairy.name} popped free! Bust the last disguised goblin for the ${s.fairy.gemName}!`;
        if (sound.isVoiceEnabled()) sound.speak(`Busted! ${s.fairy.name} is free! Find one more goblin!`);
        this.renderDisguiseLevel();
        return;
      }

      if (s.bustedCount >= 3) {
        s.toast = `🎉 You busted the last goblin and grabbed the ${s.fairy.gemName}!`;
        this.renderDisguiseLevel();
        this.setTimer(() => this.completeCurrentLevel(), 550);
        return;
      }

      sound.playGoblinGiggle();
      s.toast = `😜 Ha! Busted the goblin hiding in the ${prop.word}! Find the next one!`;
      this.renderDisguiseLevel();
    } else {
      prop.checked = true;
      s.wiggleKey = k;
      sound.playPop();
      s.toast = `😊 That's just a real ${prop.word}! Look closely for green ears or sneaky eyes!`;
      this.renderDisguiseLevel();
    }
  }

  /* ==========================================================
     MINI-GAME 4: PEEK-A-BOO MEADOW (MEANINGFUL LETTERS)
     ========================================================== */
  initPeekabooLevel(fairy) {
    const spots = this.shuffle(this.PEEKABOO_POOL).slice(0, 8);
    const roles = this.shuffle([
      'fairy', 'gem', 'goblin', 'goblin', 'friend', 'friend', 'friend', 'friend'
    ]);
    const friends = this.shuffle(this.WOODLAND_FRIENDS);
    let friendIdx = 0;

    const items = spots.map((spot, i) => ({
      ...spot,
      role: roles[i],
      friend: roles[i] === 'friend' ? friends[friendIdx++ % friends.length] : null,
      peeked: false
    }));

    this.levelState = {
      type: 'peekaboo',
      fairy,
      items,
      foundFairy: false,
      gemSpotRevealedEarly: false,
      toast: `Press a hiding spot's first letter to peek inside and find ${fairy.name}!`
    };
  }

  renderPeekabooLevel() {
    const s = this.levelState;
    const f = s.fairy;
    const obj = s.foundFairy
      ? `✨ ${f.name}'s magic dust made the ${f.gemName}'s spot glow! Press its letter!`
      : `🌼 Peek behind meadow spots to find ${f.name}!`;

    const gridHtml = s.items.map(it => {
      const shimmer = s.foundFairy && it.role === 'gem';
      let body = `<div class="fa-spot-emoji">${it.emoji}</div>${this.formatWordHighlight(it.word)}`;
      if (it.peeked) {
        if (it.role === 'fairy') {
          body = `<div class="fa-spot-reveal">${FairyArt.fairy(f, 52)}</div><div class="fa-spot-msg">Found ${f.name}!</div>`;
        } else if (it.role === 'gem' && s.foundFairy) {
          body = `<div class="fa-spot-reveal">${FairyArt.gem(f, 48)}</div><div class="fa-spot-msg">${f.gemName}!</div>`;
        } else if (it.role === 'gem' && !s.foundFairy) {
          body = `<div class="fa-spot-reveal">${FairyArt.gem(f, 42)}</div><div class="fa-spot-msg">❄️ Locked! Find ${f.name}!</div>`;
        } else if (it.role === 'goblin') {
          body = `<div class="fa-spot-reveal">${FairyArt.goblin('giggle', 46)}</div><div class="fa-spot-msg">Achoo! Run away!</div>`;
        } else {
          body = `<div class="fa-spot-reveal">${it.friend.emoji}</div><div class="fa-spot-msg">${it.friend.label}</div>`;
        }
      }
      return `
        <div class="fa-spot-card ${it.peeked && !(shimmer) ? 'peeked' : ''} ${shimmer ? 'shimmer-hint' : ''}"
          data-key="${it.key}">
          <span class="fa-keycap ${shimmer ? 'fa-keycap-colored' : ''}" style="${shimmer ? `background:${f.color}` : ''}">${it.key}</span>
          ${body}
        </div>
      `;
    }).join('');

    this.stageEl.innerHTML = `
      ${this.renderLevelHUD(f, 'peekaboo', obj)}
      <div class="fa-status-toast">${s.toast}</div>
      <div class="fa-meadow-grid">${gridHtml}</div>
      <div class="fa-key-hint-bar">
        ⌨️ Press the <b>first letter</b> of any hiding spot to peek inside!
      </div>
    `;

    this.stageEl.querySelectorAll('.fa-spot-card').forEach(el => {
      el.addEventListener('click', () => {
        this.handlePeekabooKey(el.getAttribute('data-key'));
      });
    });
  }

  handlePeekabooKey(rawKey) {
    const s = this.levelState;
    const k = rawKey.toUpperCase();
    const item = s.items.find(it => it.key === k);
    if (!item) return;

    // If Fairy is already found and player presses the shimmering Gem spot
    if (s.foundFairy && item.role === 'gem') {
      item.peeked = true;
      s.toast = `💎 You opened the ${item.word} and found the ${s.fairy.gemName}!`;
      this.renderPeekabooLevel();
      this.setTimer(() => this.completeCurrentLevel(), 450);
      return;
    }

    if (item.peeked) {
      sound.playPop();
      return;
    }

    item.peeked = true;

    if (item.role === 'fairy') {
      s.foundFairy = true;
      sound.playFairySparkle();
      const gemSpot = s.items.find(it => it.role === 'gem');
      s.toast = `🧚 Peek-a-boo! You found ${s.fairy.name}! She made the ${gemSpot.word} (${gemSpot.key}) glow!`;
      if (sound.isVoiceEnabled()) sound.speak(`Peek a boo! You found ${s.fairy.name}! Press ${gemSpot.key} for ${gemSpot.word}!`);
      this.renderPeekabooLevel();
    } else if (item.role === 'gem') {
      sound.playGem();
      s.toast = `❄️ Ooh! The ${s.fairy.gemName} is hiding in the ${item.word}! Find ${s.fairy.name} first to unlock it!`;
      this.renderPeekabooLevel();
    } else if (item.role === 'goblin') {
      sound.playGoblinGiggle();
      s.toast = `😜 A silly goblin popped out of the ${item.word} and ran off! Keep peeking!`;
      this.renderPeekabooLevel();
    } else {
      sound.playPop();
      s.toast = `${item.friend.emoji} In the ${item.word}: ${item.friend.label}`;
      this.renderPeekabooLevel();
    }
  }

  /* ==========================================================
     MINI-GAME 5: LILY PAD RIVER CROSSING (GOBLIN FOOTPRINTS + F/G ISLANDS)
     ========================================================== */
  initRiverLevel(fairy) {
    // 6 lily-pad columns; each column has 3 distinct random digits (1-9),
    // and ONE pad has muddy goblin footprints showing the safe path!
    // pos: 0=Start, 1=col0, 2=col1, 3=col2, 4=Fairy Island (press F),
    //      5=col3, 6=col4, 7=col5, 8=Gem Island (press G -> win!)
    const columns = [];
    for (let i = 0; i < 6; i++) {
      const nums = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      const target = nums[0];
      const pads = this.shuffle(nums);
      columns.push({ target, pads });
    }

    this.levelState = {
      type: 'river',
      fairy,
      columns,
      pos: 0,
      foundFairy: false,
      splashKey: null,
      toast: `Follow the goblin's muddy footprints! Press the number on the footprint lily pad!`
    };
  }

  getRiverActiveCol(pos) {
    if (pos === 0) return 0;
    if (pos === 1) return 1;
    if (pos === 2) return 2;
    if (pos === 4) return 3;
    if (pos === 5) return 4;
    if (pos === 6) return 5;
    return -1; // pos 3 = ready for Fairy Island (F), pos 7 = ready for Gem Island (G)
  }

  renderRiverLevel() {
    const s = this.levelState;
    const f = s.fairy;
    const activeCol = this.getRiverActiveCol(s.pos);
    const readyForFairyIsland = s.pos === 3;
    const readyForGemIsland = s.pos === 7;

    let obj = '';
    let hintHtml = '';
    if (readyForFairyIsland) {
      obj = `🏝️ Made it across! Press F to hop onto ${f.name}'s Fairy Island!`;
      hintHtml = `⌨️ Press <span class="fa-keycap fa-keycap-colored" style="background:${f.color}">F</span> (or <b>SPACE</b>) to hop onto <b>F</b>airy Island!`;
    } else if (readyForGemIsland) {
      obj = `💎 Almost there! Press G to hop onto the Gem Island!`;
      hintHtml = `⌨️ Press <span class="fa-keycap fa-keycap-colored" style="background:${f.color}">G</span> (or <b>SPACE</b>) to hop onto the <b>G</b>em Island!`;
    } else if (s.pos >= 8) {
      obj = `🎉 You reached Gem Island and found the ${f.gemName}!`;
      hintHtml = `✨ Hooray!!`;
    } else {
      obj = s.foundFairy
        ? `🐾 Follow the goblin footprints with ${f.name} to reach the ${f.gemName}!`
        : `🐾 Follow the goblin footprints across the lily pads to ${f.name}'s Island!`;
      hintHtml = `⌨️ Spot the muddy goblin footprints in the glowing column and press its number!`;
    }

    const colPosMap = [1, 2, 3, 5, 6, 7];

    const renderCol = (colIdx) => {
      const col = s.columns[colIdx];
      const standingPos = colPosMap[colIdx];
      const isActiveCol = activeCol === colIdx;
      const isPastCol = s.pos > standingPos;
      const padsHtml = col.pads.map(num => {
        const isFootprintPad = num === col.target;
        const isCurrentPad = s.pos === standingPos && isFootprintPad;
        const isSplash = isActiveCol && s.splashKey === num;
        return `
          <div class="fa-lily-pad ${isActiveCol ? 'active-col' : ''} ${isFootprintPad ? 'has-footprints' : ''} ${isCurrentPad ? 'current-pad' : ''} ${isPastCol && !isCurrentPad ? 'past-pad' : ''} ${isSplash ? 'splash' : ''}"
            data-col="${colIdx}" data-num="${num}">
            ${isCurrentPad
              ? `${FairyArt.hero(this.save.hero, 46)}${s.foundFairy ? `<span class="fa-follower-mini">${FairyArt.fairy(f, 34)}</span>` : ''}`
              : isFootprintPad
              ? `<span class="fa-pad-num-badge">${num}</span>${FairyArt.goblinFootprints()}`
              : `<span class="fa-pad-num">${num}</span>`
            }
          </div>
        `;
      }).join('');
      return `<div class="fa-river-col">${padsHtml}</div>`;
    };

    this.stageEl.innerHTML = `
      ${this.renderLevelHUD(f, 'river', obj)}
      <div class="fa-status-toast">${s.toast}</div>
      <div class="fa-river-scene">
        <div class="fa-river-bank">
          ${s.pos === 0 ? FairyArt.hero(this.save.hero, 58) : '<span style="font-size:2rem">🌷</span>'}
          <span style="font-family:var(--font-display);font-size:0.88rem;color:#14532d">Start</span>
        </div>
        ${renderCol(0)}
        ${renderCol(1)}
        ${renderCol(2)}
        <div class="fa-river-island ${readyForFairyIsland ? 'fa-island-ready' : ''}" id="fa-fairy-island">
          ${readyForFairyIsland ? `<span class="fa-keycap fa-keycap-colored" style="background:${f.color}">F</span>` : ''}
          ${s.pos === 4 ? FairyArt.hero(this.save.hero, 52) : ''}
          ${!s.foundFairy || s.pos === 4 ? FairyArt.fairy(f, 54) : '<span style="font-size:1.9rem">🌸</span>'}
          <span style="font-family:var(--font-display);font-size:0.86rem;color:#14532d">${f.name}'s Isle</span>
        </div>
        ${renderCol(3)}
        ${renderCol(4)}
        ${renderCol(5)}
        <div class="fa-river-bank ${readyForGemIsland ? 'fa-island-ready' : ''}" id="fa-gem-island">
          ${readyForGemIsland ? `<span class="fa-keycap fa-keycap-colored" style="background:${f.color}">G</span>` : ''}
          ${s.pos === 8 ? FairyArt.hero(this.save.hero, 52) : ''}
          ${FairyArt.gem(f, 52)}
          <span style="font-family:var(--font-display);font-size:0.86rem;color:#14532d">Gem Isle</span>
        </div>
      </div>
      <div class="fa-key-hint-bar">${hintHtml}</div>
    `;

    this.stageEl.querySelectorAll('.fa-lily-pad').forEach(el => {
      el.addEventListener('click', () => {
        const colIdx = parseInt(el.getAttribute('data-col'), 10);
        if (colIdx === activeCol) {
          this.handleRiverKey(el.getAttribute('data-num'));
        }
      });
    });

    const fairyIsle = document.getElementById('fa-fairy-island');
    if (fairyIsle) {
      fairyIsle.addEventListener('click', () => {
        if (s.pos === 3) this.handleRiverKey('F');
      });
    }

    const gemIsle = document.getElementById('fa-gem-island');
    if (gemIsle) {
      gemIsle.addEventListener('click', () => {
        if (s.pos === 7) this.handleRiverKey('G');
      });
    }
  }

  handleRiverKey(rawKey) {
    const s = this.levelState;
    const upper = rawKey.toUpperCase();

    // Explicit hop onto middle Fairy Island
    if (s.pos === 3) {
      if (upper === 'F' || rawKey === ' ' || rawKey === 'Enter') {
        s.pos = 4;
        s.foundFairy = true;
        s.splashKey = null;
        sound.playHop();
        sound.playFairySparkle();
        s.toast = `🧚 Hooray! ${s.fairy.name} hopped aboard! Follow the next goblin footprints across!`;
        if (sound.isVoiceEnabled()) sound.speak(`Yay! You hopped onto Fairy Island and found ${s.fairy.name}!`);
        this.renderRiverLevel();
      } else {
        sound.playBoop();
        s.toast = `🏝️ Press F (for Fairy) or SPACE to hop onto ${s.fairy.name}'s Island!`;
        this.renderRiverLevel();
      }
      return;
    }

    // Explicit hop onto final Gem Island
    if (s.pos === 7) {
      if (upper === 'G' || rawKey === ' ' || rawKey === 'Enter') {
        s.pos = 8;
        s.splashKey = null;
        sound.playHop();
        s.toast = `💎 You leaped onto Gem Island and grabbed the ${s.fairy.gemName}!`;
        this.renderRiverLevel();
        this.setTimer(() => this.completeCurrentLevel(), 380);
      } else {
        sound.playBoop();
        s.toast = `💎 Press G (for Gem) or SPACE to leap onto Gem Island!`;
        this.renderRiverLevel();
      }
      return;
    }

    // Normal lily pad hop in active column
    if (!/^[1-9]$/.test(rawKey)) return;
    const activeCol = this.getRiverActiveCol(s.pos);
    if (activeCol < 0) return;

    const num = parseInt(rawKey, 10);
    const col = s.columns[activeCol];

    if (num === col.target) {
      s.splashKey = null;
      s.pos += 1;
      sound.playHop();

      if (s.pos === 3) {
        s.toast = `🏝️ You reached the edge! Now press F to hop onto ${s.fairy.name}'s Fairy Island!`;
        if (sound.isVoiceEnabled()) sound.speak(`Press F to hop onto Fairy Island!`);
      } else if (s.pos === 7) {
        s.toast = `💎 One big leap left! Press G to jump onto Gem Island!`;
        if (sound.isVoiceEnabled()) sound.speak(`Press G to hop onto Gem Island!`);
      } else {
        s.toast = `🐾 Nice hop onto ${num}! Spot the next muddy goblin footprints!`;
      }
      this.renderRiverLevel();
    } else {
      s.splashKey = num;
      sound.playBoop();
      s.toast = `🐸 Ribbit! No footprints on ${num}—look for the muddy goblin footprints!`;
      this.renderRiverLevel();
    }
  }

  /* ==========================================================
     MINI-GAME 6: FROZEN WATERFALL MELT (MEANINGFUL LETTERS + G-E-M)
     ========================================================== */
  initIceLevel(fairy) {
    const blocks = this.shuffle(this.ICE_POOL).slice(0, 4).map(item => ({
      ...item,
      melted: false
    }));

    this.levelState = {
      type: 'ice',
      fairy,
      blocks,
      fairyMelted: false,
      gemProgress: 0, // 0 -> press G, 1 -> press E, 2 -> press M, 3 -> win!
      toast: `Press the first letter of each frozen picture to melt the ice blocks around ${fairy.name}!`
    };
  }

  renderIceLevel() {
    const s = this.levelState;
    const f = s.fairy;
    const allShieldsMelted = s.blocks.every(b => b.melted);

    if (!s.fairyMelted) {
      const obj = allShieldsMelted
        ? `🧚 All ice cleared! Press F to free ${f.name} the Fairy!`
        : `❄️ Melt the 4 ice blocks by pressing their starting letters!`;

      const blocksHtml = s.blocks.map(b => `
        <div class="fa-ice-block ${b.melted ? 'melted' : ''}" data-key="${b.key}">
          <span class="fa-keycap">${b.key}</span>
          <div style="font-size:2.6rem;line-height:1">${b.melted ? '💧' : b.emoji}</div>
          ${b.melted ? `<span class="fa-spot-msg">${b.word} melted!</span>` : this.formatWordHighlight(b.word)}
        </div>
      `).join('');

      const fairyBlockHtml = `
        <div class="fa-ice-block ${allShieldsMelted ? 'fairy-ready' : ''}" data-key="F">
          <span class="fa-keycap ${allShieldsMelted ? 'fa-keycap-colored' : ''}" style="${allShieldsMelted ? `background:${f.color}` : ''}">F</span>
          ${FairyArt.fairy(f, 52)}
          ${this.formatWordHighlight('Fairy')}
        </div>
      `;

      this.stageEl.innerHTML = `
        ${this.renderLevelHUD(f, 'ice', obj)}
        <div class="fa-status-toast">${s.toast}</div>
        <div class="fa-ice-scene">
          <div class="fa-ice-grid">${blocksHtml}${fairyBlockHtml}</div>
        </div>
        <div class="fa-key-hint-bar">
          ⌨️ Press each frozen picture's <b>first letter</b> to blast it with warm wand magic!
        </div>
      `;

      this.stageEl.querySelectorAll('.fa-ice-block').forEach(el => {
        el.addEventListener('click', () => {
          this.handleIceKey(el.getAttribute('data-key'));
        });
      });
    } else {
      const letters = ['G', 'E', 'M'];
      const nextLetter = letters[s.gemProgress] || 'M';
      const obj = `💎 Spell G-E-M to melt the Giant Crystal! Press ${nextLetter}!`;

      const runesHtml = letters.map((ch, idx) => {
        const done = idx < s.gemProgress;
        const next = idx === s.gemProgress;
        return `<div class="fa-rune-slot ${done ? 'done-rune' : ''} ${next ? 'next-rune' : ''}" data-key="${ch}">${ch}</div>`;
      }).join('');

      this.stageEl.innerHTML = `
        ${this.renderLevelHUD(f, 'ice', obj)}
        <div class="fa-status-toast">${s.toast}</div>
        <div class="fa-ice-scene">
          <div class="fa-crystal-box">
            <div class="fa-win-art-row">
              ${FairyArt.hero(this.save.hero, 56)}
              ${FairyArt.gem(f, 64)}
              ${FairyArt.fairy(f, 58)}
            </div>
            <div style="font-family:var(--font-display);font-size:1.15rem;color:#4338ca">
              Spell <b>G - E - M</b> to crack the Giant Ice Crystal!
            </div>
            <div class="fa-gem-runes">${runesHtml}</div>
          </div>
        </div>
        <div class="fa-key-hint-bar">
          ⌨️ Press <span class="fa-keycap fa-keycap-colored" style="background:${f.color}">${nextLetter}</span> to crack the ice crystal!
        </div>
      `;

      this.stageEl.querySelectorAll('.fa-rune-slot').forEach(el => {
        el.addEventListener('click', () => {
          this.handleIceKey(el.getAttribute('data-key'));
        });
      });
    }
  }

  handleIceKey(rawKey) {
    const s = this.levelState;
    const k = rawKey.toUpperCase();

    if (!s.fairyMelted) {
      const block = s.blocks.find(b => b.key === k && !b.melted);
      if (block) {
        block.melted = true;
        sound.playSnowPop();
        const allMelted = s.blocks.every(b => b.melted);
        s.toast = allMelted
          ? `☀️ Awesome! Now press F for Fairy to free ${s.fairy.name}!`
          : `☀️ Melted the ${block.word} ice block! Keep melting!`;
        if (allMelted && sound.isVoiceEnabled()) sound.speak(`Press F to free ${s.fairy.name} the fairy!`);
        this.renderIceLevel();
        return;
      }

      if (k === 'F') {
        const allMelted = s.blocks.every(b => b.melted);
        if (!allMelted) {
          sound.playBoop();
          s.toast = `❄️ Melt the other ice blocks around ${s.fairy.name} first!`;
          this.renderIceLevel();
          return;
        }
        s.fairyMelted = true;
        sound.playFairySparkle();
        s.toast = `🧚 ${s.fairy.name} is free! Now spell G - E - M to open the Giant Crystal!`;
        if (sound.isVoiceEnabled()) sound.speak(`${s.fairy.name} is free! Press G, E, M for Gem!`);
        this.renderIceLevel();
      }
    } else {
      const letters = ['G', 'E', 'M'];
      const expected = letters[s.gemProgress];
      if (k === expected) {
        s.gemProgress += 1;
        sound.playGem();
        if (s.gemProgress >= 3) {
          s.toast = `💥 Shattered! You freed the ${s.fairy.gemName}!`;
          this.renderIceLevel();
          this.setTimer(() => this.completeCurrentLevel(), 420);
        } else {
          s.toast = `✨ Crack! Next press ${letters[s.gemProgress]}!`;
          this.renderIceLevel();
        }
      } else if (letters.includes(k)) {
        sound.playBoop();
        s.toast = `❄️ Almost! Press ${expected} next to spell G-E-M!`;
        this.renderIceLevel();
      }
    }
  }

  /* ==========================================================
     MINI-GAME 7: ENCHANTED FAIRY MATCH (NUMBER KEYS 1–8)
     ========================================================== */
  initMatchLevel(fairy) {
    const chosen = this.shuffle(this.MATCH_ICONS).slice(0, 4);
    const deck = this.shuffle([...chosen, ...chosen]).map((icon, idx) => ({
      num: idx + 1,
      icon,
      flipped: false,
      matched: false
    }));

    this.levelState = {
      type: 'match',
      fairy,
      deck,
      openIndices: [],
      matches: 0,
      foundFairy: false,
      lockFlipBackTimer: null,
      hintPair: null,
      toast: `Press two number keys (1–8) to flip cards and find matching fairy pairs!`
    };
  }

  renderMatchLevel() {
    const s = this.levelState;
    const f = s.fairy;
    const obj = s.foundFairy
      ? `✨ ${f.name} is free! Match the last pairs (${s.matches}/4) for the ${f.gemName}!`
      : `🃏 Find 2 pairs (${s.matches}/2) to free ${f.name} from the silly goblin!`;

    const cardsHtml = s.deck.map((card, idx) => {
      const showFace = card.flipped || card.matched;
      const isHint = s.hintPair && s.hintPair.includes(idx) && !card.matched;
      return `
        <div class="fa-match-card ${card.flipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''} ${isHint ? 'hint-glow' : ''}"
          data-num="${card.num}">
          <span class="fa-card-num">${card.num}</span>
          ${showFace
            ? `<span class="fa-card-face">${card.icon}</span>`
            : `<span class="fa-card-back-star">✨</span>`
          }
        </div>
      `;
    }).join('');

    this.stageEl.innerHTML = `
      ${this.renderLevelHUD(f, 'match', obj)}
      <div class="fa-status-toast">${s.toast}</div>
      <div class="fa-match-wrap">
        <div class="fa-party-top">
          ${s.foundFairy
            ? `<div class="fa-trapped-bubble freed">${FairyArt.fairy(f, 44)}<span>${f.name} cheers you on!</span></div>`
            : `<div class="fa-trapped-bubble">${FairyArt.goblin('guard', 40)} ${FairyArt.fairy(f, 42)}<span>Match 2 pairs to bounce the goblin!</span></div>`
          }
          <div class="fa-trapped-bubble">${FairyArt.gem(f, 36)}<span>${s.matches}/4 Pairs</span></div>
        </div>
        <div class="fa-match-grid">${cardsHtml}</div>
      </div>
      <div class="fa-key-hint-bar">
        ⌨️ Press keys <b>1 – 8</b> to flip cards and find matching twins!
      </div>
    `;

    this.stageEl.querySelectorAll('.fa-match-card').forEach(el => {
      el.addEventListener('click', () => {
        this.handleMatchKey(el.getAttribute('data-num'));
      });
    });
  }

  handleMatchKey(rawKey) {
    const s = this.levelState;
    if (!/^[1-8]$/.test(rawKey)) return;
    const idx = parseInt(rawKey, 10) - 1;
    const card = s.deck[idx];
    if (!card || card.matched) return;

    // If 2 mismatched cards are currently showing, flip them back immediately on next key press
    if (s.openIndices.length === 2) {
      if (s.lockFlipBackTimer) {
        clearTimeout(s.lockFlipBackTimer);
        s.lockFlipBackTimer = null;
      }
      s.openIndices.forEach(i => { s.deck[i].flipped = false; });
      s.openIndices = [];
    }

    if (card.flipped) return;

    card.flipped = true;
    s.openIndices.push(idx);
    s.hintPair = null;
    sound.playPop();

    if (s.openIndices.length === 2) {
      const [i1, i2] = s.openIndices;
      const c1 = s.deck[i1];
      const c2 = s.deck[i2];
      if (c1.icon === c2.icon) {
        c1.matched = true;
        c2.matched = true;
        s.openIndices = [];
        s.matches += 1;

        if (s.matches === 2 && !s.foundFairy) {
          s.foundFairy = true;
          sound.playFairySparkle();
          s.toast = `🧚 Boing! The goblin tumbled away and ${s.fairy.name} is free! 2 more pairs for the Gem!`;
          if (sound.isVoiceEnabled()) sound.speak(`Match! ${s.fairy.name} is free!`);
        } else if (s.matches >= 4) {
          sound.playSuccess();
          s.toast = `🎉 All 4 pairs matched! Opening the ${s.fairy.gemName}!`;
          this.renderMatchLevel();
          this.setTimer(() => this.completeCurrentLevel(), 500);
          return;
        } else {
          sound.playSuccess();
          s.toast = `✨ Twin match! (${c1.icon} + ${c2.icon}) Keep going!`;
        }
        this.renderMatchLevel();
      } else {
        s.toast = `Try again! Remember where ${c1.icon} (#${c1.num}) and ${c2.icon} (#${c2.num}) are!`;
        this.renderMatchLevel();
        s.lockFlipBackTimer = this.setTimer(() => {
          c1.flipped = false;
          c2.flipped = false;
          s.openIndices = [];
          s.lockFlipBackTimer = null;
          this.renderMatchLevel();
        }, 950);
      }
    } else {
      s.toast = `Flipped #${card.num} (${card.icon}) — pick another number (1–8) to find its twin!`;
      this.renderMatchLevel();
    }
  }

  /* ==========================================================
     JACK FROST ICE CASTLE FINALE (ROYGBIV KEYS + SWEEPING RAINBOW BEAM)
     ========================================================== */
  startBoss() {
    this.clearTimers();
    this.view = 'boss';
    this.bossState = {
      phase: 'towers', // 'towers' -> 'rainbow' -> 'sweeping' -> 'won'
      blastedKeys: [],
      shootingKey: null,
      beamColor: null,
      jackMood: 'smug',
      jackHit: false,
      jackSpeech: 'Mwaha! This Ice Castle is MINE!',
      charge: 0,
      maxCharge: 5
    };
    this.renderTopGemStrip();
    this.renderBoss();
    if (sound.isVoiceEnabled()) {
      sound.speak('Press the rainbow fairy letters R, O, Y, G, B, I, V to blast Jack Frosts Ice Castle!');
    }
  }

  renderBoss() {
    const b = this.bossState;
    const sweeping = b.phase === 'sweeping';
    const defeated = b.phase === 'won';
    const castleBloomed = sweeping || defeated;

    const beamStyle = b.beamColor
      ? `background: radial-gradient(circle at 50% 45%, ${b.beamColor}bb 0%, transparent 72%);`
      : '';

    const rainbowBeamSvg = (b.phase === 'rainbow' && b.charge > 0)
      ? FairyArt.rainbowBeam(b.charge, b.maxCharge, false)
      : sweeping
      ? FairyArt.rainbowBeam(b.maxCharge, b.maxCharge, true)
      : '';

    let bottomControls = '';
    if (b.phase === 'towers') {
      const fairiesHtml = RAINBOW_FAIRIES.map(f => {
        const fired = b.blastedKeys.includes(f.key);
        const shooting = b.shootingKey === f.key;
        return `
          <div class="fa-boss-fairy-card ${fired ? 'fired' : ''} ${shooting ? 'shooting' : ''}"
            style="--bf-color:${f.color}" data-key="${f.key}">
            <span class="fa-keycap fa-keycap-colored" style="background:${f.color}">${f.key}</span>
            ${FairyArt.fairy(f, 48)}
            <div class="fa-boss-fairy-label">${f.colorName}<br>${f.name}</div>
          </div>
        `;
      }).join('');
      bottomControls = `<div class="fa-boss-fairies">${fairiesHtml}</div>`;
    } else if (b.phase === 'rainbow' || sweeping) {
      const pct = Math.round((b.charge / b.maxCharge) * 100);
      bottomControls = `
        <div class="fa-rainbow-charge-box">
          <div style="font-family:var(--font-display);font-size:1.18rem;color:#7e22ce">
            ${sweeping
              ? '🌈 RAINBOW POWER UNLEASHED!! Bye-bye, Jack Frost!!'
              : `🌈 All 7 Fairies linked hands! Charge the Giant Rainbow Beam! (${b.charge}/${b.maxCharge})`
            }
          </div>
          <div class="fa-charge-track">
            <div class="fa-charge-fill" style="width:${pct}%"></div>
          </div>
          ${sweeping ? '' : `
            <button class="fa-primary-btn fa-castle-btn" id="fa-boss-blast-btn">
              🌈 RAINBOW BLAST! <span class="fa-keycap">SPACE</span>
            </button>
          `}
        </div>
      `;
    } else {
      bottomControls = `
        <div class="fa-victory-card">
          <div class="fa-win-art-row">
            ${FairyArt.hero(this.save.hero, 64)}
            ${RAINBOW_FAIRIES.map(f => FairyArt.gem(f, 34)).join('')}
          </div>
          <div class="fa-victory-title">🌈 Hooray! Fairyland is Saved! 👑</div>
          <p style="font-weight:700;color:#475569;margin:0">
            ${this.heroName()} and all 7 Rainbow Fairies swept Jack Frost right out of the palace! (+10 ⭐)
          </p>
          <div class="fa-map-actions">
            <button class="fa-primary-btn" id="fa-play-again">🎲 Play a New Shuffled Adventure! <span class="fa-keycap">SPACE</span></button>
            <button class="fa-secondary-btn" id="fa-victory-map">🗺️ Back to Map</button>
          </div>
        </div>
      `;
    }

    const obj = b.phase === 'towers'
      ? `Press R, O, Y, G, B, I, V to blast all 7 ice towers! (${b.blastedKeys.length}/7)`
      : b.phase === 'rainbow'
      ? `Press SPACE to sweep Jack Frost away with the Rainbow Beam!`
      : sweeping
      ? `🌈 WHOOSH!! Rainbow Beam sweeping Jack Frost away!!`
      : `👑 Jack Frost is gone! The Fairy Palace is blooming!`;

    this.stageEl.innerHTML = `
      <div class="fa-level-hud" style="--fa-accent:#0284c7">
        <div class="fa-level-title">
          <span class="fa-level-badge">❄️ FINALE</span>
          <span class="fa-level-name">Jack Frost's Ice Castle</span>
        </div>
        <div class="fa-objective-pill">${obj}</div>
      </div>

      <div class="fa-boss-stage ${castleBloomed ? 'palace-won' : ''}">
        <div class="fa-boss-beam ${b.beamColor ? 'firing' : ''}" style="${beamStyle}"></div>

        <div class="fa-boss-arena">
          <div class="fa-boss-hero-slot">
            ${FairyArt.hero(this.save.hero, 74)}
          </div>
          <div class="fa-boss-castle-slot">
            ${FairyArt.iceCastle(b.blastedKeys, castleBloomed)}
          </div>
          <div class="fa-jack-slot">
            <div class="fa-jack-holder ${b.jackHit && !sweeping ? 'hit-shake' : ''} ${sweeping ? 'sweeping-away' : defeated ? 'blasted-off' : ''}">
              <div class="fa-jack-speech">${b.jackSpeech}</div>
              ${FairyArt.jackFrost(b.jackMood, 128)}
            </div>
          </div>
          ${rainbowBeamSvg}
        </div>

        ${bottomControls}
      </div>

      <div class="fa-key-hint-bar">
        ${b.phase === 'towers'
          ? '⌨️ Press <b>R · O · Y · G · B · I · V</b> (in any order!) to launch each Rainbow Fairy!'
          : b.phase === 'rainbow' || sweeping
          ? '⌨️ Tap <b>SPACEBAR</b> to grow the Giant Rainbow Beam and sweep Jack Frost off screen!'
          : '⌨️ Press <b>SPACEBAR</b> to start a brand-new shuffled fairy adventure!'
        }
      </div>
    `;

    if (b.phase === 'towers') {
      this.stageEl.querySelectorAll('.fa-boss-fairy-card').forEach(el => {
        el.addEventListener('click', () => {
          this.handleBossKey(el.getAttribute('data-key'));
        });
      });
    } else if (b.phase === 'rainbow') {
      const btn = document.getElementById('fa-boss-blast-btn');
      if (btn) btn.addEventListener('click', () => this.handleBossKey(' '));
    } else if (defeated) {
      const again = document.getElementById('fa-play-again');
      if (again) again.addEventListener('click', () => this.startNewRound(true));
      const mapBtn = document.getElementById('fa-victory-map');
      if (mapBtn) mapBtn.addEventListener('click', () => this.showMap());
    }
  }

  handleBossKey(rawKey) {
    const b = this.bossState;
    if (!b) return;

    if (b.phase === 'towers') {
      const k = rawKey.toUpperCase();
      const fairy = RAINBOW_FAIRIES.find(f => f.key === k);
      if (!fairy || b.blastedKeys.includes(k)) return;

      b.blastedKeys.push(k);
      b.shootingKey = k;
      b.beamColor = fairy.color;
      b.jackHit = true;

      const quips = [
        'Hey! Watch my icicles!',
        'Brrr—that sparkle is way too warm!',
        'Stop melting my snowmen!',
        'My frosty roof is turning into flowers!',
        'Whoa! Too many colors!',
        'Goblins! Do something!',
        'Uh oh... all 7 fairies?!'
      ];
      b.jackSpeech = quips[b.blastedKeys.length - 1] || 'Uh oh!';
      b.jackMood = b.blastedKeys.length >= 4 ? 'shiver' : 'shocked';

      sound.playRainbowBlast();
      this.renderBoss();

      this.setTimer(() => {
        b.shootingKey = null;
        b.beamColor = null;
        b.jackHit = false;
        if (b.blastedKeys.length >= 7) {
          b.phase = 'rainbow';
          b.jackSpeech = 'N-no! Not the Giant Rainbow Beam!';
          if (sound.isVoiceEnabled()) sound.speak('All 7 fairies ready! Press Spacebar to blast Jack Frost away!');
        }
        this.renderBoss();
      }, 460);
    } else if (b.phase === 'rainbow') {
      if (rawKey !== ' ' && rawKey !== 'Enter') return;
      b.charge += 1;
      b.beamColor = RAINBOW_FAIRIES[(b.charge - 1) % 7].color;
      b.jackHit = true;
      sound.playFairySparkle();

      if (b.charge >= b.maxCharge) {
        b.phase = 'sweeping';
        b.jackMood = 'defeated';
        b.jackSpeech = 'Brrrr! I’ll be baaaack!';
        this.save.roundsWon += 1;
        this.persistSave();
        updateStars(10);
        sound.playRainbowBlast();
        this.setTimer(() => sound.playFanfare(), 260);
        showBanner('Rainbow Blast!! 🌈👑');
        if (sound.isVoiceEnabled()) {
          sound.speak('Hooray! You blasted Jack Frost right out of the castle and saved Fairyland!');
        }
        this.renderBoss();

        // Let the sweeping rainbow beam launch Jack Frost off screen before showing the victory card
        this.setTimer(() => {
          b.phase = 'won';
          b.beamColor = null;
          b.jackHit = false;
          this.renderBoss();
        }, 1050);
      } else {
        b.jackSpeech = ['W-whoa!', 'It’s getting closer!', 'My ice crown!', 'Brrrr! Too bright!'][b.charge - 1] || 'Whoa!';
        this.renderBoss();
        this.setTimer(() => {
          b.beamColor = null;
          b.jackHit = false;
          this.renderBoss();
        }, 280);
      }
    } else if (b.phase === 'won') {
      if (rawKey === ' ' || rawKey === 'Enter') {
        this.startNewRound(true);
      }
    }
  }

  /* ==========================================================
     UNIVERSAL KEYBOARD DISPATCHER
     ========================================================== */
  handleKeyPress(key) {
    if (!this.active) return;

    if (this.view === 'map') {
      if (key === ' ' || key === 'Enter') {
        if (this.allSevenDone()) {
          sound.playRainbowBlast();
          this.startBoss();
        } else {
          sound.playPop();
          this.startLevel(this.nextUnfinishedIdx());
        }
        return;
      }
      const upper = key.toUpperCase();
      if (upper === 'J' && this.allSevenDone()) {
        sound.playRainbowBlast();
        this.startBoss();
        return;
      }
      const fIdx = RAINBOW_FAIRIES.findIndex(f => f.key === upper);
      if (fIdx !== -1) {
        sound.playPop();
        this.startLevel(fIdx);
      }
      return;
    }

    if (this.view === 'levelWin') {
      if (key === ' ' || key === 'Enter') {
        if (this.allSevenDone()) {
          sound.playRainbowBlast();
          this.startBoss();
        } else {
          sound.playPop();
          this.startLevel(this.nextUnfinishedIdx());
        }
      } else if (key === 'Escape') {
        this.showMap();
      }
      return;
    }

    if (this.view === 'boss') {
      this.handleBossKey(key);
      return;
    }

    if (this.view === 'level' && this.levelState) {
      if (key === 'Escape') {
        this.showMap();
        return;
      }
      const t = this.levelState.type;
      if (t === 'maze') this.handleMazeMove(key);
      else if (t === 'ladder') this.handleLadderMove(key);
      else if (t === 'disguise') this.handleDisguiseKey(key);
      else if (t === 'peekaboo') this.handlePeekabooKey(key);
      else if (t === 'river') this.handleRiverKey(key);
      else if (t === 'ice') this.handleIceKey(key);
      else if (t === 'match') this.handleMatchKey(key);
    }
  }
}

const fairiesGame = new RainbowFairyAdventure();
