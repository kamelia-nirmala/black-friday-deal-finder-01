// Audits the shipped dataset against the cached feed text it claims to come from.
//
// For every deal this prints the feed item it matched — the item whose <pubDate> is the deal's seenAt and whose
// own title or description contains both the sale price and the comparison price — plus a short snippet around
// the sale price. A deal with no such item, or whose item names a different store, is reported as a failure.
// Nothing here touches the network or a store page: it reads the XML already in tools/cache/.
//
// Usage: node tools/audit_data.mjs

import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const cacheDir = process.env.FEED_CACHE_DIR ?? join(here, 'cache');

// ---------------------------------------------------------------- feed reading

const SOURCE_BY_FILE = {
  '9to5toys': '9to5Toys',
  bensbargains: "Ben's Bargains",
  dealigg: 'Dealigg',
  hip2save: 'Hip2Save',
  moneysavingmom: 'Money Saving Mom',
  passionforsavings: 'Passion for Savings',
  slickdeals: 'Slickdeals',
};

function decode(text) {
  return text
    .replace(/<!\[CDATA\[/g, '')
    .replace(/\]\]>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#8217;|&rsquo;/g, '\u2019')
    .replace(/&#8216;|&lsquo;/g, '\u2018')
    .replace(/&#8220;|&ldquo;/g, '\u201c')
    .replace(/&#8221;|&rdquo;/g, '\u201d')
    .replace(/&#8211;|&ndash;/g, '\u2013')
    .replace(/&#8212;|&mdash;/g, '\u2014')
    .replace(/&#(\d+);/g, (whole, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (whole, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function textOf(xml, tag) {
  const match = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`).exec(xml);
  return match ? match[1] : '';
}

const items = [];
for (const file of readdirSync(cacheDir).filter((name) => name.endsWith('.xml')).sort()) {
  const xml = readFileSync(join(cacheDir, file), 'utf8');
  const key = Object.keys(SOURCE_BY_FILE).find((prefix) => file.startsWith(prefix));
  const source = key ? SOURCE_BY_FILE[key] : file;
  for (const match of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const block = match[1];
    const title = decode(textOf(block, 'title'));
    const description = decode(textOf(block, 'description'));
    const encoded = decode(textOf(block, 'content:encoded'));
    const published = textOf(block, 'pubDate').trim();
    const at = Date.parse(published);
    items.push({
      file,
      source,
      title,
      body: `${title} ${description} ${encoded}`,
      seenAt: Number.isNaN(at) ? null : new Date(at).toISOString(),
      snippet: description || title,
    });
  }
}

// ---------------------------------------------------------------- money matching

// A price is in the text when its digits appear as a standalone number: "$24.99", "24.99", "$1,799.98".
function moneyPattern(value) {
  const [whole, cents] = value.toFixed(2).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const tail = cents === '00' ? '(?:\\.00)?' : `\\.${cents}`;
  return new RegExp(`(?<![\\d.,])(?:${whole}|${grouped})${tail}(?![\\d])`);
}

function snippetAround(text, pattern) {
  const match = pattern.exec(text);
  if (!match) return '';
  const start = Math.max(0, match.index - 90);
  return text.slice(start, match.index + 110).replace(/\s+/g, ' ').trim();
}

// "Macy’s" has to match "Macys.com" and "Macy's"; "Lowe’s" has to match "Lowes.com". The apostrophe is optional
// and so is the ".com" that usually follows it, but nothing else is relaxed.
function storePattern(store) {
  const stem = store
    .replace(/[’']s\b/g, '')
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\s+/g, '\\s*');
  return new RegExp(`\\b${stem}(?:[’']?s)?(?:\\s*\\.\\s*com)?\\b`, 'i');
}

// ---------------------------------------------------------------- the check

// The deals are an ES module; import it so the audit checks the same objects the page renders.
const { deals } = await import(join(here, '..', 'app', 'data', 'deals.js'));

const failures = [];
const notes = [];

for (const deal of deals) {
  const price = moneyPattern(deal.price);
  const was = typeof deal.was === 'number' ? moneyPattern(deal.was) : null;

  const seenAt = Date.parse(deal.seenAt);
  const candidates = items.filter((item) => item.seenAt !== null && Date.parse(item.seenAt) === seenAt && price.test(item.body));
  const withWas = was ? candidates.filter((item) => was.test(item.body)) : candidates;

  if (!withWas.length) {
    failures.push(
      was
        ? `${deal.id}: no feed item dated ${deal.seenAt} prints both $${deal.price} and $${deal.was}`
        : `${deal.id}: no feed item dated ${deal.seenAt} prints $${deal.price}`,
    );
    continue;
  }

  // The store has to be named by the item that carries the numbers, in the item's own text. Sources write the
  // name the way a shopper would ("Macys.com", "Kohls.com"), so the apostrophe and the domain suffix are ignored.
  const named = withWas.filter((item) => storePattern(deal.store).test(item.body));
  const chosen = (named.length ? named : withWas)[0];
  if (!named.length) {
    failures.push(`${deal.id}: store "${deal.store}" is not named in the item that prints the prices`);
    continue;
  }
  if (chosen.source !== deal.source.name) {
    failures.push(`${deal.id}: source says ${deal.source.name}, item is from ${chosen.source}`);
    continue;
  }
  if (!chosen.body.includes(deal.title) && !chosen.title.includes(deal.title)) {
    failures.push(`${deal.id}: title "${deal.title}" does not appear in the item text`);
    continue;
  }

  notes.push(`${deal.id} — ${chosen.source}: ${snippetAround(chosen.body, price)}`);
}

console.log(notes.join('\n\n'));
console.log(`\n${deals.length} deals audited, ${notes.length} matched an item that prints both prices, ${failures.length} failed`);
if (failures.length) {
  console.error('\nFAILURES');
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
