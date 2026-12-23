/* ==========================================================
   2. APP STATE & GLOBAL UI
   ========================================================== */
const state = {
  stars: parseInt(localStorage.getItem('kid_arcade_stars') || '0', 10),
  currentGame: null, // active game id or null (menu)
  activeCategory: null // 'classic', 'halloween', 'christmas', or null (3-tile hub)
};

const CATEGORY_META = {
  classic: {
    title: '🎈 Classic Games',
    subtitle: 'Everyday favorites for letters, numbers, reading & fun!'
  },
  halloween: {
    title: '🎃 Halloween Games',
    subtitle: 'Spooky-cute pumpkin carving and trick-or-treating!'
  },
  christmas: {
    title: '🎄 Christmas Games',
    subtitle: 'Festive holiday games with presents, the Grinch, Santa & snowmen!'
  },
  fairies: {
    title: '🌈 Fairy Adventures',
    subtitle: 'Join Kirsty & Rachel to rescue the 7 Rainbow Fairies and stop Jack Frost!'
  }
};

const GAME_CATEGORY = {
  bubbles: 'classic',
  math: 'classic',
  suds: 'classic',
  map: 'classic',
  connect: 'classic',
  phonics: 'classic',
  caterpillar: 'classic',
  sight: 'classic',
  carver: 'halloween',
  treat: 'halloween',
  presents: 'christmas',
  grinch: 'christmas',
  tree: 'christmas',
  chimney: 'christmas',
  snowman: 'christmas',
  cookies: 'christmas',
  reindeer: 'christmas',
  fairies: 'fairies'
};

const dom = {
  starCount: document.getElementById('star-count'),
  audioToggle: document.getElementById('audio-toggle'),
  audioIcon: document.getElementById('audio-icon'),
  audioLabel: document.getElementById('audio-label'),
  fullscreenToggle: document.getElementById('fullscreen-toggle'),
  brandHome: document.getElementById('brand-home'),
  menuScreen: document.getElementById('menu-screen'),
  categoryHub: document.getElementById('category-hub'),
  categoryGamesView: document.getElementById('category-games-view'),
  categoryViewTitle: document.getElementById('category-view-title'),
  categoryViewSubtitle: document.getElementById('category-view-subtitle'),
  categoryTabs: document.querySelectorAll('.category-tab'),
  categoryGameCards: document.querySelectorAll('#category-game-cards .game-card'),
  bubblesGame: document.getElementById('bubbles-game'),
  mathGame: document.getElementById('math-game'),
  sudsGame: document.getElementById('suds-game'),
  mapGame: document.getElementById('map-game'),
  connectGame: document.getElementById('connect-game'),
  phonicsGame: document.getElementById('phonics-game'),
  caterpillarGame: document.getElementById('caterpillar-game'),
  sightGame: document.getElementById('sight-game'),
  carverGame: document.getElementById('carver-game'),
  treatGame: document.getElementById('treat-game'),
  presentsGame: document.getElementById('presents-game'),
  grinchGame: document.getElementById('grinch-game'),
  treeGame: document.getElementById('tree-game'),
  chimneyGame: document.getElementById('chimney-game'),
  snowmanGame: document.getElementById('snowman-game'),
  cookiesGame: document.getElementById('cookies-game'),
  reindeerGame: document.getElementById('reindeer-game'),
  fairiesGame: document.getElementById('fairies-game'),
  puzzleMenu: document.getElementById('puzzle-menu'),
  sudokuGame: document.getElementById('sudoku-game'),
  modeToggle: document.getElementById('mode-toggle'),
  modeIcon: document.getElementById('mode-icon'),
  modeLabel: document.getElementById('mode-label'),
  brandIcon: document.getElementById('brand-icon'),
  brandText: document.getElementById('brand-text'),
  feedbackBanner: document.getElementById('feedback-banner')
};

const PUZZLE_VIEWS = ['puzzles', 'sudoku'];
function isPuzzleView(view) {
  return PUZZLE_VIEWS.includes(view);
}

function renderMenuCategory() {
  const cat = state.activeCategory;
  if (!cat || !CATEGORY_META[cat]) {
    dom.categoryHub.style.display = 'flex';
    dom.categoryGamesView.style.display = 'none';
    return;
  }

  dom.categoryHub.style.display = 'none';
  dom.categoryGamesView.style.display = 'flex';
  dom.categoryViewTitle.textContent = CATEGORY_META[cat].title;
  dom.categoryViewSubtitle.textContent = CATEGORY_META[cat].subtitle;

  dom.categoryTabs.forEach(tab => {
    tab.classList.toggle('active', tab.getAttribute('data-cat') === cat);
  });

  dom.categoryGameCards.forEach(card => {
    const match = card.getAttribute('data-category') === cat;
    card.style.display = match ? 'flex' : 'none';
  });
}

