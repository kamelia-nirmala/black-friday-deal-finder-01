// Store icons: inline SVG only, viewBox 0 0 26 26, no images and no fonts fetched.
// Each element carries data-icon="brand" or "approx". Only Amazon, Walmart, Macy’s, Target, Best Buy and
// Kohl’s are marked brand: their shapes follow the marks the brief names. Every other hand-drawn mark is
// labelled approx, and a coloured rounded square with the store's first letter is labelled approx too.

const svg = (inner, kind) =>
  `<svg class="store-icon" viewBox="0 0 26 26" width="100%" height="100%" role="img" data-icon="${kind}">${inner}</svg>`;

// Every tile carries a hairline inner bevel over its brand fill. It is a rim, not a brand claim: it keeps a dark
// tile from bleeding into the page and gives each mark a third tone at 26px. The six stores the brief specifies
// literally (Amazon, Walmart, Macy's, Target, Best Buy, Kohl's) keep their literal shapes and get the rim here.
const RIM = 'rgba(255,255,255,0.32)';
const rim = (radius) =>
  `<rect x="1.4" y="1.4" width="23.2" height="23.2" rx="${Math.max(radius - 1, 0.6).toFixed(2)}" fill="none" stroke="${RIM}" stroke-width="0.9" data-icon="approx"/>`;

const box = (fill, radius = 6) =>
  `<rect x="0.5" y="0.5" width="25" height="25" rx="${radius}" fill="${fill}" data-icon="approx"/>${rim(radius)}`;

