// Deals 1–24 of the curated set, best cut first. Every price, comparison price and low claim below was printed by
// the feed item named in `source`, and `source.quote` is the sentence of that item which prints both numbers.
// Nothing here was fetched from a store page; the feed text is the only input. `url` stays null unless the item
// itself printed a direct product link on the store's own domain, so a card without one says so rather than
// inventing a link. Verdicts are not stored: app/verdict.js derives them from price, was and lowClaim.

export const deals01 = [
 {
  id: "plush-blanket-wraps-macys",
  title: "Plush Blanket Wraps",
  store: "Macy’s",
  category: "Home",
  price: 9.99,
  was: 40,
  wasMarker: "(Reg. $40",
  url: null,
  seenAt: "2026-11-28T05:00:00Z",
  source: {
   name: "Hip2Save",
   quote: "Plush Blanket Wraps Only $9.99 on Macys.com (Reg. $40) Through November 28th, or while supplies last, head over to Macys.com to snag Black Friday deals on cozy blanket wraps at their LOWEST prices of the season!"
  },
  lowClaim: null,
  code: null,
  endsAt: "November 28"
 },
 {
  id: "jlab-blush-over-ear-headphones-amazon",
  title: "JLab Blush Over-Ear Headphones",
  store: "Amazon",
  category: "Audio",
  price: 24.99,
  was: 100,
  wasMarker: "(Reg. $100",
  url: null,
  seenAt: "2026-11-28T04:55:00Z",
  source: {
   name: "Hip2Save",
   quote: "JLab Blush Over-Ear Headphones Only $24.99 Shipped on Amazon (Reg. $100) + More!"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "amazon-kids-tablet-8-amazon",
  title: "Amazon Kids Tablet 8",
  store: "Amazon",
  category: "Computing",
  price: 130,
  was: 500,
  wasMarker: "(Reg. $500",
  url: null,
  seenAt: "2026-11-27T18:49:26Z",
  source: {
   name: "9to5Toys",
   quote: "Buy for $130 (Reg. $500)"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "farberware-build-a-boards-w-locking-lids-kohls",
  title: "Farberware Build-a-Boards w/ Locking Lids",
  store: "Kohl’s",
  category: "Kitchen & food",
  price: 14.39,
  was: 50,
  wasMarker: "(Reg. $50",
  url: null,
  seenAt: "2026-11-27T11:33:37Z",
  source: {
   name: "Hip2Save",
   quote: "Farberware Build-a-Boards w/ Locking Lids Just $14.39 on Kohls.com (Reg. $50)"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "ancestrydna-origins-kit-amazon",
  title: "AncestryDNA Origins Kit",
  store: "Amazon",
  category: "Health",
  price: 29,
  was: 99,
  wasMarker: "(regularly $99",
  url: null,
  seenAt: "2026-11-27T23:05:00Z",
  source: {
   name: "Hip2Save",
   quote: "For a limited time, hurry over to Amazon where Prime Members can get an AncestryDNA Origins Kit for just $29 shipped (regularly $99)!"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "oeak-women-s-jelly-bras-amazon",
  title: "OEAK Women’s Jelly Bras",
  store: "Amazon",
  category: "Apparel",
  price: 7.83,
  was: 24.99,
  wasMarker: "(regularly $24.99",
  url: null,
  seenAt: "2026-11-27T12:19:00Z",
  source: {
   name: "Hip2Save",
   quote: "For a limited time, head to Amazon where you can score these OEAK Women’s Jelly Bras for as low as $7.83 (regularly $24.99) when you use promo code OW66FMAB at checkout!"
  },
  lowClaim: null,
  code: "OW66FMAB",
  endsAt: null
 },
 {
  id: "usx-mount-full-motion-tv-wall-mount-for-26-65-tvs-at-walmart",
  title: "USX MOUNT Full Motion TV Wall Mount for 26\"–65\" TVs at Walmart",
  store: "Walmart",
  category: "TV & monitors",
  price: 14.99,
  was: 44.99,
  wasMarker: "regular price of $44.99",
  url: null,
  seenAt: "2026-11-28T03:03:54Z",
  source: {
   name: "Slickdeals",
   quote: "You can grab the USX MOUNT Full Motion TV Wall Mount for 26\"–65\" TVs at Walmart for $14.99 (down 67% from the regular price of $44.99) when you apply promo code J42GQW72 at checkout."
  },
  lowClaim: null,
  code: "J42GQW72",
  endsAt: null
 },
 {
  id: "amazon-fire-tv-stick-4k-newest-model-amazon",
  title: "Amazon Fire TV Stick 4K (Newest Model)",
  store: "Amazon",
  category: "TV & monitors",
  price: 20,
  was: 60,
  wasMarker: "(Reg. $60",
  url: null,
  seenAt: "2026-11-27T17:07:58Z",
  source: {
   name: "9to5Toys",
   quote: "Buy for $20 (Reg. $60)"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "freshdew-1500w-ptc-ceramic-space-heater-walmart",
  title: "FRESHDEW 1500W PTC Ceramic Space Heater",
  store: "Walmart",
  category: "Home",
  price: 39.99,
  was: 119.89,
  wasMarker: "(regularly $119.89",
  url: null,
  seenAt: "2026-11-27T02:50:00Z",
  source: {
   name: "Hip2Save",
   quote: "Hurry over to Walmart.com where you can snag this FRESHDEW 1500W PTC Ceramic Space Heater for just $39.99 shipped (regularly $119.89) during Walmart’s Black Friday Sale!"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "girool-15-6-full-hd-touchscreen-digital-calendar-fam-walmart",
  title: "GIROOL 15.6\" Full HD Touchscreen Digital Calendar",
  store: "Walmart",
  category: "Office",
  price: 79.99,
  was: 229.99,
  wasMarker: "(regularly $229.99",
  url: null,
  seenAt: "2026-11-28T02:49:23Z",
  source: {
   name: "Slickdeals",
   quote: "Walmart [ walmart.com ] has the GIROOL 15.6\" Full HD Touchscreen Digital Calendar & Family Planner (Black/White) on sale for $79.99 (regularly $229.99 — ~65% off)."
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "brooklyn-home-goods-foldable-rolling-tote-walmart",
  title: "Brooklyn Home Goods Foldable Rolling Tote",
  store: "Walmart",
  category: "Home",
  price: 19,
  was: 49.99,
  wasMarker: "(regularly $49.99",
  url: null,
  seenAt: "2026-11-28T01:10:00Z",
  source: {
   name: "Hip2Save",
   quote: "Through November 29th, hurry over to Walmart.com where you can snag this Brooklyn Home Goods Foldable Rolling Tote for just $19 (regularly $49.99) during Walmart’s Black Friday Sale!"
  },
  lowClaim: null,
  code: null,
  endsAt: "November 29"
 },
 {
  id: "brooks-running-shoes-woot",
  title: "Brooks Running Shoes",
  store: "Woot",
  category: "Outdoors & fitness",
  price: 53.89,
  was: 140,
  wasMarker: "(Reg. $140",
  url: null,
  seenAt: "2026-11-28T00:25:00Z",
  source: {
   name: "Hip2Save",
   quote: "Brooks Running Shoes From $53.89 Shipped (Reg. $140) – Black Friday Deal!"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "free-people-women-s-sweater-macys",
  title: "Free People Women’s Sweater",
  store: "Macy’s",
  category: "Apparel",
  price: 49.99,
  was: 128,
  wasMarker: "(Reg. $128",
  url: null,
  seenAt: "2026-11-27T11:22:00Z",
  source: {
   name: "Hip2Save",
   quote: "Through November 30th, click over to Macys.com where you can snag this Free People Women’s Oversized Sweater on sale for just $49.99 shipped (regularly $128) as part of their Black Friday Sale!"
  },
  lowClaim: null,
  code: null,
  endsAt: "November 30"
 },
 {
  id: "merkury-innovations-jellyfish-lamp-walmart",
  title: "Merkury Innovations Jellyfish Lamp",
  store: "Walmart",
  category: "Home",
  price: 10,
  was: 25,
  wasMarker: "(regularly $25",
  url: null,
  seenAt: "2026-11-27T13:43:45Z",
  source: {
   name: "Hip2Save",
   quote: "Hurry over to Walmart.com where you can find this Merkury Innovations Jellyfish Lamp for only $10 (regularly $25) as part of their Black Friday Deals!"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "votive-candle-advent-calendar-kohls",
  title: "Votive Candle Advent Calendar",
  store: "Kohl’s",
  category: "Home",
  price: 19.99,
  was: 50,
  wasMarker: "(Reg. $50",
  url: null,
  seenAt: "2026-11-27T15:23:11Z",
  source: {
   name: "Hip2Save",
   quote: "Votive Candle Advent Calendar Just $19.99 on Kohls.com (Reg. $50)"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "ember-smart-mugs-woot",
  title: "Ember Smart Mugs",
  store: "Woot",
  category: "Kitchen & food",
  price: 52.49,
  was: 130,
  wasMarker: "(Reg. $130",
  url: null,
  seenAt: "2026-11-28T04:45:00Z",
  source: {
   name: "Hip2Save",
   quote: "Ember Smart Mugs from $52.49 Shipped for Prime Members (Reg. $130)"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "nanoleaf-light-therapy-face-mask-amazon",
  title: "Nanoleaf Light Therapy Face Mask",
  store: "Amazon",
  category: "Beauty & jewellery",
  price: 99.99,
  was: 249.99,
  wasMarker: "(regularly $249.99",
  url: null,
  seenAt: "2026-11-27T12:54:23Z",
  source: {
   name: "Hip2Save",
   quote: "Through December 2nd, hop over to Amazon where you can snag this Nanoleaf Light Therapy Face Mask for just $99.99 shipped (regularly $249.99) as part of their Black Friday Sale!"
  },
  lowClaim: null,
  code: null,
  endsAt: "December 2"
 },
 {
  id: "amazon-echo-dot-max-amazon",
  title: "Amazon Echo Dot Max",
  store: "Amazon",
  category: "Smart home",
  price: 50,
  was: 120,
  wasMarker: "(Reg. $120",
  url: null,
  seenAt: "2026-11-27T17:16:55Z",
  source: {
   name: "9to5Toys",
   quote: "Buy for $50 (Reg. $120)"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "team-fave-lanc-me-mascaras-amazon",
  title: "Lancôme Mascaras",
  store: "Amazon",
  category: "Beauty & jewellery",
  price: 13,
  was: 30,
  wasMarker: "(Reg. $30",
  url: null,
  seenAt: "2026-11-27T16:12:00Z",
  source: {
   name: "Hip2Save",
   quote: "Lancôme Mascaras from $13 Shipped on Amazon (Reg. $30) Hurry over to Amazon where they are offering some sweet deals on Lancôme Mascaras, plus you can save even more when you opt to Subscribe & Save!"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "nba-2k27-amazon",
  title: "NBA 2K27",
  store: "Amazon",
  category: "Gaming",
  price: 30,
  was: 70,
  wasMarker: "(Reg. $70",
  url: null,
  seenAt: "2026-11-27T14:23:48Z",
  source: {
   name: "9to5Toys",
   quote: "NBA 2K27 $30 (Reg. $70)"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "as-fairy-sheer-mesh-bodysuit-amazon",
  title: "As Fairy Sheer Mesh Bodysuit",
  store: "Amazon",
  category: "Apparel",
  price: 14.99,
  was: 32.99,
  wasMarker: "(regularly $32.99",
  url: null,
  seenAt: "2026-11-27T19:15:23Z",
  source: {
   name: "Hip2Save",
   quote: "Head over to Amazon, where Prime members can score this As Fairy Sheer Mesh Bodysuit for as low as $14.99 shipped (regularly $32.99) with promo code 7VED67MK through December 3rd."
  },
  lowClaim: null,
  code: "7VED67MK",
  endsAt: "December 3"
 },
 {
  id: "bedelite-satin-pillowcase-2-packs-amazon",
  title: "Bedelite Satin Pillowcase 2-Packs",
  store: "Amazon",
  category: "Home",
  price: 3.18,
  was: 6.97,
  wasMarker: "(regularly $6.97",
  url: null,
  seenAt: "2026-11-27T12:31:00Z",
  source: {
   name: "Hip2Save",
   quote: "Through November 30th, dash over to Amazon where Prime Members can grab these Bedelite Satin Pillowcase 2-Packs for as low as $3.18 (regularly $6.97) when you use promo code MB9JP013 at checkout!"
  },
  lowClaim: null,
  code: "MB9JP013",
  endsAt: "November 30"
 },
 {
  id: "fairlife-core-power-26g-protein-milk-shakes-12-packs-amazon",
  title: "Fairlife Core Power 26g Protein Milk Shakes 12-Packs",
  store: "Amazon",
  category: "Kitchen & food",
  price: 19.16,
  was: 40.99,
  wasMarker: "(regularly $40.99",
  url: null,
  seenAt: "2026-11-27T20:45:00Z",
  source: {
   name: "Hip2Save",
   quote: "Hurry over to Amazon where you can score Fairlife Core Power 26g Protein Milk Shakes 12-Packs for just $19.16 shipped (regularly $40.99) when you clip the digital coupon and opt to Subscribe & Save!"
  },
  lowClaim: null,
  code: null,
  endsAt: null
 },
 {
  id: "turandoss-initial-ring-amazon",
  title: "Turandoss Initial Ring",
  store: "Amazon",
  category: "Beauty & jewellery",
  price: 4.79,
  was: 9.99,
  wasMarker: "(regularly $9.99",
  url: null,
  seenAt: "2026-11-28T01:25:00Z",
  source: {
   name: "Hip2Save",
   quote: "Through November 30th, click over to Amazon where Prime members can grab this Turandoss Initial Ring for only $4.79 shipped (regularly $9.99) as part of their Early Black Friday Deals!"
  },
  lowClaim: null,
  code: null,
  endsAt: "November 30"
 }
];
