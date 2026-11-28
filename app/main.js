// Boot, routing and the event wiring — the only module index.html loads up front.
//
// Everything that knows about deals arrives through import() after the shell has painted: the data file, the
// filter maths, the markup builders and the detail view. A first load therefore costs one HTML file, one
// stylesheet and the two small state modules, and the list fills in a moment later. That split is also why the
// files can stay separated by job — the weight of the data file is never paid for by someone who only wants the
// shell.

import { EMPTY_QUERY, isPristine, toHash, readHash } from './query.js';

const finder = document.getElementById('finder');
const detailBox = document.getElementById('detail');
const boardBox = document.getElementById('board');
const results = document.getElementById('results');

const query = { ...EMPTY_QUERY };
let currentRoute = 'list';
let api = null;
document.getElementById('filter-fields').hidden = true;

function applyHash({ keepScroll = false } = {}) {
  const scroll = window.scrollY;
  const next = toHash(query);
  if (location.hash !== next) {
    history.replaceState(null, '', next);
    if (keepScroll) window.scrollTo(0, scroll);
  }
}

// ---------------------------------------------------------------- controls

const escAttr = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function fillSelect(id, options, value) {
  document.getElementById(id).innerHTML = options
    .map(
      ([optionValue, label]) =>
        `<option value="${escAttr(optionValue)}"${optionValue === value ? ' selected' : ''}>${escAttr(label)}</option>`,
    )
    .join('');
}

function buildControls() {
  const { categories, stores } = api.facets(api.deals);

  fillSelect(
    'cat',
    [['all', `All categories (${api.deals.length})`], ...categories.map(([c, n]) => [c, `${c} (${n})`])],
    query.category,
  );
  fillSelect(
    'store',
    [['all', `All stores (${stores.length})`], ...stores.map(([s, n]) => [s, `${s} (${n})`])],
    query.store,
  );
  fillSelect('cut', api.CUTS.map((c) => [c.id, c.label]), query.cut);
  fillSelect('sort', api.SORTS.map((s) => [s.id, s.label]), query.sort);
}

function syncControls() {
  document.getElementById('q').value = query.q;
  document.getElementById('cat').value = query.category;
  document.getElementById('store').value = query.store;
  document.getElementById('cut').value = query.cut;
  document.getElementById('sort').value = query.sort;
}

// ---------------------------------------------------------------- render

function renderList() {
  const visible = api.select(api.deals, query);
  api.renderStats(api.deals, document.getElementById('stats'));
  api.renderBands(api.deals, query, document.getElementById('bands'));
  api.renderCards(visible, query, results);
  api.renderMeta(visible, api.deals.length, query, api.activeFilters(query));
  syncControls();
}

function showRoute(route) {
  currentRoute = route.route;
  finder.hidden = route.route !== 'list';
  detailBox.hidden = route.route !== 'deal';
  boardBox.hidden = route.route !== 'board';
  window.scrollTo(0, 0);

  if (route.route === 'list') {
    if (route.query) Object.assign(query, route.query);
    renderList();
  } else if (route.route === 'deal') {
    api.mountDetail(api.deals, route.id, detailBox);
  } else {
    boardBox.innerHTML = api.renderBoard(api.deals);
  }
  document.documentElement.dataset.route = route.route;
  // The screenshot tool waits on this flag rather than on a fixed delay, so a captured frame is always a fully
  // rendered one.
  window.__shotReady = true;
}

// ---------------------------------------------------------------- events

function setQuery(patch) {
  const scroll = window.scrollY;
  Object.assign(query, patch);
  applyHash();
  renderList();
  window.scrollTo(0, scroll);
}

function resetAll() {
  Object.assign(query, EMPTY_QUERY);
  applyHash();
  renderList();
}

document.addEventListener('input', (event) => {
  if (event.target.id === 'q') setQuery({ q: event.target.value });
});

document.addEventListener('change', (event) => {
  const id = event.target.id;
  if (id === 'cat') setQuery({ category: event.target.value });
  else if (id === 'store') setQuery({ store: event.target.value });
  else if (id === 'cut') setQuery({ cut: event.target.value });
  else if (id === 'sort') setQuery({ sort: event.target.value });
});

document.addEventListener('click', (event) => {
  const toggle = event.target.closest('#filters-toggle');
  if (toggle) {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    document.getElementById('filter-fields').hidden = !open;
    return;
  }

  const band = event.target.closest('[data-verdict]');
  if (band) {
    const id = band.dataset.verdict;
    setQuery({ verdict: query.verdict === id ? 'all' : id });
    return;
  }

  const chip = event.target.closest('[data-clear]');
  if (chip) {
    const key = chip.dataset.clear;
    if (key === 'q') setQuery({ q: '' });
    else if (key === 'cut') setQuery({ cut: 'any' });
    else if (key === 'category') setQuery({ category: 'all' });
    else if (key === 'store') setQuery({ store: 'all' });
    else if (key === 'verdict') setQuery({ verdict: 'all' });
    return;
  }

  if (event.target.closest('[data-reset]') || event.target.closest('#reset')) resetAll();
});

window.addEventListener('hashchange', () => showRoute(readHash(location.hash)));

// ---------------------------------------------------------------- boot

async function boot() {
  const [dealsModule, filtersModule, renderModule, detailModule] = await Promise.all([
    import('./data/deals.js'),
    import('./filters.js'),
    import('./render.js'),
    import('./detail.js'),
  ]);

  api = {
    deals: dealsModule.deals,
    ...filtersModule,
    ...renderModule,
    ...detailModule,
  };

  buildControls();
  showRoute(readHash(location.hash));

  // Exposed for the screenshot tool's consistency checks: it reads these numbers and compares them with what the
  // page shows, rather than trusting a hard-coded figure.
  window.__underlist = {
    deals: api.deals,
    query,
    visible: () => api.select(api.deals, query),
    total: () => api.deals.length,
    route: () => currentRoute,
    isPristine: () => isPristine(query),
  };
}

boot();
