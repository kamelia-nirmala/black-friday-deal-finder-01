// The detail view's own wiring: it looks up the deal by id, finds a few related items from the same store, and
// hands the markup to render.js. A deal id that is not in the data is reported as not found rather than guessed
// at, so a stale link can never show the wrong product's price.

import { renderDetail } from './render.js';
import { hasWas, percentOff } from './format.js';

export function findDeal(deals, id) {
  return deals.find((deal) => deal.id === id) ?? null;
}

export function relatedTo(deals, deal, limit = 3) {
  const sameStore = deals.filter((other) => other.id !== deal.id && other.store === deal.store);
  const scored = sameStore
    .map((other) => {
      let score = 0;
      if (other.category === deal.category) score += 3;
      if (hasWas(other) && hasWas(deal)) score += 1;
      const cut = percentOff(other);
      if (cut !== null) score += Math.min(cut / 20, 2);
      return { other, score };
    })
    .sort((a, b) => b.score - a.score || a.other.price - b.other.price);
  return scored.slice(0, limit).map((entry) => entry.other);
}

export function mountDetail(deals, id, target) {
  const deal = findDeal(deals, id);
  if (!deal) {
    target.innerHTML = `<div class="detail-in">
        <a class="back" href="#/">← All deals</a>
        <div class="empty">
          <h2>That deal is not in this window</h2>
          <p>The link points at a deal id that is not part of the current build. Prices change between builds, so
          an old link can go stale; the list has the current ones.</p>
        </div>
      </div>`;
    return false;
  }
  target.innerHTML = renderDetail(deal, relatedTo(deals, deal));
  return true;
}