const FALLBACKS = {
  Amazon: ['brand', `<rect x="0.5" y="0.5" width="25" height="25" rx="6" fill="#232F3E" data-icon="brand"/>
    ${rim(6)}
    <text x="13" y="14" text-anchor="middle" font-size="14" font-weight="700" fill="#FFFFFF" data-icon="brand">a</text>
    <path d="M5 17 Q13 23 21 16" fill="none" stroke="#FF9900" stroke-width="2.2" stroke-linecap="round" data-icon="brand"/>
    <path d="M19 13.8 L21.6 15.6 L18.6 17.4" fill="none" stroke="#FF9900" stroke-width="1.6" stroke-linecap="round" data-icon="brand"/>`],
  Walmart: ['brand', `<rect x="0.5" y="0.5" width="25" height="25" rx="6" fill="#0071CE" data-icon="brand"/>
    ${rim(6)}
    ${[0, 60, 120, 180, 240, 300]
      .map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = (13 + 2.5 * Math.cos(rad)).toFixed(2);
        const y1 = (13 + 2.5 * Math.sin(rad)).toFixed(2);
        const x2 = (13 + 9 * Math.cos(rad)).toFixed(2);
        const y2 = (13 + 9 * Math.sin(rad)).toFixed(2);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FFC220" stroke-width="2.6" stroke-linecap="round" data-icon="brand"/>`;
      })
      .join('')}`],
  'Macy’s': ['brand', `<rect x="0.5" y="0.5" width="25" height="25" rx="2" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1" data-icon="brand"/>
    ${(() => {
      const pts = [];
      for (let i = 0; i < 10; i += 1) {
        const r = i % 2 === 0 ? 9 : 3.8;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        pts.push(`${(13 + r * Math.cos(a)).toFixed(2)},${(13 + r * Math.sin(a)).toFixed(2)}`);
      }
      return `<polygon points="${pts.join(' ')}" fill="#E21A2C" data-icon="brand"/>`;
    })()}`],
  Target: ['brand', `<circle cx="13" cy="13" r="12.4" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1" data-icon="brand"/>
    <circle cx="13" cy="13" r="10" fill="#CC0000" data-icon="brand"/>
    <circle cx="13" cy="13" r="6.2" fill="#FFFFFF" data-icon="brand"/>
    <circle cx="13" cy="13" r="3.6" fill="#CC0000" data-icon="brand"/>
    <circle cx="13" cy="13" r="11.3" fill="none" stroke="${RIM}" stroke-width="0.9" data-icon="brand"/>`],
  'Best Buy': ['brand', `<rect x="0.5" y="0.5" width="25" height="25" rx="6" fill="#0046BE" data-icon="brand"/>
    ${rim(6)}
    <path d="M6 8 L16 8 L21 13 L16 18 L6 18 Z" fill="#FFE000" data-icon="brand"/>
    <circle cx="9" cy="13" r="1.6" fill="#0046BE" data-icon="brand"/>`],
  'Kohl’s': ['brand', `<rect x="0.5" y="0.5" width="25" height="25" rx="6" fill="#000000" data-icon="brand"/>
    ${rim(6)}
    <text x="13" y="14" text-anchor="middle" font-size="15" font-weight="700" fill="#FFFFFF" data-icon="brand">K</text>`],
  eBay: ['approx', box('#E53238') + `<text x="13" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF" data-icon="approx">e</text>`],
  Woot: ['approx', box('#008347') + `<path d="M8 7 L8 19 L18 7" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" data-icon="approx"/>`],
  Costco: ['approx', box('#E31837') + `<path d="M6 11 L13 6 L20 11 M8 11 L8 20 L18 20 L18 11" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round" data-icon="approx"/>`],
  'Sam’s Club': ["approx", box('#0067B1') + `<circle cx="13" cy="13" r="7" fill="none" stroke="#FFFFFF" stroke-width="2.4" data-icon="approx"/><path d="M9 17 L17 9" stroke="#FFFFFF" stroke-width="2.4" data-icon="approx"/>`],
  'Lowe’s': ["approx", box('#004990') + `<path d="M13 5 L20 12 L18 14 L13 9 L8 14 L6 12 Z" fill="#FFFFFF" data-icon="approx"/>`],
  'Home Depot': ["approx", box('#EE6723') + `<path d="M6 9 L13 5 L20 9 L20 17 L13 21 L6 17 Z" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round" data-icon="approx"/>`],
  Newegg: ['approx', box('#FDBB30') + `<circle cx="13" cy="13" r="6" fill="#E31837" data-icon="approx"/><path d="M10 10 Q16 13 10 16" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  'B&H Photo': ["approx", box('#003DA5') + `<circle cx="13" cy="13" r="6" fill="none" stroke="#FFFFFF" stroke-width="2.4" data-icon="approx"/><circle cx="13" cy="13" r="2" fill="#FFFFFF" data-icon="approx"/>`],
  Dell: ['approx', box('#007DB8') + `<circle cx="13" cy="13" r="6.5" fill="none" stroke="#FFFFFF" stroke-width="2.2" data-icon="approx"/><path d="M6 13 L14 13" stroke="#FFFFFF" stroke-width="2.2" data-icon="approx"/>`],
  Lenovo: ['approx', box('#E2231A') + `<rect x="6" y="8" width="14" height="10" rx="1.5" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  Samsung: ['approx', box('#1428A0') + `<ellipse cx="13" cy="13" rx="8" ry="4.5" fill="none" stroke="#FFFFFF" stroke-width="2" transform="rotate(-30 13 13)" data-icon="approx"/>`],
  LEGO: ['approx', box('#E3000B') + `<rect x="6" y="8" width="14" height="10" rx="2" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/><circle cx="10" cy="8" r="1.5" fill="#FFFFFF" data-icon="approx"/><circle cx="16" cy="8" r="1.5" fill="#FFFFFF" data-icon="approx"/>`],
  Nike: ['approx', box('#111111') + `<path d="M5 16 Q11 12 21 7 Q15 14 6 19 Z" fill="#FFFFFF" data-icon="approx"/>`],
  Adidas: ['approx', box('#000000') + `<path d="M5 17 L11 8 L13 13 L16 7 L21 17" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round" data-icon="approx"/>`],
  Meijer: ['approx', box('#003DA5') + `<path d="M7 8 L13 18 L19 8" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" data-icon="approx"/>`],
  'Ulta Beauty': ["approx", box('#2E3170') + `<path d="M13 5 L13 21 M5 13 L21 13" stroke="#F2C75C" stroke-width="2" data-icon="approx"/><circle cx="13" cy="13" r="3" fill="#F2C75C" data-icon="approx"/>`],
  Sephora: ['approx', box('#000000') + `<path d="M8 19 L13 6 L18 19" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round" data-icon="approx"/>`],
  Chewy: ['approx', box('#1A75BB') + `<circle cx="10" cy="11" r="2" fill="#FFFFFF" data-icon="approx"/><circle cx="16" cy="11" r="2" fill="#FFFFFF" data-icon="approx"/><path d="M9 17 Q13 21 17 17" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  Wayfair: ['approx', box('#7E1A81') + `<path d="M8 16 L13 8 L18 16 Z" fill="#FFFFFF" data-icon="approx"/><path d="M7 19 L19 19" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  GameStop: ['approx', box('#F15A22') + `<path d="M8 8 L18 18 M18 8 L8 18" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" data-icon="approx"/>`],
  Nordstrom: ['approx', box('#1B1B1B') + `<path d="M7 7 L7 19 L13 12 L19 19 L19 7" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  Staples: ['approx', box('#E31837') + `<rect x="6" y="10" width="14" height="6" rx="3" fill="#FFFFFF" data-icon="approx"/>`],
  Petco: ['approx', box('#004B93') + `<circle cx="10" cy="12" r="2" fill="#FFFFFF" data-icon="approx"/><circle cx="16" cy="12" r="2" fill="#FFFFFF" data-icon="approx"/><circle cx="13" cy="17" r="2.5" fill="#FFFFFF" data-icon="approx"/>`],
  Crocs: ['approx', box('#00A3E0') + `<path d="M6 14 Q10 9 19 11 Q21 16 16 18 L7 17 Z" fill="#FFFFFF" data-icon="approx"/><circle cx="9" cy="12" r="1" fill="#00A3E0" data-icon="approx"/>`],
  'Under Armour': ["approx", box('#000000') + `<path d="M7 17 Q13 8 19 17 M13 8 L13 19" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  'Bath & Body Works': ["approx", box('#243E7B') + `<path d="M10 9 L16 9 L16 19 L10 19 Z" fill="#FFFFFF" data-icon="approx"/><path d="M12 9 L12 6 L14 6 L14 9" fill="none" stroke="#FFFFFF" stroke-width="1.6" data-icon="approx"/>`],
  EcoFlow: ['approx', box('#0C6E54') + `<path d="M14 5 L8 14 L13 14 L11 21 L18 11 L13 11 Z" fill="#FFFFFF" data-icon="approx"/>`],
  Anker: ['approx', box('#00A0E9') + `<circle cx="13" cy="13" r="7" fill="none" stroke="#FFFFFF" stroke-width="2.4" data-icon="approx"/><path d="M13 6 L13 20" stroke="#FFFFFF" stroke-width="2.4" data-icon="approx"/>`],
  Dyson: ['approx', box('#4B2E83') + `<circle cx="13" cy="16" r="4.5" fill="none" stroke="#FFC220" stroke-width="2" data-icon="approx"/><path d="M13 13 L13 6" stroke="#FFC220" stroke-width="2" data-icon="approx"/>`],
  Shark: ['approx', box('#004C97') + `<path d="M6 14 Q12 7 20 13 Q14 10 8 18 Z" fill="#FFFFFF" data-icon="approx"/><circle cx="17" cy="12" r="1" fill="#004C97" data-icon="approx"/>`],
  Ninja: ['approx', box('#101010') + `<path d="M6 17 L13 7 L20 17 Z" fill="#FFFFFF" data-icon="approx"/><path d="M10 17 L13 13 L16 17" fill="#101010" data-icon="approx"/>`],
  Keurig: ['approx', box('#00629B') + `<path d="M9 7 L17 7 L17 14 L9 14 Z" fill="#FFFFFF" data-icon="approx"/><path d="M7 18 L19 18" stroke="#FFFFFF" stroke-width="2.2" data-icon="approx"/>`],
  Casper: ['approx', box('#1B1F3B') + `<rect x="6" y="9" width="14" height="8" rx="4" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/><path d="M10 13 L16 13" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  Huel: ['approx', box('#F4F1EA') + `<circle cx="13" cy="13" r="7" fill="#1D1D1B" data-icon="approx"/><circle cx="13" cy="13" r="3" fill="#F4F1EA" data-icon="approx"/>`],
  CeraVe: ['approx', box('#00529B') + `<path d="M6 17 L13 6 L20 17 Z" fill="#FFFFFF" data-icon="approx"/><path d="M9 17 L17 17" stroke="#00529B" stroke-width="2" data-icon="approx"/>`],
  Olipop: ['approx', box('#F05A28') + `<path d="M10 7 L10 19 M16 7 L16 19 M10 13 L16 13" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  Velotric: ['approx', box('#1F1F1F') + `<circle cx="8" cy="17" r="3" fill="none" stroke="#FFFFFF" stroke-width="1.8" data-icon="approx"/><circle cx="18" cy="17" r="3" fill="none" stroke="#FFFFFF" stroke-width="1.8" data-icon="approx"/><path d="M8 17 L12 9 L18 17" fill="none" stroke="#FFFFFF" stroke-width="1.8" data-icon="approx"/>`],
  Yozma: ['approx', box('#E4002B') + `<path d="M7 18 L13 7 L19 18" fill="none" stroke="#FFFFFF" stroke-width="2.4" data-icon="approx"/>`],
  Govee: ['approx', box('#1B1B1B') + `<path d="M7 17 Q13 5 19 17" fill="none" stroke="#00E0C6" stroke-width="2.6" stroke-linecap="round" data-icon="approx"/><circle cx="13" cy="17" r="2" fill="#00E0C6" data-icon="approx"/>`],
  Keychron: ['approx', box('#2B2B2B') + `<rect x="6" y="9" width="14" height="8" rx="1.5" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/><path d="M10 13 L16 13" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  Baseus: ['approx', box('#E60012') + `<circle cx="13" cy="13" r="6.5" fill="none" stroke="#FFFFFF" stroke-width="2.2" data-icon="approx"/><path d="M13 6.5 L13 19.5" stroke="#FFFFFF" stroke-width="2.2" data-icon="approx"/>`],
  Aqara: ['approx', box('#1B9E7A') + `<path d="M7 18 L13 7 L19 18 Z" fill="#FFFFFF" data-icon="approx"/><circle cx="13" cy="14" r="2" fill="#1B9E7A" data-icon="approx"/>`],
  Tapo: ['approx', box('#0071CE') + `<circle cx="13" cy="16" r="4" fill="#FFFFFF" data-icon="approx"/><path d="M8 11 Q13 6 18 11" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  Ember: ['approx', box('#E65C28') + `<path d="M9 8 L17 8 L17 17 L9 17 Z" fill="#FFFFFF" data-icon="approx"/><path d="M11 20 L15 20" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  Namecheap: ['approx', box('#E11B22') + `<path d="M9 17 L9 9 L13 14 L17 9 L17 17" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  Merrell: ['approx', box('#005A9C') + `<path d="M6 16 Q13 9 20 16" fill="none" stroke="#FFFFFF" stroke-width="2.4" data-icon="approx"/><path d="M9 18 L17 18" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
  'Krispy Kreme': ["approx", box('#C8102E') + `<circle cx="13" cy="13" r="7" fill="#FFFFFF" data-icon="approx"/><circle cx="13" cy="13" r="3" fill="#C8102E" data-icon="approx"/>`],
  'SamsClub.com': ["approx", box('#0067B1') + `<circle cx="13" cy="13" r="7" fill="none" stroke="#FFFFFF" stroke-width="2.4" data-icon="approx"/><path d="M9 17 L17 9" stroke="#FFFFFF" stroke-width="2.4" data-icon="approx"/>`],
  JCPenney: ['approx', box('#0060A9') + `<path d="M8 6 L8 20 M18 6 L18 20 M8 13 L18 13" stroke="#FFFFFF" stroke-width="2.6" data-icon="approx"/>`],
  'Coach Outlet': ["approx", box('#B31B1B') + `<path d="M8 18 L8 8 L18 8 L18 18 Z" fill="none" stroke="#FFFFFF" stroke-width="2.2" data-icon="approx"/><path d="M8 12 L18 12" stroke="#FFFFFF" stroke-width="2.2" data-icon="approx"/>`],
};

const EXTRA_MARKS = {
  Subway: ['approx', box('#00843D') + `<path d="M6 16 Q13 7 20 16" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" data-icon="approx"/>`],
  Sonic: ['approx', box('#E4002B') + `<path d="M6 15 L20 15 M9 15 L9 10 Q13 6 17 10 L17 15" fill="none" stroke="#FFFFFF" stroke-width="2" data-icon="approx"/>`],
};
Object.assign(FALLBACKS, EXTRA_MARKS);

const FALLBACK_COLOUR = {
  Amazon: '#232F3E', Walmart: '#0071CE', Target: '#CC0000', 'Best Buy': '#0046BE',
  eBay: '#E53238', Woot: '#008347', 'Macy’s': '#E21A2C', 'Kohl’s': '#111111',
  Costco: '#E31837', 'Sam’s Club': '#0067B1', 'Lowe’s': '#004990', 'Home Depot': '#EE6723',
  Newegg: '#FDBB30', 'B&H Photo': '#003DA5', Dell: '#007DB8', Lenovo: '#E2231A',
  Samsung: '#1428A0', LEGO: '#E3000B', Nike: '#111111', Adidas: '#000000',
  Meijer: '#003DA5', 'Ulta Beauty': '#2E3170', Sephora: '#111111', Chewy: '#1A75BB',
  Wayfair: '#7E1A81', GameStop: '#F15A22', Nordstrom: '#1B1B1B', Staples: '#E31837',
  Petco: '#004B93', Crocs: '#00A3E0', 'Under Armour': '#111111', 'Bath & Body Works': '#243E7B',
  EcoFlow: '#0C6E54', Anker: '#00A0E9', Dyson: '#4B2E83', Shark: '#004C97',
  Ninja: '#111111', Keurig: '#00629B', Casper: '#1B1F3B', Huel: '#1D1D1B',
  CeraVe: '#00529B', Olipop: '#F05A28', Velotric: '#1F1F1F', Yozma: '#E4002B',
  Govee: '#1B1B1B', Keychron: '#2B2B2B', Baseus: '#E60012', Aqara: '#1B9E7A',
  Tapo: '#0071CE', Ember: '#E65C28', Namecheap: '#E11B22', Merrell: '#005A9C',
  'Krispy Kreme': '#C8102E',
  'SamsClub.com': '#0067B1', JCPenney: '#0060A9', 'Coach Outlet': '#B31B1B',
  Subway: '#00843D',
  Sonic: '#E4002B',
};

export function iconOf(store) {
  const entry = FALLBACKS[store];
  if (entry) return svg(entry[1], entry[0]);
  const colour = FALLBACK_COLOUR[store] ?? '#374151';
  const letter = String(store || '?').trim().charAt(0).toUpperCase();
  return svg(`<rect x="0.5" y="0.5" width="25" height="25" rx="6" fill="${colour}" data-icon="approx"/>
    ${rim(6)}
    <text x="13" y="14" text-anchor="middle" font-size="14" font-weight="700" fill="#FFFFFF" data-icon="approx">${letter}</text>`, 'approx');
}

export function iconKind(store) {
  return FALLBACKS[store]?.[0] ?? 'approx';
}