function openCategory(cat) {
  state.activeCategory = cat;
  switchView(null);
}

function updateAudioButtonUI() {
  const current = SOUND_MODES.find(m => m.id === sound.mode) || SOUND_MODES[0];
  dom.audioIcon.textContent = current.icon;
  dom.audioLabel.textContent = current.label;
  dom.audioToggle.title = current.title;
}
updateAudioButtonUI();

function updateStars(increment = 0) {
  state.stars += increment;
  dom.starCount.textContent = state.stars;
  localStorage.setItem('kid_arcade_stars', state.stars);
}
updateStars(0);

function showBanner(message = "Great Job! ⭐") {
  dom.feedbackBanner.textContent = message;
  dom.feedbackBanner.classList.add('show');
  setTimeout(() => {
    dom.feedbackBanner.classList.remove('show');
  }, 700);
}

function switchView(game) {
  // Clean up any running games first
  bubbleGame.stop();
  mathGame.stop();
  sudsGame.stop();
  mapGame.stop();
  connectGame.stop();
  phonicsGame.stop();
  caterpillarGame.stop();
  sightGame.stop();
  carverGame.stop();
  treatGame.stop();
  presentsGame.stop();
  grinchGame.stop();
  treeGame.stop();
  chimneyGame.stop();
  snowmanGame.stop();
  cookiesGame.stop();
  reindeerGame.stop();
  fairiesGame.stop();
  sudokuGame.stop();

  state.currentGame = game;
  if (game && GAME_CATEGORY[game]) {
    state.activeCategory = GAME_CATEGORY[game];
  }

  dom.menuScreen.style.display = 'none';
  dom.bubblesGame.style.display = 'none';
  dom.mathGame.style.display = 'none';
  dom.sudsGame.style.display = 'none';
  dom.mapGame.style.display = 'none';
  dom.connectGame.style.display = 'none';
  dom.phonicsGame.style.display = 'none';
  dom.caterpillarGame.style.display = 'none';
  dom.sightGame.style.display = 'none';
  dom.carverGame.style.display = 'none';
  dom.treatGame.style.display = 'none';
  dom.presentsGame.style.display = 'none';
  dom.grinchGame.style.display = 'none';
  dom.treeGame.style.display = 'none';
  dom.chimneyGame.style.display = 'none';
  dom.snowmanGame.style.display = 'none';
  dom.cookiesGame.style.display = 'none';
  dom.reindeerGame.style.display = 'none';
  dom.fairiesGame.style.display = 'none';
  dom.puzzleMenu.style.display = 'none';
  dom.sudokuGame.style.display = 'none';

  updateModeUI(isPuzzleView(game));
  document.body.classList.toggle('fairies-wide', game === 'fairies');

  if (game === 'bubbles') {
    dom.bubblesGame.style.display = 'flex';
    bubbleGame.start();
  } else if (game === 'math') {
    dom.mathGame.style.display = 'flex';
    mathGame.start();
  } else if (game === 'suds') {
    dom.sudsGame.style.display = 'flex';
    sudsGame.start();
  } else if (game === 'map') {
    dom.mapGame.style.display = 'flex';
    mapGame.start();
  } else if (game === 'connect') {
    dom.connectGame.style.display = 'flex';
    connectGame.start();
  } else if (game === 'phonics') {
    dom.phonicsGame.style.display = 'flex';
    phonicsGame.start();
  } else if (game === 'caterpillar') {
    dom.caterpillarGame.style.display = 'flex';
    caterpillarGame.start();
  } else if (game === 'sight') {
    dom.sightGame.style.display = 'flex';
    sightGame.start();
  } else if (game === 'carver') {
    dom.carverGame.style.display = 'flex';
    carverGame.start();
  } else if (game === 'treat') {
    dom.treatGame.style.display = 'flex';
    treatGame.start();
  } else if (game === 'presents') {
    dom.presentsGame.style.display = 'flex';
    presentsGame.start();
  } else if (game === 'grinch') {
    dom.grinchGame.style.display = 'flex';
    grinchGame.start();
  } else if (game === 'tree') {
    dom.treeGame.style.display = 'flex';
    treeGame.start();
  } else if (game === 'chimney') {
    dom.chimneyGame.style.display = 'flex';
    chimneyGame.start();
  } else if (game === 'snowman') {
    dom.snowmanGame.style.display = 'flex';
    snowmanGame.start();
  } else if (game === 'cookies') {
    dom.cookiesGame.style.display = 'flex';
    cookiesGame.start();
  } else if (game === 'reindeer') {
    dom.reindeerGame.style.display = 'flex';
    reindeerGame.start();
  } else if (game === 'fairies') {
    dom.fairiesGame.style.display = 'flex';
    fairiesGame.start();
  } else if (game === 'puzzles') {
    dom.puzzleMenu.style.display = 'flex';
    renderPuzzleMenu();
  } else if (game === 'sudoku') {
    dom.sudokuGame.style.display = 'flex';
    sudokuGame.start();
  } else {
    dom.menuScreen.style.display = 'flex';
    renderMenuCategory();
  }
}

