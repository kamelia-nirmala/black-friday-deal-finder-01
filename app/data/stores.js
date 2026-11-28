// Store display metadata. The builder already decided which store each deal belongs to from the item text; this
// file only supplies how that store is shown, and whether a direct product link exists for the deal.
//
// A store button is offered only when the deal carries a URL the source itself printed on the store's own domain.
// Everything else is shown as a name plus a "no direct link" mark: the feed only had an affiliate redirect for it,
// and those are never followed.

export const STORE_DOMAINS = {
  Amazon: 'amazon.com',
  Walmart: 'walmart.com',
  Target: 'target.com',
  'Best Buy': 'bestbuy.com',
  eBay: 'ebay.com',
  Woot: 'woot.com',
  'Macy\u2019s': 'macys.com',
  'Kohl\u2019s': 'kohls.com',
  Costco: 'costco.com',
  'Sam\u2019s Club': 'samsclub.com',
  'Lowe\u2019s': 'lowes.com',
  'Home Depot': 'homedepot.com',
  Newegg: 'newegg.com',
  'B&H Photo': 'bhphotovideo.com',
  Dell: 'dell.com',
  Lenovo: 'lenovo.com',
  Samsung: 'samsung.com',
  LEGO: 'lego.com',
  Nike: 'nike.com',
  Adidas: 'adidas.com',
  Meijer: 'meijer.com',
  'Ulta Beauty': 'ulta.com',
  Sephora: 'sephora.com',
  Chewy: 'chewy.com',
  Wayfair: 'wayfair.com',
  GameStop: 'gamestop.com',
  Nordstrom: 'nordstrom.com',
  Staples: 'staples.com',
  Petco: 'petco.com',
  Crocs: 'crocs.com',
  'Under Armour': 'underarmour.com',
  'Bath & Body Works': 'bathandbodyworks.com',
  EcoFlow: 'ecoflow.com',
  Anker: 'anker.com',
  Dyson: 'dyson.com',
  Shark: 'sharkclean.com',
  Ninja: 'ninjakitchen.com',
  Keurig: 'keurig.com',
  Casper: 'casper.com',
  Huel: 'huel.com',
  CeraVe: 'cerave.com',
  Olipop: 'drinkolipop.com',
  Velotric: 'velotric.com',
  Yozma: 'yozmasport.com',
  Govee: 'govee.com',
  Keychron: 'keychron.com',
  Baseus: 'baseus.com',
  Aqara: 'aqara.com',
  Tapo: 'tp-link.com',
  Ember: 'ember.com',
  Namecheap: 'namecheap.com',
  Merrell: 'merrell.com',
  'Krispy Kreme': 'krispykreme.com',
  Subway: 'subway.com',
  Sonic: 'sonicdrivein.com',
};

// A short label for the two-letter tile on each card, so a card is identifiable before the name is read.
export function initials(store) {
  const words = String(store).split(/[\s&]+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function domainOf(store) {
  return STORE_DOMAINS[store] ?? null;
}

// A deal is linkable only when its URL is a real store URL the source printed. The host is compared against the
// store's own domain, so a redirector that somehow reached the data can never be rendered as a button.
export function directUrl(deal) {
  if (!deal.url) return null;
  try {
    const host = new URL(deal.url).hostname.toLowerCase().replace(/^www\./, '');
    const domain = domainOf(deal.store);
    if (!domain) return null;
    if (host === domain || host.endsWith('.' + domain)) return deal.url;
    return null;
  } catch {
    return null;
  }
}
