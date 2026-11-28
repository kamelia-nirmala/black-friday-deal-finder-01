// Search, filters, sorting and the counts behind the summary line. Everything here is a pure function of the
// deals array and the current query, so a filtered view can be recomputed at any moment and the numbers in the
// header, the band row and the result list all come from the same pass.
//
// The filters are deliberately additive: a deal must satisfy every active one. Clearing them is just an empty
// query, which is why the Reset button and the "all" chip do the same thing.

import { percentOff, hasWas } from './format.js';
import { verdictOf } from './verdict.js';
import { EMPTY_QUERY, isPristine } from './query.js';

export { EMPTY_QUERY, isPristine };

export const SORTS = [
  { id: 'cover', label: 'Cover order' },
  { id: 'biggest-cut', label: 'Biggest cut' },
  { id: 'savings', label: 'Most money off' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' },
  { id: 'newest', label: 'Newest first' },
  { id: 'store', label: 'Store A–Z' },
];

export const CUTS = [
  { id: 'any', label: 'Any discount', min: 0 },
  { id: 'ten', label: '10% or more', min: 10 },
  { id: 'twenty', label: '20% or more', min: 20 },
  { id: 'thirty', label: '30% or more', min: 30 },
  { id: 'half', label: '50% or more', min: 50 },
];

export function activeFilters(query) {
  const chips = [];
  if (query.q) chips.push({ key: 'q', label: `“${query.q}”` });
  if (query.category !== 'all') chips.push({ key: 'category', label: query.category });
  if (query.store !== 'all') chips.push({ key: 'store', label: query.store });
  if (query.cut !== 'any') {
    const cut = CUTS.find((c) => c.id === query.cut);
    if (cut) chips.push({ key: 'cut', label: cut.label });
  }
  if (query.verdict !== 'all') {
    const labels = {
      'new-low': 'New low',
      strong: 'Strong price',
      routine: 'Routine sale',
      'no-history': 'No history',
    };
    chips.push({ key: 'verdict', label: labels[query.verdict] ?? query.verdict });
  }
  return chips;
}

function matchesText(deal, needle) {
  if (!needle) return true;
  const haystack = `${deal.title} ${deal.store} ${deal.category} ${deal.source.name}`.toLowerCase();
  return needle
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function applyFilters(deals, query) {
  const cut = CUTS.find((c) => c.id === query.cut) ?? CUTS[0];
  return deals.filter((deal) => {
    if (!matchesText(deal, query.q.trim())) return false;
    if (query.category !== 'all' && deal.category !== query.category) return false;
    if (query.store !== 'all' && deal.store !== query.store) return false;
    if (query.verdict !== 'all' && verdictOf(deal).id !== query.verdict) return false;
    if (cut.min > 0) {
      const off = percentOff(deal);
      if (off === null || off < cut.min) return false;
    }
    return true;
  });
}

const savingOf = (deal) => (hasWas(deal) ? Math.round((deal.was - deal.price) * 100) / 100 : 0);

export function sortDeals(deals, sortId) {
  const list = [...deals];
  switch (sortId) {
    case 'cover':
      return list.sort((a, b) => {
        const rank = (deal) => {
          const verdict = verdictOf(deal).id;
          const tier = verdict === 'new-low' ? 0 : verdict === 'strong' ? 1 : verdict === 'routine' ? 2 : 3;
          const cut = percentOff(deal);
          return [tier, cut === null ? 1 : cut >= 70 ? 1 : 0, -(cut ?? 0)];
        };
        const ra = rank(a);
        const rb = rank(b);
        return ra[0] - rb[0] || ra[1] - rb[1] || ra[2] - rb[2] || a.price - b.price || a.store.localeCompare(b.store) || a.title.localeCompare(b.title);
      });
    case 'savings':
      return list.sort((a, b) => savingOf(b) - savingOf(a) || a.price - b.price);
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price);
    case 'newest':
      return list.sort((a, b) => b.seenAt.localeCompare(a.seenAt) || a.title.localeCompare(b.title));
    case 'store':
      return list.sort((a, b) => a.store.localeCompare(b.store) || a.title.localeCompare(b.title));
    case 'biggest-cut':
    default:
      // A deal with no comparison price has no percentage, so it sorts after every deal that has one rather than
      // being treated as a 0% cut and pushed to the bottom of the list arbitrarily.
      return list.sort((a, b) => {
        const pa = percentOff(a);
        const pb = percentOff(b);
        if (pa === null && pb === null) return a.price - b.price;
        if (pa === null) return 1;
        if (pb === null) return -1;
        return pb - pa || a.price - b.price;
      });
  }
}

export function select(deals, query) {
  return sortDeals(applyFilters(deals, query), query.sort);
}

// Distinct values for the dropdowns, each with the number of deals behind it, so an empty filter is visible before
// it is chosen.
export function facets(deals) {
  const categories = new Map();
  const stores = new Map();
  for (const deal of deals) {
    categories.set(deal.category, (categories.get(deal.category) ?? 0) + 1);
    stores.set(deal.store, (stores.get(deal.store) ?? 0) + 1);
  }
  const byCount = (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]);
  return {
    categories: [...categories].sort(byCount),
    stores: [...stores].sort(byCount),
  };
}