/* ---------- Kids Arcade <-> Puzzle Room mode ---------- */
function updateModeUI(puzzleMode) {
  document.body.classList.toggle('puzzle-mode', puzzleMode);
  dom.brandIcon.textContent = puzzleMode ? '🧩' : '🎈';
  dom.brandText.textContent = puzzleMode ? 'Puzzle Room' : 'Kids Arcade';
  dom.modeIcon.textContent = puzzleMode ? '🎈' : '🧩';
  dom.modeLabel.textContent = puzzleMode ? 'Kids Arcade' : 'Puzzles';
  dom.modeToggle.title = puzzleMode ? 'Back to the Kids Arcade' : 'Switch to Puzzle Games';
  document.title = puzzleMode ? 'Puzzle Room' : 'Kids Fun Learning Arcade';

  // Keep a bookmarkable URL for grown-ups (#puzzles), without cluttering history
  const hash = puzzleMode ? `#${state.currentGame}` : '';
  if (location.hash !== hash) {
    history.replaceState(null, '', location.pathname + location.search + hash);
  }
}

function renderPuzzleMenu() {
  const today = SudokuEngine.todayKey();
  const s = sudokuGame.getStatus(today);
  const dayName = SudokuEngine.keyToDate(today).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
  document.getElementById('sudoku-card-desc').textContent = `${dayName} · ${s.label}`;
  const statusEl = document.getElementById('sudoku-card-status');
  const btn = document.getElementById('sudoku-card-btn');
  if (s.completed) {
    statusEl.textContent = `✅ Solved in ${sudokuGame.formatTime(s.elapsed)}`;
    statusEl.className = 'sudoku-card-status done';
    btn.textContent = 'View Puzzle';
  } else if (s.started) {
    statusEl.textContent = `⏱️ In progress · ${sudokuGame.formatTime(s.elapsed)}`;
    statusEl.className = 'sudoku-card-status started';
    btn.textContent = 'Continue';
  } else {
    statusEl.textContent = '';
    statusEl.className = 'sudoku-card-status';
    btn.textContent = "Play Today's Puzzle";
  }
}

dom.modeToggle.addEventListener('click', () => {
  if (isPuzzleView(state.currentGame)) {
    state.activeCategory = null;
    switchView(null);
  } else {
    switchView('puzzles');
  }
});

// Audio toggle cycles: FX Only -> Voice & FX -> Muted -> FX Only
dom.audioToggle.addEventListener('click', () => {
  const idx = SOUND_MODES.findIndex(m => m.id === sound.mode);
  const nextMode = SOUND_MODES[(idx + 1) % SOUND_MODES.length].id;
  sound.setMode(nextMode);
  updateAudioButtonUI();
  if (nextMode === 'fx' || nextMode === 'voice') {
    sound.playPop(); // preview feedback
  }
});

// Fullscreen toggle
dom.fullscreenToggle.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
});

// Category Hub & Category Tab navigation
document.getElementById('select-cat-classic').addEventListener('click', () => openCategory('classic'));
document.getElementById('select-cat-halloween').addEventListener('click', () => openCategory('halloween'));
document.getElementById('select-cat-christmas').addEventListener('click', () => openCategory('christmas'));
document.getElementById('select-cat-fairies').addEventListener('click', () => openCategory('fairies'));
document.getElementById('back-to-categories').addEventListener('click', () => openCategory(null));

dom.categoryTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    openCategory(tab.getAttribute('data-cat'));
  });
});

