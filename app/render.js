// Rendering. Every string that reaches the DOM from feed text goes through esc(), and every number shown comes
// from format.js reading the deal's own two prices — so a card, a detail view and the header can never disagree
// about a price, a saving or a percentage.

import { usd, saving, percentOff, hasWas, readLine, readDate } from './format.js';
import { verdictOf, LEVELS, LEVEL_BY_ID, tally, evidenceLine } from './verdict.js';
import { directUrl } from './data/stores.js';
import { iconOf } from './icons.js';

export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ---------------------------------------------------------------- header

export function renderStats(deals, target) {
  const withWas = deals.filter(hasWas);
  const cuts = withWas.map(percentOff).filter((n) => n !== null);
  const deepest = cuts.length ? Math.max(...cuts) : null;
  const total = withWas.reduce((sum, deal) => sum + (deal.was - deal.price), 0);
  const stores = new Set(deals.map((deal) => deal.store));
  const sources = new Set(deals.map((deal) => deal.source.name));

  const cells = [
    ['Deals listed', String(deals.length)],
    ['Stores', String(stores.size)],
    ['Feeds read', String(sources.size)],
    ['Deepest cut', deepest === null ? '—' : `${deepest}%`],
    ['Money off, added up', usd(Math.round(total))],
  ];

  target.innerHTML = cells
    .map(
      ([label, value]) =>
        `<div class="stat"><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`,
    )
    .join('');
}

// ---------------------------------------------------------------- verdict bands
//
// The band row is both the summary and the filter: each band carries its count and is a button that sets the
// verdict filter to that level (or clears it when already active).

export function renderBands(deals, query, target) {
  const counts = tally(deals);
  const total = deals.length;
  const allActive = query.verdict === 'all';

  const band = (id, label, blurb, count, tone) => {
    const active = query.verdict === id;
    const share = total ? Math.round((count / total) * 100) : 0;
    return `<button type="button" class="band band-${tone}${active ? ' is-active' : ''}" data-verdict="${id}"
        aria-pressed="${active}" title="${esc(blurb)}">
        <span class="band-label">${esc(label)}</span>
        <span class="band-count">${count}</span>
        <span class="band-bar" aria-hidden="true"><i style="width:${share}%"></i></span>
        <span class="band-share">${share}%</span>
      </button>`;
  };

  target.innerHTML = [
    `<button type="button" class="band band-all${allActive ? ' is-active' : ''}" data-verdict="all"
        aria-pressed="${allActive}" title="Show every deal">
        <span class="band-label">All deals</span>
        <span class="band-count">${total}</span>
        <span class="band-bar" aria-hidden="true"><i style="width:100%"></i></span>
        <span class="band-share">100%</span>
      </button>`,
    ...LEVELS.map((level) => band(level.id, level.label, level.blurb, counts[level.id], level.tone)),
  ].join('');
}

// ---------------------------------------------------------------- card

function badge(deal) {
  const verdict = verdictOf(deal);
  return `<span class="badge badge-${LEVEL_BY_ID[verdict.id].tone}">${esc(verdict.label)}</span>`;
}

function priceBlock(deal) {
  const cut = percentOff(deal);
  const save = saving(deal);
  if (!hasWas(deal)) {
    return `<p class="price"><span class="now">${usd(deal.price)}</span>
        <span class="was was-none">no comparison price</span></p>`;
  }
  return `<p class="price"><span class="now">${usd(deal.price)}</span>
      <span class="was"><s>${usd(deal.was)}</s></span>
      <span class="cut">−${cut}%</span>
      <span class="save">save ${usd(save)}</span></p>
      ${cut >= 70 ? '<p class="cut-note">Reg. price printed by source, not checked</p>' : ''}`;
}

function storeButton(deal, size = '') {
  const url = directUrl(deal);
  if (!url) {
    return `<span class="nolink${size ? ' nolink-sm' : ''}" title="The feed carried only an affiliate redirect for this item, so no store link is offered.">no direct link</span>`;
  }
  return `<a class="go${size ? ' go-sm' : ''}" href="${esc(url)}" rel="noopener noreferrer nofollow" target="_blank">Open at ${esc(deal.store)}</a>`;
}

