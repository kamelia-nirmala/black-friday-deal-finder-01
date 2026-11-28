// Money, percentages and dates, formatted one way everywhere so a price on a card and the same price in a
// detail view can never disagree.
//
// Every number shown to a shopper comes through here: the saving and the percentage are always derived from
// the two prices, never stored and never typed.

const usdFormat = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const usdCompact = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

// Whole dollars stay whole ("$249"); cents appear only when the price really has them ("$69.50").
export function usd(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
  return Number.isInteger(value) ? usdCompact.format(value) : usdFormat.format(value);
}

export function saving(deal) {
  if (!hasWas(deal)) return null;
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function percentOff(deal) {
  const save = saving(deal);
  if (save === null || !(deal.was > 0)) return null;
  return Math.round((save / deal.was) * 100);
}

export function hasWas(deal) {
  return typeof deal.was === 'number' && deal.was > deal.price;
}

// "27 Nov 2026, 19:29 UTC" — the source's own publication time, never a local-time rendering that could drift.
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'UTC',
});

export function readDate(iso) {
  if (!iso) return '—';
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return '—';
  return dateFormat.format(at);
}

export function readStamp(iso) {
  if (!iso) return '—';
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return '—';
  return `${dateFormat.format(at)}, ${timeFormat.format(at)} UTC`;
}

// The sentence a card and a detail view both use for provenance. It says where the price was read and when that
// page was published, which is what the sources actually support; it never claims a shop was visited.
export function readLine(deal) {
  return `price read in ${deal.source.name} on ${readDate(deal.seenAt)}`;
}

export function plural(count, one, many) {
  return count === 1 ? one : many;
}