// Navigation buttons
document.getElementById('select-bubbles').addEventListener('click', () => switchView('bubbles'));
document.getElementById('select-math').addEventListener('click', () => switchView('math'));
document.getElementById('select-suds').addEventListener('click', () => switchView('suds'));
document.getElementById('select-map').addEventListener('click', () => switchView('map'));
document.getElementById('select-connect').addEventListener('click', () => switchView('connect'));
document.getElementById('select-phonics').addEventListener('click', () => switchView('phonics'));
document.getElementById('select-caterpillar').addEventListener('click', () => switchView('caterpillar'));
document.getElementById('select-sight').addEventListener('click', () => switchView('sight'));
document.getElementById('select-carver').addEventListener('click', () => switchView('carver'));
document.getElementById('select-treat').addEventListener('click', () => switchView('treat'));
document.getElementById('select-presents').addEventListener('click', () => switchView('presents'));
document.getElementById('select-grinch').addEventListener('click', () => switchView('grinch'));
document.getElementById('select-tree').addEventListener('click', () => switchView('tree'));
document.getElementById('select-chimney').addEventListener('click', () => switchView('chimney'));
document.getElementById('select-snowman').addEventListener('click', () => switchView('snowman'));
document.getElementById('select-cookies').addEventListener('click', () => switchView('cookies'));
document.getElementById('select-reindeer').addEventListener('click', () => switchView('reindeer'));
document.getElementById('select-fairies').addEventListener('click', () => switchView('fairies'));

document.getElementById('back-from-bubbles').addEventListener('click', () => switchView(null));
document.getElementById('back-from-math').addEventListener('click', () => switchView(null));
document.getElementById('back-from-suds').addEventListener('click', () => switchView(null));
document.getElementById('back-from-map').addEventListener('click', () => switchView(null));
document.getElementById('back-from-connect').addEventListener('click', () => switchView(null));
document.getElementById('back-from-phonics').addEventListener('click', () => switchView(null));
document.getElementById('back-from-caterpillar').addEventListener('click', () => switchView(null));
document.getElementById('back-from-sight').addEventListener('click', () => switchView(null));
document.getElementById('back-from-carver').addEventListener('click', () => switchView(null));
document.getElementById('back-from-treat').addEventListener('click', () => switchView(null));
document.getElementById('back-from-presents').addEventListener('click', () => switchView(null));
document.getElementById('back-from-grinch').addEventListener('click', () => switchView(null));
document.getElementById('back-from-tree').addEventListener('click', () => switchView(null));
document.getElementById('back-from-chimney').addEventListener('click', () => switchView(null));
document.getElementById('back-from-snowman').addEventListener('click', () => switchView(null));
document.getElementById('back-from-cookies').addEventListener('click', () => switchView(null));
document.getElementById('back-from-reindeer').addEventListener('click', () => switchView(null));
document.getElementById('back-from-fairies').addEventListener('click', () => switchView(null));

dom.brandHome.addEventListener('click', () => {
  if (isPuzzleView(state.currentGame)) {
    switchView('puzzles');
  } else {
    state.activeCategory = null;
    switchView(null);
  }
});

// Puzzle Room navigation
document.getElementById('select-sudoku').addEventListener('click', () => switchView('sudoku'));
document.getElementById('back-from-sudoku').addEventListener('click', () => switchView('puzzles'));


/* ==========================================================
   8. UNIVERSAL KEYBOARD LISTENER
   ========================================================== */
window.addEventListener('keydown', (e) => {
  // Prevent browser default on space or arrow keys if pressed
  if (e.key === ' ' || e.key.startsWith('Arrow')) {
    e.preventDefault();
  }

  if (state.currentGame === 'bubbles') {
    bubbleGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'math') {
    mathGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'suds') {
    sudsGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'map') {
    mapGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'connect') {
    connectGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'phonics') {
    phonicsGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'caterpillar') {
    caterpillarGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'carver') {
    carverGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'treat') {
    treatGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'presents') {
    presentsGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'grinch') {
    grinchGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'tree') {
    treeGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'chimney') {
    chimneyGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'snowman') {
    snowmanGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'cookies') {
    cookiesGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'reindeer') {
    reindeerGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'fairies') {
    fairiesGame.handleKeyPress(e.key);
  } else if (state.currentGame === 'sudoku') {
    sudokuGame.handleKeyDown(e);
  }
});

// Deep-link directly to any game or category if specified in the URL hash
const initialHash = location.hash.replace('#', '');
const validGames = [
  'bubbles', 'math', 'suds', 'map', 'connect', 'phonics', 'caterpillar', 'sight',
  'carver', 'treat',
  'presents', 'grinch', 'tree', 'chimney', 'snowman', 'cookies', 'reindeer',
  'fairies',
  'puzzles', 'sudoku'
];
if (CATEGORY_META[initialHash]) {
  openCategory(initialHash);
} else if (validGames.includes(initialHash)) {
  switchView(initialHash);
} else {
  renderMenuCategory();
}
