// ================================================================
//  Mis Juegos — Central launcher for all CodersPlug games
// ================================================================

const VERSION = '1.6';
const PLAY_STORAGE_KEY = 'phaserlab_daily_plays'; // shared across all CodersPlug games (same origin)
const MAX_PLAYS_PER_DAY = 5;

// Every tile opens its game's live URL in a new tab. Each game independently
// records against the shared daily-play counter when the player actually
// presses that game's own Play button — the hub only displays remaining plays.
const GAMES = [
  { id: 'gardenDefense', name: 'Garden Defense',  icon: '♚', url: 'https://codersplug.github.io/GardenDefense/',  bg: 'linear-gradient(160deg, #b8f0d8, #6ecf8a)' },
  { id: 'phaserLab',     name: 'Star Sprint',     icon: '♙', url: 'https://codersplug.github.io/PhaserLab/',     bg: 'linear-gradient(160deg, #7aa8ea, #3a6bbf)' },
  { id: 'knightHop',     name: 'Pink Knight Hop', icon: '♞',  url: 'https://codersplug.github.io/KnightHop/',     bg: 'linear-gradient(160deg, #f8b4e8, #c878d8)' },
  { id: 'caminoAReina',  name: 'Camino a Reina',  icon: '♛',  url: 'https://codersplug.github.io/CaminoAReina/',  bg: 'linear-gradient(160deg, #fff3d9, #dba85e)' },
  { id: 'tapChess',      name: 'Tap Chess',       icon: '✨', url: 'https://codersplug.github.io/TapChess/',      bg: 'linear-gradient(160deg, #7b6a9e, #2d1b4e)' },
  { id: 'miAvatar',      name: 'Mi Avatar',       icon: '👧', url: 'https://codersplug.github.io/CrackDelBarrio/',bg: 'linear-gradient(160deg, #9b8cff, #5b4fc7)' },
  { id: 'marioColor',    name: 'Pinta Héroes',    icon: '🎨', url: 'https://codersplug.github.io/MarioColor/',    bg: 'linear-gradient(160deg, #5eb3f5, #1a3a6e)' },
];

const DailyPlays = {
  today() { return new Date().toISOString().slice(0, 10); },
  load() {
    const empty = { date: this.today(), count: 0, versions: {} };
    try {
      const raw = localStorage.getItem(PLAY_STORAGE_KEY);
      if (!raw) return empty;
      const data = JSON.parse(raw);
      if (data.date !== this.today()) return { date: this.today(), count: 0, versions: data.versions || {} };
      return data;
    } catch (_) { return empty; }
  },
  remaining() { return Math.max(0, MAX_PLAYS_PER_DAY - this.load().count); },
  reset() { localStorage.removeItem(PLAY_STORAGE_KEY); },
};

function renderPlaysRow(remaining) {
  const row = document.getElementById('plays-row');
  row.innerHTML = '';
  for (let i = 0; i < MAX_PLAYS_PER_DAY; i++) {
    const span = document.createElement('span');
    span.className = 'star' + (i < remaining ? '' : ' empty');
    span.textContent = i < remaining ? '⭐' : '☆';
    row.appendChild(span);
  }
}

function renderGrid(remaining) {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';
  const locked = remaining <= 0;

  GAMES.forEach(game => {
    const tile = document.createElement('div');
    tile.className = 'tile' + (locked ? ' locked' : '');
    tile.style.background = game.bg;

    const icon = document.createElement('div');
    icon.className = 'icon';
    icon.textContent = game.icon;
    tile.appendChild(icon);

    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = game.name;
    tile.appendChild(name);

    if (locked) {
      const badge = document.createElement('div');
      badge.className = 'lock-badge';
      badge.textContent = '🌙';
      tile.appendChild(badge);
    }

    tile.addEventListener('click', () => {
      if (locked) { showLimitOverlay(); return; }
      window.open(game.url, '_blank');
    });

    grid.appendChild(tile);
  });
}

function showLimitOverlay() {
  document.getElementById('limit-overlay').classList.remove('hidden');
}
function hideLimitOverlay() {
  document.getElementById('limit-overlay').classList.add('hidden');
}

function refresh() {
  const remaining = DailyPlays.remaining();
  renderPlaysRow(remaining);
  renderGrid(remaining);
  if (remaining <= 0) showLimitOverlay(); else hideLimitOverlay();
}

function setupParentReset() {
  let holdTimer = null;
  const arm = (el) => {
    el.addEventListener('pointerdown', () => {
      holdTimer = setTimeout(() => { DailyPlays.reset(); refresh(); }, 3000);
    });
    ['pointerup', 'pointerout', 'pointercancel'].forEach(evt =>
      el.addEventListener(evt, () => { if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; } })
    );
  };
  arm(document.getElementById('version-label'));
  arm(document.getElementById('moon'));
}

document.getElementById('version-label').textContent = 'v' + VERSION;
setupParentReset();
refresh();

// Refresh automatically if the player comes back from a game tab
// (daily count may have changed while this tab was in the background).
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
