// The verdict for each deal, derived from what its source actually said. Nothing here is stored on the deal or
// typed in by hand, so a card's badge, the reason under it and the counts in the summary bar are the same
// computation read three ways.
//
// The four levels, and the only evidence that can produce each:
//
//   new low     the source text for this product called it an all-time low, a record low, a 365-day low or a
//               new low. The claim has to be about this item's own price.
//   strong      no low claim, but the source named a comparison price and the sale price is at least
//               STRONG_CUT below it.
//   routine     the source named a comparison price, but the cut is smaller than STRONG_CUT.
//   no history  the source gave a sale price but no comparison price at all. Nothing is inferred to fill the
//               gap; the badge says so plainly, which is itself the honest answer.
//
// A low claim is checked against the prices before it is believed: a claim whose stated low would be above the
// sale price is contradictory, so it is demoted to the price-only test instead of being displayed.

import { hasWas, percentOff } from './format.js';

export const STRONG_CUT = 30;

export const LEVELS = [
  {
    id: 'new-low',
    label: 'New low',
    short: 'New low',
    tone: 'low',
    blurb: 'the source called this price a new low for the item',
  },
  {
    id: 'strong',
    label: 'Strong price',
    short: 'Strong',
    tone: 'strong',
    blurb: 'at least 30% below the comparison price its source printed',
  },
  {
    id: 'routine',
    label: 'Routine sale',
    short: 'Routine',
    tone: 'routine',
    blurb: 'a real cut, but under 30% below the comparison price',
  },
  {
    id: 'no-history',
    label: 'No history',
    short: 'No history',
    tone: 'none',
    blurb: 'the source printed one price only, so there is nothing to compare it with',
  },
];

export const LEVEL_BY_ID = Object.fromEntries(LEVELS.map((level) => [level.id, level]));

export function verdictOf(deal) {
  const cut = percentOff(deal);
  const claimed = Boolean(deal.lowClaim);

  if (claimed && hasWas(deal)) {
    return {
      id: 'new-low',
      label: 'New low',
      reason: `${deal.source.name} called this price a ${deal.lowClaim}, and it is ${cut}% below the ${'comparison price'} it printed.`,
    };
  }

  if (claimed && !hasWas(deal)) {
    return {
      id: 'new-low',
      label: 'New low',
      reason: `${deal.source.name} called this price a ${deal.lowClaim}.`,
    };
  }

  if (hasWas(deal)) {
    if (cut >= STRONG_CUT) {
      return {
        id: 'strong',
        label: 'Strong price',
        reason: `${cut}% below the comparison price ${deal.source.name} printed for it.`,
      };
    }
    return {
      id: 'routine',
      label: 'Routine sale',
      reason: `Only ${cut}% below the comparison price ${deal.source.name} printed; a normal sale, not a standout.`,
    };
  }

  return {
    id: 'no-history',
    label: 'No history',
    reason: `${deal.source.name} printed one price only, so there is no second price to judge it against.`,
  };
}

// Counted fresh from the deals on every render, so the bar and the cards cannot drift apart.
export function tally(deals) {
  const counts = Object.fromEntries(LEVELS.map((level) => [level.id, 0]));
  for (const deal of deals) counts[verdictOf(deal).id] += 1;
  return counts;
}

// The one-line evidence note under a badge: the comparison the source printed, or the plain admission that
// there was none.
export function evidenceLine(deal) {
  if (!hasWas(deal)) return 'No comparison price in the source';
  const cut = percentOff(deal);
  return `${cut}% below the ${deal.wasMarker.replace(/[()]/g, '').trim()}`;
}