export function card(deal) {
  return `<article class="card" data-id="${esc(deal.id)}">
      <a class="card-hit" href="#/deal/${encodeURIComponent(deal.id)}" aria-label="${esc(deal.title)} — details"></a>
      <header class="card-top">
        <span class="tile" role="img" aria-label="${esc(deal.store)} icon">${iconOf(deal.store)}</span>
        <span class="store">${esc(deal.store)}</span>
        <span class="cat">${esc(deal.category)}</span>
      </header>
      <h3 class="card-title">${esc(deal.title)}</h3>
      ${priceBlock(deal)}
      <div class="verdict-row">
        ${badge(deal)}
        <span class="evidence">${esc(evidenceLine(deal))}</span>
      </div>
      <p class="readline">${esc(readLine(deal))}</p>
      <footer class="card-foot">${storeButton(deal)}</footer>
    </article>`;
}

export function renderCards(deals, query, target) {
  if (deals.length === 0) {
    target.innerHTML = `<div class="empty">
        <h2>No deal matches that</h2>
        <p>Nothing in the window matches the current search and filters. Widen the discount band, clear the
        search, or pick another store.</p>
        <button type="button" class="reset reset-lg" data-reset="1">Clear all filters</button>
      </div>`;
    return;
  }
  target.innerHTML = deals.map(card).join('');
}

export function renderMeta(deals, total, query, chips) {
  const meta = document.getElementById('meta');
  const noun = deals.length === 1 ? 'deal' : 'deals';
  meta.innerHTML =
    deals.length === total
      ? `Showing all <strong>${total}</strong> ${noun} read from the feeds`
      : `Showing <strong>${deals.length}</strong> of ${total} ${noun}`;
  const chipBox = document.getElementById('chips');
  chipBox.innerHTML = chips
    .map(
      (chip) =>
        `<button type="button" class="chip" data-clear="${esc(chip.key)}">${esc(chip.label)}<span aria-hidden="true">×</span></button>`,
    )
    .join('');
}

// ---------------------------------------------------------------- detail

export function renderDetail(deal, related) {
  const verdict = verdictOf(deal);
  const level = LEVEL_BY_ID[verdict.id];
  const cut = percentOff(deal);
  const save = saving(deal);
  const url = directUrl(deal);

  const comparison = hasWas(deal)
    ? `<div class="d-compare">
          <div><span class="k">Price now</span><span class="v now">${usd(deal.price)}</span></div>
          <div><span class="k">Comparison price</span><span class="v"><s>${usd(deal.was)}</s></span></div>
          <div><span class="k">Below it</span><span class="v">${cut}%</span></div>
          <div><span class="k">Money off</span><span class="v">${usd(save)}</span></div>
        </div>`
    : `<div class="d-compare d-compare-one">
          <div><span class="k">Price now</span><span class="v now">${usd(deal.price)}</span></div>
          <div><span class="k">Comparison price</span><span class="v muted">none printed</span></div>
        </div>`;

  const honesty = hasWas(deal)
    ? `<p class="d-honest">The comparison price is the one ${esc(deal.source.name)} printed next to the sale price
        (“${esc(deal.wasMarker ?? 'was')}”). Underlist did not look up a price history, so nothing here is
        extrapolated from other dates.</p>`
    : `<p class="d-honest">${esc(deal.source.name)} printed one price for this item and no comparison, so this deal
        has <strong>no history</strong>: there is no second price to judge it against and none is invented to
        fill the gap.</p>`;

  return `<div class="detail-in">
      <a class="back" href="#/">← All deals</a>

      <div class="d-head">
        <p class="d-kicker"><span class="tile tile-lg" role="img" aria-label="${esc(deal.store)} icon">${iconOf(deal.store)}</span>
          ${esc(deal.store)} <span class="dot">·</span> ${esc(deal.category)}</p>
        <h1 class="d-title">${esc(deal.title)}</h1>
        <p class="d-verdict">${badge(deal)}<span class="d-reason">${esc(verdict.reason)}</span></p>
      </div>

      ${comparison}

      <div class="d-grid">
        <section class="d-block">
          <h2>What the source printed</h2>
          <blockquote class="quote">${esc(deal.source.quote)}</blockquote>
          <p class="d-source">${esc(deal.source.name)} · ${esc(readLine(deal))}</p>
          <p class="d-stamp">Published <time datetime="${esc(deal.seenAt)}">${esc(readDate(deal.seenAt))}</time></p>
        </section>

        <section class="d-block">
          <h2>Why this verdict</h2>
          <p class="d-why">${esc(level.blurb)}.</p>
          ${honesty}
          ${
            deal.lowClaim
              ? `<p class="d-low">The source called this price a <strong>${esc(deal.lowClaim)}</strong> for this
                 item, which is the only thing that can produce a “New low” badge here.</p>`
              : `<p class="d-low d-low-none">No low claim appears in the item's text, so this deal cannot be
                 marked a new low even if the cut looks large.</p>`
          }
        </section>
      </div>

      <div class="d-actions">
        ${url
          ? `<a class="go go-lg" href="${esc(url)}" rel="noopener noreferrer nofollow" target="_blank">Open at ${esc(deal.store)}</a>
             <span class="d-linknote">Links straight to the store domain the item text printed.</span>`
          : `<span class="nolink nolink-lg">no direct link</span>
             <span class="d-linknote">The item carried only an affiliate redirect, so no store button is shown.
             The store is ${esc(deal.store)}.</span>`}
      </div>

      ${
        related.length
          ? `<section class="d-related">
              <h2>Same store, also under list</h2>
              <div class="grid">${related.map(card).join('')}</div>
            </section>`
          : ''
      }
    </div>`;
}

// ---------------------------------------------------------------- board
//
// A store-by-store board built only from the deals in the window. It is the cross-store view the plan wanted,
// and it says plainly that no product in this window appeared in two feeds with prices, so there is no
// like-for-like comparison to make.

export function renderBoard(deals) {
  const groups = new Map();
  for (const deal of deals) {
    if (!groups.has(deal.store)) groups.set(deal.store, []);
    groups.get(deal.store).push(deal);
  }

  const rows = [...groups]
    .map(([store, list]) => {
      const withWas = list.filter(hasWas);
      const cuts = withWas.map(percentOff).filter((n) => n !== null);
      const deepest = cuts.length ? Math.max(...cuts) : null;
      const cheapest = [...list].sort((a, b) => a.price - b.price)[0];
      const biggest = deepest === null
        ? null
        : [...withWas].sort((a, b) => percentOff(b) - percentOff(a))[0];
      return {
        store,
        count: list.length,
        deepest,
        cheapest,
        biggest,
        verified: withWas.length,
      };
    })
    .sort((a, b) => b.count - a.count || a.store.localeCompare(b.store));

  const withWas = deals.filter(hasWas);
  const noHistory = deals.length - withWas.length;

  return `<div class="board-in">
      <a class="back" href="#/">← All deals</a>
      <h1 class="board-title">The board, store by store</h1>
      <p class="board-lede">Every row is counted from the deals in this window. A store's “deepest cut” is the
      largest percentage any of its items was below the comparison price that item's own source printed —
      nothing is averaged across items or carried over from another store.</p>

      <div class="board-facts">
        <div><span class="k">Deals on the board</span><span class="v">${deals.length}</span></div>
        <div><span class="k">With a comparison price</span><span class="v">${withWas.length}</span></div>
        <div><span class="k">With one price only</span><span class="v">${noHistory}</span></div>
        <div><span class="k">Stores</span><span class="v">${rows.length}</span></div>
      </div>

      <table class="board-table">
        <thead>
          <tr>
            <th scope="col">Store</th>
            <th scope="col" class="num">Deals</th>
            <th scope="col" class="num">With comparison</th>
            <th scope="col" class="num">Deepest cut</th>
            <th scope="col">Cheapest item</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row) => `<tr>
                <th scope="row"><span class="tile" role="img" aria-label="${esc(row.store)} icon">${iconOf(row.store)}</span>${esc(row.store)}</th>
                <td class="num">${row.count}</td>
                <td class="num">${row.verified}</td>
                <td class="num">${row.deepest === null ? '<span class="muted">—</span>' : `${row.deepest}%`}</td>
                <td class="cell-item">
                  <a href="#/deal/${encodeURIComponent(row.cheapest.id)}">${esc(row.cheapest.title)}</a>
                  <span class="cell-price">${usd(row.cheapest.price)}</span>
                </td>
              </tr>`,
            )
            .join('')}
        </tbody>
      </table>

      <section class="board-note">
        <h2>No cross-store comparison in this window</h2>
        <p>Underlist only compares prices when two different sources printed a price for the same product. In this
        window no product appeared in two feeds with a price, so there is no like-for-like table to show. Rather
        than pair up products that merely look similar, the board stays empty on that point.</p>
      </section>
    </div>`;
}

export { LEVELS, LEVEL_BY_ID };
