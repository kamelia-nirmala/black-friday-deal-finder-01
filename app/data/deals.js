// Deals read from the cached RSS files by tools/build_data.mjs. Each one is a product whose own feed text
// stated the price, published at or after 2026-11-27T00:42:00Z. seenAt is the item's <pubDate>; nothing here is dated
// by hand, and no article page or store page was ever fetched.
//
// was is null when the source printed one price only — the deal is then shown as having no price history rather
// than being given an invented comparison. Verdicts are not stored: app/verdict.js derives them from price, was
// and lowClaim at render time, so a badge, its reason and the summary bar cannot disagree.
//
// 361 deals from 9to5Toys, Ben's Bargains, Dealigg, Hip2Save, Money Saving Mom, Passion for Savings, Slickdeals. Rebuild with: node tools/build_data.mjs

export const deals = [
 {
  "id": "plush-blanket-wraps-macys",
  "title": "Plush Blanket Wraps",
  "store": "Macy’s",
  "category": "Toys & games",
  "price": 9.99,
  "was": 40,
  "wasMarker": "(Reg. $40",
  "url": null,
  "seenAt": "2026-11-28T05:00:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 28th, or while supplies last, head over to Macys.com to snag Black Friday deals on cozy blanket wraps at their LOWEST prices of the season! Premier Comfort Cozy Plush Printed Blanket Wrap – 14 styles Jus"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 28"
 },
 {
  "id": "jlab-blush-over-ear-headphones-amazon",
  "title": "JLab Blush Over-Ear Headphones",
  "store": "Amazon",
  "category": "Audio",
  "price": 24.99,
  "was": 100,
  "wasMarker": "(Reg. $100",
  "url": null,
  "seenAt": "2026-11-28T04:55:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "JLab Blush Over-Ear Headphones Only $24.99 Shipped on Amazon (Reg. $100) + More!"
  },
  "lowClaim": null,
  "code": "JLAB15",
  "endsAt": "November 30"
 },
 {
  "id": "ember-smart-mugs-woot",
  "title": "Ember Smart Mugs",
  "store": "Woot",
  "category": "Smart home",
  "price": 52.49,
  "was": 130,
  "wasMarker": "(Reg. $130",
  "url": null,
  "seenAt": "2026-11-28T04:45:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Ember Smart Mugs from $52.49 Shipped for Prime Members (Reg. $130)"
  },
  "lowClaim": null,
  "code": "BIGFRIDAY",
  "endsAt": "December 4"
 },
 {
  "id": "woot-is-offering-this-ember-temperature-control-smar-woot",
  "title": "Woot is offering this Ember Temperature Control Smart Mug 2 10oz",
  "store": "Woot",
  "category": "Smart home",
  "price": 74.99,
  "was": 129.95,
  "wasMarker": "(regularly $129.95",
  "url": null,
  "seenAt": "2026-11-28T04:45:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through December 4th or while supplies last, Woot is offering this Ember Temperature Control Smart Mug 2 10oz for just $74.99 (regularly $129.95)! Even better, through November 29th, new customers can score an extra 30% "
  },
  "lowClaim": null,
  "code": "BIGFRIDAY",
  "endsAt": "December 4"
 },
 {
  "id": "10-pk-energizer-cr2032-3v-lithium-coin-batteries-amazon",
  "title": "10-Pk Energizer CR2032 3V Lithium Coin Batteries",
  "store": "Amazon",
  "category": "Charging & power",
  "price": 6.96,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T04:03:07Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Amazon [ amazon.com ] has 10-Pk Energizer CR2032 3V Lithium Coin Batteries for $6.96 - 5% when you check out via Subscribe & Save = $6.61 ."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "joybright-by-ulta-daisy-delight-beauty-box-ultabeauty",
  "title": "JoyBright by ULTA Daisy Delight Beauty Box",
  "store": "Ulta Beauty",
  "category": "Beauty & jewellery",
  "price": 16.99,
  "was": 29.99,
  "wasMarker": "(regularly $29.99",
  "url": null,
  "seenAt": "2026-11-28T04:00:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 28th, head over to ULTA and score this JoyBright by ULTA Daisy Delight Beauty Box for just $16.99 (regularly $29.99) as part of their Black Friday Sale! Plus, new text subscribers can text ULTA to 95637 "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 28"
 },
 {
  "id": "krispy-kreme-has-another-offer-this-weekend-for-a-do-krispykreme",
  "title": "Krispy Kreme has another offer this weekend for a dozen of any assorted doughnuts",
  "store": "Krispy Kreme",
  "category": "Other",
  "price": 12,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:49:14Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Krispy Kreme has another offer this weekend for a dozen of any assorted doughnuts for $12."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "bosch-dsb5013p-13-piece-daredevil-spade-drill-bit-se-amazon",
  "title": "BOSCH DSB5013P 13-Piece Daredevil Spade Drill Bit Set in Pouch",
  "store": "Amazon",
  "category": "Tools",
  "price": 14.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:48:06Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Amazon [ amazon.com ] has BOSCH DSB5013P 13-Piece Daredevil Spade Drill Bit Set in Pouch for $14.99 ."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "220w-ecarke-inverter-for-milwaukee-18v-batteries-wit-amazon",
  "title": "220W Ecarke Inverter for Milwaukee 18V Batteries with AC Outlet (Tool Only)",
  "store": "Amazon",
  "category": "Charging & power",
  "price": 20,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:48:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Amazon with EcarkeWorks has the 220W Ecarke Inverter for Milwaukee 18V Batteries with AC Outlet (Tool Only) for $20 with free shipping on $35+ or with Prime."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "beekeeper-s-naturals-cough-syrup-amazon",
  "title": "Beekeeper’s Naturals Cough Syrup",
  "store": "Amazon",
  "category": "Health",
  "price": 6,
  "was": 10,
  "wasMarker": "(Reg. $10",
  "url": null,
  "seenAt": "2026-11-28T03:45:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head to Amazon where Prime members can score some nice deals on Beekeeper’s Naturals Cough Syrup 4oz w/ Elderberry Extract when opt to Subscribe & Save! Beekeeper’s Natural Propolis Kids Daytime Cough Syrup $6.99 (reg. $"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "nordictrack-rw900-rower-amazon",
  "title": "NordicTrack RW900 Rower",
  "store": "Amazon",
  "category": "Outdoors & fitness",
  "price": 1424,
  "was": null,
  "wasMarker": null,
  "url": "https://amazon.com/dp/B0193V3DJ6",
  "seenAt": "2026-11-28T03:36:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "NordicTrack RW900 Rower for $1424"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "nordictrack-t-series-16-treadmill-amazon",
  "title": "NordicTrack T Series 16 Treadmill",
  "store": "Amazon",
  "category": "Outdoors & fitness",
  "price": 1039,
  "was": null,
  "wasMarker": null,
  "url": "https://amazon.com/dp/B0193V3DJ6",
  "seenAt": "2026-11-28T03:36:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "NordicTrack T Series 16 Treadmill for $1039"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "nordictrack-t-series-6-5s-treadmill-amazon",
  "title": "NordicTrack T Series 6.5S Treadmill",
  "store": "Amazon",
  "category": "Outdoors & fitness",
  "price": 616,
  "was": null,
  "wasMarker": null,
  "url": "https://amazon.com/dp/B0193V3DJ6",
  "seenAt": "2026-11-28T03:36:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "NordicTrack T Series 6.5S Treadmill for $616"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "whirlpool-washer-lg-dryer-lg-microwave-bundle-lowes",
  "title": "Whirlpool Washer + LG Dryer + LG Microwave Bundle",
  "store": "Lowe’s",
  "category": "Kitchen & food",
  "price": 785.25,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:34:25Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Lowes has Whirlpool Washer + LG Dryer + LG Microwave Bundle on sale for $785.25 when you follow the steps below. Choose free store pickup where available otherwise delivery charge is $39 extra."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "ymmv-package-whirlpool-washer-lg-dryer-lg-microwave--lowes",
  "title": "YMMV Package: Whirlpool Washer + LG Dryer + LG Microwave bundle",
  "store": "Lowe’s",
  "category": "Kitchen & food",
  "price": 785.25,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:34:25Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Lowes [ lowes.com ] has YMMV Package: Whirlpool Washer + LG Dryer + LG Microwave bundle on sale for $785.25 . Choose Free Store pick up where available else delivery charges is $39 extra"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "jhs-3-series-electric-guitar-effects-pedal-various-amazon",
  "title": "JHS 3 Series Electric Guitar Effects Pedal (Various)",
  "store": "Amazon",
  "category": "Electronics & music",
  "price": 74.25,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:28:11Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Amazon [ amazon.com ] has JHS 3 Series Electric Guitar Effects Pedal (Various) for $74.25 ."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "zippo-james-bond-007-windproof-pocket-lighter-brushe-amazon",
  "title": "Zippo James Bond 007 Windproof Pocket Lighter (Brushed Brass)",
  "store": "Amazon",
  "category": "Other",
  "price": 27.71,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:24:05Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Amazon [ amazon.com ] has Zippo James Bond 007 Windproof Pocket Lighter (Brushed Brass) on sale for $27.71 . Shipping is free w/ Prime or on orders $35+."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "gotrax-collapsible-folding-wagon-cart-with-100l-stor-walmart",
  "title": "GOTRAX Collapsible Folding Wagon Cart with 100L Storage & 350LB Capacity (Green or Gray)",
  "store": "Walmart",
  "category": "Home",
  "price": 34,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:23:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Walmart with GOTRAX has the GOTRAX Collapsible Folding Wagon Cart with 100L Storage & 350LB Capacity (Green or Gray) for $34 with free shipping with Walmart+ ( 30-day trial ) or on $35+."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "milescraft-3406-grabberpro-push-block-amazon",
  "title": "Milescraft 3406 GrabberPRO push block",
  "store": "Amazon",
  "category": "Other",
  "price": 22.79,
  "was": null,
  "wasMarker": null,
  "url": "https://amazon.com/dp/B09LKZ1MQJ",
  "seenAt": "2026-11-28T03:15:23Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Amazon has the Milescraft 3406 GrabberPRO push block for $22.79 with free shipping on $35+ or with Prime. Sold and shipped by Amazon."
  },
  "lowClaim": "lowest price yet",
  "code": null,
  "endsAt": null
 },
 {
  "id": "jkhfsah-custom-led-neon-signs-amazon",
  "title": "JKHFSAH Custom LED Neon Signs",
  "store": "Amazon",
  "category": "Other",
  "price": 9.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:15:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 30th, head over to Amazon where you can snag these JKHFSAH Custom LED Neon Signs starting at just $9.99 shipped when you use promo code YXKE1NOI at checkout! Custom LED Neon Sign as low as $19.59 Use pro"
  },
  "lowClaim": null,
  "code": "YXKE1NOI",
  "endsAt": "November 30"
 },
 {
  "id": "george-men-s-flannel-lined-slippers-various-colors-o-walmart",
  "title": "George Men's Flannel Lined Slippers (Various Colors) on clearance",
  "store": "Walmart",
  "category": "Apparel",
  "price": 5,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:14:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Walmart has the George Men's Flannel Lined Slippers (Various Colors) on clearance for $5 with free shipping (no minimum) with Walmart+ ( 30-day free trial ) or on $35+."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "apple-airpods-5-wireless-earbuds-ymmv-meijer",
  "title": "Apple AirPods 5 Wireless Earbuds (YMMV)",
  "store": "Meijer",
  "category": "Audio",
  "price": 69,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:12:04Z",
  "source": {
   "name": "Dealigg",
   "quote": "At Meijer Select Meijer Stores for Perks Member ( free to join ): $129 - $60 clip coupon on the page = $69 Click Here"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "zoom-podtrak-p2-podcast-recorder-with-2-usb-mic-inpu-amazon",
  "title": "Zoom PodTrak P2 Podcast Recorder with 2 USB Mic Inputs & AI Noise Reduction",
  "store": "Amazon",
  "category": "Electronics & music",
  "price": 54,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:12:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Amazon has the Zoom PodTrak P2 Podcast Recorder with 2 USB Mic Inputs & AI Noise Reduction on sale for $54 with free shipping."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "airplane-service-truck-and-hovercraft-ebay",
  "title": "Airplane, Service Truck and Hovercraft",
  "store": "eBay",
  "category": "Toys & games",
  "price": 43,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Airplane, Service Truck and Hovercraft for $43"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "andor-k-2so-ebay",
  "title": "Andor K-2SO",
  "store": "eBay",
  "category": "Toys & games",
  "price": 51,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Andor K-2SO for $51"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "anzellan-starship-ebay",
  "title": "Anzellan Starship",
  "store": "eBay",
  "category": "Toys & games",
  "price": 31,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Anzellan Starship for $31"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "aston-martin-safety-car-amr23-racing-car-ebay",
  "title": "Aston Martin Safety Car & AMR23 Racing Car",
  "store": "eBay",
  "category": "Toys & games",
  "price": 14,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Aston Martin Safety Car & AMR23 Racing Car for $14"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "bmw-m4-gt3-evo-race-car-ebay",
  "title": "BMW M4 GT3 EVO Race Car",
  "store": "eBay",
  "category": "Toys & games",
  "price": 34,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "BMW M4 GT3 EVO Race Car for $34"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "book-nook-hogwarts-express-ebay",
  "title": "Book Nook: Hogwarts Express",
  "store": "eBay",
  "category": "Toys & games",
  "price": 64,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Book Nook: Hogwarts Express for $64"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "botanical-water-lilies-ebay",
  "title": "Botanical Water Lilies",
  "store": "eBay",
  "category": "Toys & games",
  "price": 20,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Botanical Water Lilies for $20"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "bouquet-of-roses-ebay",
  "title": "Bouquet of Roses",
  "store": "eBay",
  "category": "Toys & games",
  "price": 33,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Bouquet of Roses for $33"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "coast-guard-helicopter-set-ebay",
  "title": "Coast Guard Helicopter Set",
  "store": "eBay",
  "category": "Toys & games",
  "price": 34,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Coast Guard Helicopter Set for $34"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "dark-flower-arrangement-ebay",
  "title": "Dark Flower Arrangement",
  "store": "eBay",
  "category": "Toys & games",
  "price": 38,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Dark Flower Arrangement for $38"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "dobby-the-free-elf-set-ebay",
  "title": "Dobby the Free Elf Set",
  "store": "eBay",
  "category": "Toys & games",
  "price": 17,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Dobby the Free Elf Set for $17"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "dodge-viper-gts-r-sports-car-ebay",
  "title": "Dodge Viper GTS-R Sports Car",
  "store": "eBay",
  "category": "Toys & games",
  "price": 34,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Dodge Viper GTS-R Sports Car for $34"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "f1-pit-stop-pit-crew-with-ferrari-ca-r-ebay",
  "title": "F1 Pit Stop & Pit Crew with Ferrari Ca r",
  "store": "eBay",
  "category": "Toys & games",
  "price": 17,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "F1 Pit Stop & Pit Crew with Ferrari Ca r for $17"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "ferrari-sf-24-f1-race-car-ebay",
  "title": "Ferrari SF-24 F1 Race Car",
  "store": "eBay",
  "category": "Toys & games",
  "price": 14,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Ferrari SF-24 F1 Race Car for $14"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "grogu-with-hover-pram-ebay",
  "title": "Grogu with Hover Pram",
  "store": "eBay",
  "category": "Toys & games",
  "price": 50,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Grogu with Hover Pram for $50"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "hagrid-harry-s-privet-drive-escape-ebay",
  "title": "Hagrid & Harry's Privet Drive Escape",
  "store": "eBay",
  "category": "Toys & games",
  "price": 14,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Hagrid & Harry's Privet Drive Escape for $14"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "jeep-wrangler-rubicon-ebay",
  "title": "Jeep Wrangler Rubicon",
  "store": "eBay",
  "category": "Toys & games",
  "price": 30,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Jeep Wrangler Rubicon for $30"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "ken-block-s-65-ford-mustang-hoonicorn-v-1-ebay",
  "title": "Ken Block's '65 Ford Mustang Hoonicorn V 1",
  "store": "eBay",
  "category": "Toys & games",
  "price": 20,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Ken Block's '65 Ford Mustang Hoonicorn V 1 for $20"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "knockturn-alley-wizarding-shops-ebay",
  "title": "Knockturn Alley Wizarding Shops",
  "store": "eBay",
  "category": "Toys & games",
  "price": 61,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Knockturn Alley Wizarding Shops for $61"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "lego-batman-batman-logo-set-ebay",
  "title": "LEGO Batman Batman Logo Set",
  "store": "eBay",
  "category": "Toys & games",
  "price": 46,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "LEGO Batman Batman Logo Set for $46"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "lego-marvel-ravager-jumpsuit-groot-ebay",
  "title": "LEGO Marvel Ravager Jumpsuit Groot",
  "store": "eBay",
  "category": "Toys & games",
  "price": 23,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "LEGO Marvel Ravager Jumpsuit Groot for $23"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "lego-one-piece-gum-gum-fruit-ebay",
  "title": "LEGO One Piece Gum Gum Fruit",
  "store": "eBay",
  "category": "Toys & games",
  "price": 28,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "LEGO One Piece Gum Gum Fruit for $28"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "lego-pokemon-eevee-and-lapras-treasure-hunt-ebay",
  "title": "LEGO Pokemon Eevee and Lapras Treasure Hunt",
  "store": "eBay",
  "category": "Toys & games",
  "price": 30,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "LEGO Pokemon Eevee and Lapras Treasure Hunt for $30"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "lord-of-the-rings-sauron-s-helmet-ebay",
  "title": "Lord of the Rings: Sauron's Helmet",
  "store": "eBay",
  "category": "Beauty & jewellery",
  "price": 45,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Lord of the Rings: Sauron's Helmet for $45"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "luke-s-landspeeder-ebay",
  "title": "Luke's Landspeeder",
  "store": "eBay",
  "category": "Toys & games",
  "price": 19,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Luke's Landspeeder for $19"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "magnolia-branches-ebay",
  "title": "Magnolia Branches",
  "store": "eBay",
  "category": "Toys & games",
  "price": 20,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Magnolia Branches for $20"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "millennium-falcon-ebay",
  "title": "Millennium Falcon",
  "store": "eBay",
  "category": "Toys & games",
  "price": 51,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Millennium Falcon for $51"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "neom-mclaren-racing-gift-se-t-ebay",
  "title": "NEOM McLaren Racing Gift Se t",
  "store": "eBay",
  "category": "Toys & games",
  "price": 48,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "NEOM McLaren Racing Gift Se t for $48"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "tipping-dump-truck-set-ebay",
  "title": "Tipping Dump Truck Set",
  "store": "eBay",
  "category": "Toys & games",
  "price": 29,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Tipping Dump Truck Set for $29"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "yoda-bust-set-ebay",
  "title": "Yoda Bust Set",
  "store": "eBay",
  "category": "Toys & games",
  "price": 22,
  "was": null,
  "wasMarker": null,
  "url": "https://ebay.com/itm/117203963776",
  "seenAt": "2026-11-28T03:08:00Z",
  "source": {
   "name": "Ben's Bargains",
   "quote": "Yoda Bust Set for $22"
  },
  "lowClaim": null,
  "code": "VIPNOVTAKE8",
  "endsAt": "12/2"
 },
 {
  "id": "usx-mount-full-motion-tv-wall-mount-for-26-65-tvs-ho-walmart",
  "title": "USX MOUNT Full Motion TV Wall Mount for 26-65\" TVs, Hold up to 110lbs",
  "store": "Walmart",
  "category": "TV & monitors",
  "price": 14.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:05:25Z",
  "source": {
   "name": "Dealigg",
   "quote": "At Walmart USX MOUNT via Walmart: $22.87 - Sign in and click \"Save an extra $1.88\" offer on product page - $6 promo code J42GQW72 at checkout = $14.99 Click Here"
  },
  "lowClaim": null,
  "code": "J42GQW72",
  "endsAt": null
 },
 {
  "id": "usx-mount-full-motion-tv-wall-mount-for-26-65-tvs-at-walmart",
  "title": "USX MOUNT Full Motion TV Wall Mount for 26\"–65\" TVs at Walmart",
  "store": "Walmart",
  "category": "TV & monitors",
  "price": 14.99,
  "was": 44.99,
  "wasMarker": "regular price of $44.99",
  "url": null,
  "seenAt": "2026-11-28T03:03:54Z",
  "source": {
   "name": "Slickdeals",
   "quote": "You can grab the USX MOUNT Full Motion TV Wall Mount for 26\"–65\" TVs at Walmart for $14.99 (down 67% from the regular price of $44.99) when you apply promo code J42GQW72 at checkout. This heavy-gauge six-arm steel mount "
  },
  "lowClaim": null,
  "code": "J42GQW72",
  "endsAt": null
 },
 {
  "id": "8-4-oz-mccormick-lemon-butter-dill-seafood-sauce-amazon",
  "title": "8.4-Oz McCormick Lemon Butter Dill Seafood Sauce",
  "store": "Amazon",
  "category": "Kitchen & food",
  "price": 2.67,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T03:00:22Z",
  "source": {
   "name": "Dealigg",
   "quote": "At Amazon.com $4.44 - 35% with clip coupon on product page (for first S&S order, YMMV) - 5% with Subscribe & Save = $2.67 Click Here"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "vipoutlet-via-ebay-video-game-sale-yakuza-0-switch-2-ebay",
  "title": "vipoutlet via eBay - Video Game Sale: Yakuza 0 (Switch 2)",
  "store": "eBay",
  "category": "Gaming",
  "price": 21.16,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:56:56Z",
  "source": {
   "name": "Dealigg",
   "quote": "vipoutlet via eBay - Video Game Sale: Yakuza 0 (Switch 2) $21.15, Rise of the Ronin (PS5) $18 & More for $21.16"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "2-5-oz-estee-lauder-beautiful-eau-de-parfum-woot",
  "title": "2.5 oz Estee Lauder Beautiful Eau de Parfum",
  "store": "Woot",
  "category": "Beauty & jewellery",
  "price": 23.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:54:19Z",
  "source": {
   "name": "Dealigg",
   "quote": "At Woot $29.99 - 20% w/ Woot Promo Code BIGFRIDAY [Exp. 11/29/26 at 11:58pm CT] = $23.99. Click Here"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "11/29/26"
 },
 {
  "id": "foukus-500-lb-folding-hand-truck-dolly-w-6-wheels-2--walmart",
  "title": "Foukus 500-Lb Folding Hand Truck Dolly w/ 6 Wheels & 2 Elastic Ropes (Black)",
  "store": "Walmart",
  "category": "Outdoors & fitness",
  "price": 32.29,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:52:53Z",
  "source": {
   "name": "Slickdeals",
   "quote": "FOUKUS via Walmart [ walmart.com ] has Foukus 500-Lb Folding Hand Truck Dolly w/ 6 Wheels & 2 Elastic Ropes (Black) on sale for $32.29 . Shipping is free w/ Walmart+ ( $1 trial available [ walmart.com ] ) or on orders $3"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "foukus-folding-hand-truck-utility-dolly-w-6-wheels-2-walmart",
  "title": "Foukus Folding Hand Truck Utility Dolly w/ 6 Wheels & 2 Elastic Ropes",
  "store": "Walmart",
  "category": "Outdoors & fitness",
  "price": 32.29,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:52:53Z",
  "source": {
   "name": "Slickdeals",
   "quote": "FOUKUS via Walmart has Foukus Folding Hand Truck Utility Dolly w/ 6 Wheels & 2 Elastic Ropes on sale for $32.29 . Shipping is free with Walmart+ ( 30-day trial for $1 ) or orders $35 or more, or select store pickup where"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "for-select-accounts-8-4-oz-mccormick-lemon-butter-di-amazon",
  "title": "for Select Accounts: 8.4-Oz McCormick Lemon Butter Dill Seafood Sauce",
  "store": "Amazon",
  "category": "Kitchen & food",
  "price": 4.44,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:51:20Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Amazon has for Select Accounts: 8.4-Oz McCormick Lemon Butter Dill Seafood Sauce on sale for $4.44 - $1.55 when you 'clip' the 35% off Subscribe & Save coupon on product page - $0.22 (5% off) when you check out via Subsc"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "kitchenaid-ksm150ps-artisan-5-qt-stand-mixer-get-kohls",
  "title": "KitchenAid KSM150PS Artisan 5-qt. Stand Mixer + Get",
  "store": "Kohl’s",
  "category": "Kitchen & food",
  "price": 349.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:49:48Z",
  "source": {
   "name": "Dealigg",
   "quote": "KitchenAid KSM150PS Artisan 5-qt. Stand Mixer + Get $90 Kohl's Cash for $349.99"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "girool-15-6-full-hd-touchscreen-digital-calendar-fam-walmart",
  "title": "GIROOL 15.6\" Full HD Touchscreen Digital Calendar & Family Planner (Black/White)",
  "store": "Walmart",
  "category": "Home",
  "price": 79.99,
  "was": 229.99,
  "wasMarker": "(regularly $229.99",
  "url": null,
  "seenAt": "2026-11-28T02:49:23Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Walmart [ walmart.com ] has the GIROOL 15.6\" Full HD Touchscreen Digital Calendar & Family Planner (Black/White) on sale for $79.99 (regularly $229.99 — ~65% off). Shipping is free."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "6-7-oz-hydro-flask-micro-water-bottle-agave-green-amazon",
  "title": "6.7-Oz Hydro Flask Micro Water Bottle (Agave Green)",
  "store": "Amazon",
  "category": "Kitchen & food",
  "price": 14.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:47:59Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Amazon has 6.7-Oz Hydro Flask Micro Water Bottle (Agave Green) on sale for $14.99 . Shipping is free w/ Prime or on $35+ orders."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "hydro-flask-6-7-oz-micro-hydro-insulated-stainless-s-amazon",
  "title": "Hydro Flask 6.7-Oz Micro Hydro Insulated Stainless Steel Bottle (Agave Green)",
  "store": "Amazon",
  "category": "Kitchen & food",
  "price": 14.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:47:59Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Amazon [ amazon.com ] has Hydro Flask 6.7-Oz Micro Hydro Insulated Stainless Steel Bottle (Agave Green) on sale for $14.99 . Shipping is free w/ Prime or on orders $35+."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "bose-soundlink-micro-2nd-gen-portable-bluetooth-spea-amazon",
  "title": "Bose SoundLink Micro 2nd Gen Portable Bluetooth Speaker (Various)",
  "store": "Amazon",
  "category": "Audio",
  "price": 79,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:46:46Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Amazon [ amazon.com ] has Bose SoundLink Micro 2nd Gen Portable Bluetooth Speaker (Various) on sale for $79 . Shipping is free ."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "cs-celersport-socks-6-packs-amazon",
  "title": "CS CelerSport Socks 6-Packs",
  "store": "Amazon",
  "category": "Apparel",
  "price": 12.99,
  "was": 24.99,
  "wasMarker": "(regularly $24.99",
  "url": null,
  "seenAt": "2026-11-28T02:45:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 29th, hurry over to Amazon where you can still snag CS CelerSport Socks 6-Packs for as low as $12.99 (regularly $24.99) during their Black Friday Sale! Reviewers are constantly comparing these socks to t"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "5-oz-aplenty-cookies-cream-rolled-wafers-amazon",
  "title": "5-Oz Aplenty Cookies & Cream Rolled Wafers",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 1.91,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:38:04Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Amazon [ amazon.com ] has 5-Oz Aplenty Cookies & Cream Rolled Wafers on sale for $1.91 - 5% off when you checkout via Subscribe & Save = $1.81 . Shipping is free w/ Prime or on orders $35+."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "reolink-omvi-x16-poe-triple-lens-ptz-security-camera-amazon",
  "title": "REOLINK OMVI X16 PoE Triple-Lens PTZ Security Camera with 16X Optical Zoom",
  "store": "Amazon",
  "category": "Smart home",
  "price": 475.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:35:55Z",
  "source": {
   "name": "Dealigg",
   "quote": "REOLINK OMVI X16 PoE Triple-Lens PTZ Security Camera with 16X Optical Zoom for $475.99"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "watch-ebay-live-score-luxury-gifts-ebay",
  "title": "Watch eBay Live & Score Luxury Gifts",
  "store": "eBay",
  "category": "Phones & wearables",
  "price": 1,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:35:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Looking for incredible deals? From now through November 30th, check out eBay Live’s Black Friday & Cyber Monday Event! It’s a highly interactive, livestream shopping experience where you can shop curated events hosted by"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30"
 },
 {
  "id": "nike-women-s-winflo-12-road-running-sneakers-3-color-nike",
  "title": "Nike Women's Winflo 12 Road Running Sneakers (3 Colors)",
  "store": "Nike",
  "category": "Apparel",
  "price": 85.97,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:28:29Z",
  "source": {
   "name": "Slickdeals",
   "quote": "Nike [ nike.com ] has Nike Women's Winflo 12 Road Running Sneakers (3 Colors) on sale for $85.97 - 25% off when you apply promo code BFRIDAY at checkout = $64.48 . Shipping is free for Nike Members ( free to join [ nike."
  },
  "lowClaim": null,
  "code": "BFRIDAY",
  "endsAt": null
 },
 {
  "id": "msi-49-curved-oled-display-144hz-0-03ms-gaming-monit-samsclub",
  "title": "MSI 49\" Curved OLED Display, 144Hz 0.03ms, Gaming Monitor",
  "store": "Sam’s Club",
  "category": "TV & monitors",
  "price": 599,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:25:05Z",
  "source": {
   "name": "Dealigg",
   "quote": "MSI 49\" Curved OLED Display, 144Hz 0.03ms, Gaming Monitor for $599"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "medicube-black-friday-sale-on-amazon-viral-collagen--amazon",
  "title": "medicube Black Friday Sale on Amazon | Viral Collagen Jelly Cream",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 7.68,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:15:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "medicube Black Friday Sale on Amazon | Viral Collagen Jelly Cream Only $7.68 Shipped"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30"
 },
 {
  "id": "34-samsung-odyssey-g55t-wqhd-165hz-1ms-mprt-amd-free-walmart",
  "title": "34\" Samsung Odyssey G55T WQHD 165Hz 1ms(MPRT) AMD FreeSync HDR Curved Gaming Monitor",
  "store": "Walmart",
  "category": "TV & monitors",
  "price": 179,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:11:03Z",
  "source": {
   "name": "Dealigg",
   "quote": "34\" Samsung Odyssey G55T WQHD 165Hz 1ms(MPRT) AMD FreeSync HDR Curved Gaming Monitor for $179"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "10-tool-ryobi-one-18v-cordless-combo-kit-with-3-batt-homedepot",
  "title": "10-Tool RYOBI ONE+18V Cordless Combo Kit with (3) Batteries and Charger",
  "store": "Home Depot",
  "category": "Charging & power",
  "price": 389,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:07:33Z",
  "source": {
   "name": "Dealigg",
   "quote": "10-Tool RYOBI ONE+18V Cordless Combo Kit with (3) Batteries and Charger for $389"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "at-bj-s-black-friday-deal-join-samsung",
  "title": "At BJ's Black Friday Deal: Join",
  "store": "Samsung",
  "category": "Computing",
  "price": 10,
  "was": 60,
  "wasMarker": "(regularly $60",
  "url": null,
  "seenAt": "2026-11-28T02:06:00Z",
  "source": {
   "name": "Dealigg",
   "quote": "At BJ's Black Friday Deal: Join for just $10 (regularly $60) for a 1-year BJ's Club membership with BJ's Easy Renewal� for new members only Click Here"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "usb-c-charging-cables-3-pack-amazon",
  "title": "USB-C Charging Cables 3-Pack",
  "store": "Amazon",
  "category": "Charging & power",
  "price": 3.43,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:05:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Dash over to Amazon where you can score sweet deals on USB-C Charging Cables with the promo codes below! DFLASHS USB-C to USB-C Cable 3′ Braided 3-Pack $6.87 (reg. $8.99) – Prime member price! Use promo code LWO7BBOP Fin"
  },
  "lowClaim": null,
  "code": "LWO7BBOP",
  "endsAt": null
 },
 {
  "id": "nike-men-s-air-force-1-07-sneakers-white-white-nike",
  "title": "Nike Men's Air Force 1 '07 Sneakers (White/White)",
  "store": "Nike",
  "category": "Apparel",
  "price": 69,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:03:48Z",
  "source": {
   "name": "Dealigg",
   "quote": "Nike Men's Air Force 1 '07 Sneakers (White/White) for $69"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "eufy-security-smart-lock-c220-fingerprint-keyless-en-amazon",
  "title": "eufy Security Smart Lock C220, Fingerprint Keyless Entry Door Lock (Black, T8506)",
  "store": "Amazon",
  "category": "Smart home",
  "price": 79.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T02:00:00Z",
  "source": {
   "name": "Dealigg",
   "quote": "At Amazon.com Anker EufyHome via Amazon: $89.99 - $10 w/ 'clip' coupon on product page = $79.99 Click Here"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "hanes-men-s-ecosmart-fleece-crewneck-sweatshirt-vari-amazon",
  "title": "Hanes Men's EcoSmart Fleece Crewneck Sweatshirt (Various)",
  "store": "Amazon",
  "category": "Apparel",
  "price": 5.76,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T01:55:07Z",
  "source": {
   "name": "Dealigg",
   "quote": "Hanes Men's EcoSmart Fleece Crewneck Sweatshirt (Various) from $5.76 for $5.76."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "on-hoka-running-shoes-sale-free-shipping-styles-woot",
  "title": "On & Hoka Running Shoes Sale + Free Shipping | Styles",
  "store": "Woot",
  "category": "Apparel",
  "price": 66.49,
  "was": 120,
  "wasMarker": "(Reg. $120",
  "url": null,
  "seenAt": "2026-11-28T01:50:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "On & Hoka Running Shoes Sale + Free Shipping | Styles from $66.49 Shipped (Reg. $120)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 28"
 },
 {
  "id": "astercook-heavy-duty-kitchen-shears-3-pack-amazon",
  "title": "Astercook Heavy Duty Kitchen Shears 3-Pack",
  "store": "Amazon",
  "category": "Kitchen & food",
  "price": 9.48,
  "was": 14.99,
  "wasMarker": "(regularly $14.99",
  "url": null,
  "seenAt": "2026-11-28T01:45:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hop on over to Amazon where you can score this Astercook Heavy Duty Kitchen Shears 3-Pack for just $9.48 (regularly $14.99)! Heavy Duty Kitchen Shears 3-Pack Only $9.48 (reg. $14.99) – just $3.16 each! Head this way for "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "resident-evil-requiem-amazon-exclusive-edition-ninte-amazon",
  "title": "Resident Evil Requiem Amazon Exclusive Edition - Nintendo Switch 2 + 2-Sided Poster",
  "store": "Amazon",
  "category": "Gaming",
  "price": 39.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T01:41:46Z",
  "source": {
   "name": "Dealigg",
   "quote": "Resident Evil Requiem Amazon Exclusive Edition - Nintendo Switch 2 + 2-Sided Poster for $39.99"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "sonic-x-shadow-generations-nintendo-switch-2-amazon",
  "title": "Sonic X Shadow Generations - Nintendo Switch 2",
  "store": "Amazon",
  "category": "Gaming",
  "price": 15,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T01:41:44Z",
  "source": {
   "name": "Dealigg",
   "quote": "Sonic X Shadow Generations - Nintendo Switch 2 for $15"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "cordless-leaf-blower-set-w-2-batteries-amazon",
  "title": "Cordless Leaf Blower Set w/ 2 Batteries",
  "store": "Amazon",
  "category": "Charging & power",
  "price": 35.99,
  "was": 60,
  "wasMarker": "(Reg. $60",
  "url": null,
  "seenAt": "2026-11-28T01:40:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head over to Amazon where you can grab this Plymax Cordless Handheld Leaf Blower w/ 2 Batteries & Charger for just $35.99 shipped (regularly $59.99) when you use promo code 25RC2IRU at checkout! Plyma"
  },
  "lowClaim": null,
  "code": "25RC2IRU",
  "endsAt": null
 },
 {
  "id": "plymax-cordless-handheld-leaf-blower-w-2-batteries-c-amazon",
  "title": "Plymax Cordless Handheld Leaf Blower w/ 2 Batteries & Charger",
  "store": "Amazon",
  "category": "Charging & power",
  "price": 35.99,
  "was": 59.99,
  "wasMarker": "(regularly $59.99",
  "url": null,
  "seenAt": "2026-11-28T01:40:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head over to Amazon where you can grab this Plymax Cordless Handheld Leaf Blower w/ 2 Batteries & Charger for just $35.99 shipped (regularly $59.99) when you use promo code 25RC2IRU at checkout! Plyma"
  },
  "lowClaim": null,
  "code": "25RC2IRU",
  "endsAt": null
 },
 {
  "id": "blood-of-dawnwalker-playstation-5-walmart",
  "title": "Blood of Dawnwalker, PlayStation 5",
  "store": "Walmart",
  "category": "Gaming",
  "price": 30,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T01:38:10Z",
  "source": {
   "name": "Dealigg",
   "quote": "The Blood of Dawnwalker, PlayStation 5 for $30"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "2x-16-oz-blue-buffalo-health-bars-pumpkin-cinnamon-d-amazon",
  "title": "2x 16-Oz Blue Buffalo Health Bars Pumpkin & Cinnamon Dog Biscuits",
  "store": "Amazon",
  "category": "Pets",
  "price": 4.48,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T01:37:06Z",
  "source": {
   "name": "Dealigg",
   "quote": "At Amazon.com 2 for $9.96 - $4.98 (50% off) when you \"redeem\" Discount: Get 2 for the price of 1 on product page or Apply Promo Code 99E2C6CB at checkout - 5% with Subscribe & Save = 2 for $4.48 Click Here"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "tcl-55-inch-qm6k-series-qled-mini-led-4k-hdr-smart-g-amazon",
  "title": "TCL 55 Inch QM6K Series QLED Mini LED 4K HDR Smart Google TV",
  "store": "Amazon",
  "category": "TV & monitors",
  "price": 447.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T01:29:56Z",
  "source": {
   "name": "Dealigg",
   "quote": "TCL 55 Inch QM6K Series QLED Mini LED 4K HDR Smart Google TV $447.99, 50-Inch $397.99 for $447.99"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "klein-tools-cl320kit-hvac-kit-for-hvac-testing-woot",
  "title": "Klein Tools CL320KIT HVAC Kit for HVAC Testing",
  "store": "Woot",
  "category": "Tools",
  "price": 79.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T01:27:46Z",
  "source": {
   "name": "Dealigg",
   "quote": "At Woot $99.99 - 20% w/ woot coupon code BIGFRIDAY at checkout = $79.99. Click Here"
  },
  "lowClaim": null,
  "code": "BIGFRIDAY",
  "endsAt": null
 },
 {
  "id": "cap-rubber-coated-hex-dumbbell-weights-15-lb-amazon",
  "title": "CAP Rubber-Coated Hex Dumbbell Weights: 15-lb",
  "store": "Amazon",
  "category": "Outdoors & fitness",
  "price": 11.29,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T01:25:46Z",
  "source": {
   "name": "Dealigg",
   "quote": "CAP Rubber-Coated Hex Dumbbell Weights: 15-lb $15.95, 12-lb $12.60, 10-lb $11, 50-lb $53.19 & More for $11.29"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "initial-rings-amazon",
  "title": "Initial Rings",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 4.79,
  "was": 10,
  "wasMarker": "(Regularly $10",
  "url": null,
  "seenAt": "2026-11-28T01:25:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 30th, click over to Amazon where Prime members can grab this Turandoss Initial Ring for only $4.79 shipped (regularly $9.99) as part of their Early Black Friday Deals! Initial Ring Only $4.79 shipped (re"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30"
 },
 {
  "id": "turandoss-initial-ring-amazon",
  "title": "Turandoss Initial Ring",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 4.79,
  "was": 9.99,
  "wasMarker": "(regularly $9.99",
  "url": null,
  "seenAt": "2026-11-28T01:25:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 30th, click over to Amazon where Prime members can grab this Turandoss Initial Ring for only $4.79 shipped (regularly $9.99) as part of their Early Black Friday Deals! Initial Ring Only $4.79 shipped (re"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30"
 },
 {
  "id": "wireless-label-maker-amazon",
  "title": "Wireless Label Maker",
  "store": "Amazon",
  "category": "Office",
  "price": 7,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T01:15:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, dash over to Amazon where you can grab this NIIMBOT Wireless Label Maker in White for just $7.19 when you use our exclusive promo code HIP2SAVE719 at checkout! That’s the lowest price we’ve seen! Plea"
  },
  "lowClaim": "lowest price yet",
  "code": "HIP2SAVE719",
  "endsAt": null
 },
 {
  "id": "brooklyn-home-goods-foldable-rolling-tote-walmart",
  "title": "Brooklyn Home Goods Foldable Rolling Tote",
  "store": "Walmart",
  "category": "Home",
  "price": 19,
  "was": 49.99,
  "wasMarker": "(regularly $49.99",
  "url": null,
  "seenAt": "2026-11-28T01:10:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 29th, hurry over to Walmart.com where you can snag this Brooklyn Home Goods Foldable Rolling Tote for just $19 (regularly $49.99) during Walmart’s Black Friday Sale! This deal will be available in-store "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "glocusent-mini-white-noise-machine-amazon",
  "title": "Glocusent Mini White Noise Machine",
  "store": "Amazon",
  "category": "Home",
  "price": 4.99,
  "was": 9.99,
  "wasMarker": "(regularly $9.99",
  "url": null,
  "seenAt": "2026-11-28T01:05:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, dash over to Amazon where you can snag this Glocusent Mini White Noise Machine for just $4.99 (regularly $9.99) when you use promo code TMLSI963 at checkout as part of their Black Friday Sale! Mini Wh"
  },
  "lowClaim": null,
  "code": "TMLSI963",
  "endsAt": null
 },
 {
  "id": "mini-white-noise-machine-amazon",
  "title": "Mini White Noise Machine",
  "store": "Amazon",
  "category": "Home",
  "price": 4.99,
  "was": 10,
  "wasMarker": "(Reg. $10",
  "url": null,
  "seenAt": "2026-11-28T01:05:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, dash over to Amazon where you can snag this Glocusent Mini White Noise Machine for just $4.99 (regularly $9.99) when you use promo code TMLSI963 at checkout as part of their Black Friday Sale! Mini Wh"
  },
  "lowClaim": null,
  "code": "TMLSI963",
  "endsAt": null
 },
 {
  "id": "adorable-gold-plated-bow-necklace-amazon",
  "title": "adorable gold-plated Bow Necklace",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 4.99,
  "was": 10,
  "wasMarker": "(regularly $10",
  "url": null,
  "seenAt": "2026-11-28T01:00:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 26th or while supplies last, head over to Amazon and snag this adorable gold-plated Bow Necklace for just $4.99 when you enter the promo code Z0X1JJ60 at checkout (regularly $10+). Please note that Prime"
  },
  "lowClaim": null,
  "code": "Z0X1JJ60",
  "endsAt": "November 26"
 },
 {
  "id": "bow-necklace-amazon",
  "title": "Bow Necklace",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 4.99,
  "was": 10,
  "wasMarker": "(Reg. $10",
  "url": null,
  "seenAt": "2026-11-28T01:00:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 26th or while supplies last, head over to Amazon and snag this adorable gold-plated Bow Necklace for just $4.99 when you enter the promo code Z0X1JJ60 at checkout (regularly $10+). Please note that Prime"
  },
  "lowClaim": null,
  "code": "Z0X1JJ60",
  "endsAt": "November 26"
 },
 {
  "id": "shark-neverchange-compact-pro-air-purifier-in-select-amazon",
  "title": "Shark NeverChange Compact Pro Air Purifier in select colors",
  "store": "Amazon",
  "category": "Smart home",
  "price": 129.99,
  "was": 179.99,
  "wasMarker": "(regularly $179.99",
  "url": null,
  "seenAt": "2026-11-28T00:35:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head over to Amazon where you can grab the Shark NeverChange Compact Pro Air Purifier in select colors for just $129.99 shipped (regularly $179.99)! Shark NeverChange Air Purifier – 250sq. ft. Just $1"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "brooks-running-shoes-woot",
  "title": "Brooks Running Shoes",
  "store": "Woot",
  "category": "Apparel",
  "price": 53.89,
  "was": 140,
  "wasMarker": "(Reg. $140",
  "url": null,
  "seenAt": "2026-11-28T00:25:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Brooks Running Shoes From $53.89 Shipped (Reg. $140) – Black Friday Deal!"
  },
  "lowClaim": null,
  "code": "BIGFRIDAY",
  "endsAt": "December 3"
 },
 {
  "id": "dyson-v8-cyclone-car-cleaning-kit-cordless-vacuum-amazon",
  "title": "Dyson V8 Cyclone + Car Cleaning Kit Cordless Vacuum",
  "store": "Amazon",
  "category": "Smart home",
  "price": 299.99,
  "was": 449.99,
  "wasMarker": "Reg. $449.99",
  "url": null,
  "seenAt": "2026-11-28T00:17:55Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Walmart has the Dyson V8 Cyclone + Car Cleaning Kit Cordless Vacuum on sale for $299.99. Reg. $449.99"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "dyson-v9-motorbar-cordless-vacuum-amazon",
  "title": "Dyson V9 Motorbar Cordless Vacuum",
  "store": "Amazon",
  "category": "Smart home",
  "price": 269.95,
  "was": 599,
  "wasMarker": "Reg. $599",
  "url": null,
  "seenAt": "2026-11-28T00:17:55Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Amazon has the Dyson V9 Motorbar Cordless Vacuum on sale for $269.95! Reg. $599"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "early-bf-deals-and-that-includes-the-dyson-v10-cyclo-amazon",
  "title": "Early BF Deals and that includes the Dyson V10 Cyclone V10 Cordless Stick Vacuum",
  "store": "Amazon",
  "category": "Smart home",
  "price": 329.99,
  "was": 479.99,
  "wasMarker": "(Reg $479.99",
  "url": null,
  "seenAt": "2026-11-28T00:17:55Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Amazon has Early BF Deals and that includes the Dyson V10 Cyclone V10 Cordless Stick Vacuum for $329.99 (Reg $479.99)."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "rainbow-colored-pencils-12-pack-amazon",
  "title": "Rainbow Colored Pencils 12-Pack",
  "store": "Amazon",
  "category": "Office",
  "price": 2.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-28T00:15:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head over to Amazon where Prime Members can grab this Rainbow Colored Pencils 12-Pack for just $2.99 shipped. FilmHOO 12-Count Rainbow Colored Pencils $2.99 (reg. $4.99) – Prime Member price! Opt to S"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "dunkin-refreshers-drink-mix-40-count-variety-pack-amazon",
  "title": "Dunkin’ Refreshers Drink Mix 40-Count Variety Pack",
  "store": "Amazon",
  "category": "Kitchen & food",
  "price": 7.5,
  "was": 11.28,
  "wasMarker": "(regularly $11.28",
  "url": null,
  "seenAt": "2026-11-28T00:05:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hurry over to Amazon where you can score this Dunkin’ Refreshers Drink Mix 40-Count Variety Pack for just $7.50 shipped or less (regularly $11.28) when you opt to Subscribe & Save! Dunkin’ Refreshers 40-Count Variety Pac"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "maryruth-s-liquid-morning-multivitamin-amazon",
  "title": "MaryRuth’s Liquid Morning Multivitamin",
  "store": "Amazon",
  "category": "Health",
  "price": 21.57,
  "was": 43,
  "wasMarker": "(Reg. $43",
  "url": null,
  "seenAt": "2026-11-27T23:45:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head to Amazon where you can score this MaryRuth’s Liquid Morning Multivitamin 32oz bottle for only $21.57 shipped (regularly $42.95) or less when you opt to Subscribe & Save! MaryRuth’s Liquid Mornin"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "maryruth-s-liquid-morning-multivitamin-32oz-bottle-amazon",
  "title": "MaryRuth’s Liquid Morning Multivitamin 32oz bottle",
  "store": "Amazon",
  "category": "Health",
  "price": 21.57,
  "was": 42.95,
  "wasMarker": "(regularly $42.95",
  "url": null,
  "seenAt": "2026-11-27T23:45:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head to Amazon where you can score this MaryRuth’s Liquid Morning Multivitamin 32oz bottle for only $21.57 shipped (regularly $42.95) or less when you opt to Subscribe & Save! MaryRuth’s Liquid Mornin"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "battery-daddy-storage-organizer-case-amazon",
  "title": "Battery Daddy Storage & Organizer Case",
  "store": "Amazon",
  "category": "Charging & power",
  "price": 15.99,
  "was": 19.99,
  "wasMarker": "(regularly $19.99",
  "url": null,
  "seenAt": "2026-11-27T23:35:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head over to Amazon where you can score the Battery Daddy Storage & Organizer Case for just $15.99 shipped or less (regularly $19.99) when you opt to Subscribe & Save! Not an Amazon Prime Member? Score a free 30-day tria"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "great-deals-on-highly-rated-foxybae-hair-care-foxyba-amazon",
  "title": "great deals on highly rated FoxyBae Hair Care! FoxyBae Volumizing Dry Shampoo Spray",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 12.91,
  "was": 15.99,
  "wasMarker": "(reg. $15.99",
  "url": null,
  "seenAt": "2026-11-27T23:25:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 30th, head over to Amazon where Prime members can score great deals on highly rated FoxyBae Hair Care! FoxyBae Volumizing Dry Shampoo Spray $12.91 (reg. $15.99) – Prime member price! Opt to Subscribe & S"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30"
 },
 {
  "id": "cordless-reciprocating-saw-amazon",
  "title": "Cordless Reciprocating Saw",
  "store": "Amazon",
  "category": "Tools",
  "price": 35.69,
  "was": 70,
  "wasMarker": "(Reg. $70",
  "url": null,
  "seenAt": "2026-11-27T23:15:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hurry over to Amazon where you can score this SEESII Reciprocating Saw Cordless for only $35.69 shipped (regularly $69.99) with promo code HIP2SAW at checkout. Cordless Reciprocating Saw $69.99 Use pr"
  },
  "lowClaim": null,
  "code": "HIP2SAW",
  "endsAt": null
 },
 {
  "id": "seesii-reciprocating-saw-cordless-amazon",
  "title": "SEESII Reciprocating Saw Cordless",
  "store": "Amazon",
  "category": "Tools",
  "price": 35.69,
  "was": 69.99,
  "wasMarker": "(regularly $69.99",
  "url": null,
  "seenAt": "2026-11-27T23:15:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hurry over to Amazon where you can score this SEESII Reciprocating Saw Cordless for only $35.69 shipped (regularly $69.99) with promo code HIP2SAW at checkout. Cordless Reciprocating Saw $69.99 Use pr"
  },
  "lowClaim": null,
  "code": "HIP2SAW",
  "endsAt": null
 },
 {
  "id": "ancestrydna-kit-amazon",
  "title": "AncestryDNA Kit",
  "store": "Amazon",
  "category": "Other",
  "price": 29,
  "was": 99,
  "wasMarker": "(Reg. $99",
  "url": null,
  "seenAt": "2026-11-27T23:05:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hurry over to Amazon where Prime Members can get an AncestryDNA Origins Kit for just $29 shipped (regularly $99)! AncestryDNA Origins Kit Only $29 shipped (reg. $99)! AncestryDNA kits are highly rated"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "ancestrydna-origins-kit-amazon",
  "title": "AncestryDNA Origins Kit",
  "store": "Amazon",
  "category": "Other",
  "price": 29,
  "was": 99,
  "wasMarker": "(regularly $99",
  "url": null,
  "seenAt": "2026-11-27T23:05:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hurry over to Amazon where Prime Members can get an AncestryDNA Origins Kit for just $29 shipped (regularly $99)! AncestryDNA Origins Kit Only $29 shipped (reg. $99)! AncestryDNA kits are highly rated"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "fit-fresh-double-decker-casserole-carrier-amazon",
  "title": "Fit & Fresh Double-Decker Casserole Carrier",
  "store": "Amazon",
  "category": "Other",
  "price": 27.99,
  "was": 40,
  "wasMarker": "(Reg. $40",
  "url": null,
  "seenAt": "2026-11-27T22:50:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head over to Amazon where you can score Black Friday deals on select Fit & Fresh totes, casserole carriers, and ice packs! Fit & Fresh Gatherings Lugger – Pink Gingham Just $27.99 (reg. $39.99)! This "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "towel-warmer-amazon",
  "title": "Towel Warmer🔥",
  "store": "Amazon",
  "category": "Other",
  "price": 30,
  "was": 60,
  "wasMarker": "(reg $60",
  "url": null,
  "seenAt": "2026-11-27T22:29:59Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Grab this popular Towel Warmer on sale for just $30 (reg $59.97). I absolutely LOVE this thing! Just turn it on, heat your towel, and experience pure bliss — no cold jitters! This multipurpose heating is an amazing luxur"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "nike-big-kids-joggers-nike",
  "title": "Nike Big Kids’ Joggers",
  "store": "Nike",
  "category": "Other",
  "price": 27,
  "was": 45,
  "wasMarker": "(reg $45",
  "url": null,
  "seenAt": "2026-11-27T22:28:32Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Score these Nike Big Kids’ Joggers on sale for $27 (reg $45) after the 40% Off discount!"
  },
  "lowClaim": null,
  "code": "BFRIDAY",
  "endsAt": null
 },
 {
  "id": "nike-kids-sportswear-club-fleece-nike",
  "title": "Nike Kids’ Sportswear Club Fleece",
  "store": "Nike",
  "category": "Other",
  "price": 27,
  "was": 45,
  "wasMarker": "(reg $45",
  "url": null,
  "seenAt": "2026-11-27T22:28:32Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Snag these Nike Kids’ Sportswear Club Fleece on sale for $27 (reg $45)!"
  },
  "lowClaim": null,
  "code": "BFRIDAY",
  "endsAt": null
 },
 {
  "id": "nike-sweatpants-black-friday-deals-popular-styles-nike",
  "title": "Nike Sweatpants Black Friday Deals! Popular Styles",
  "store": "Nike",
  "category": "Other",
  "price": 27,
  "was": 45,
  "wasMarker": "(reg $45",
  "url": null,
  "seenAt": "2026-11-27T22:28:32Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Score these Nike Big Kids’ Joggers on sale for $27 (reg $45) after the 40% Off discount!"
  },
  "lowClaim": null,
  "code": "BFRIDAY",
  "endsAt": null
 },
 {
  "id": "you-can-also-grab-these-men-s-nike-club-sweatpants-nike",
  "title": "You can also grab these Men’s Nike Club Sweatpants",
  "store": "Nike",
  "category": "Other",
  "price": 39,
  "was": 65,
  "wasMarker": "(reg $65",
  "url": null,
  "seenAt": "2026-11-27T22:28:32Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "You can also grab these Men’s Nike Club Sweatpants for $39 (reg $65) after the 40% off discount! Rarely see these on sale."
  },
  "lowClaim": null,
  "code": "BFRIDAY",
  "endsAt": null
 },
 {
  "id": "crocs-black-friday-sale-2-pairs-target",
  "title": "🐊Crocs Black Friday Sale! 2 Pairs",
  "store": "Target",
  "category": "Other",
  "price": 50,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T22:05:01Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Croc sales happen often but a lot of time the most wanted colors/styles aren’t included so I was happy to see this sale! TONS of the bestselling styles and colors are included in this 2 for $50 deal! You have to be signe"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "color-stack-challenge-game-amazon",
  "title": "Color Stack Challenge Game",
  "store": "Amazon",
  "category": "Gaming",
  "price": 10,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T22:05:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hurry over to Amazon or Target.com where the Color Stack Challenge game is on sale for just $10 (reg. $20) – lowest price ever! Color Stack Challenge Game Only $10 (reg. $20) on Amazon or Target.com It includes two racks"
  },
  "lowClaim": "lowest price yet",
  "code": null,
  "endsAt": null
 },
 {
  "id": "16-lego-sets-lego",
  "title": "16) LEGO Sets",
  "store": "LEGO",
  "category": "Toys & games",
  "price": 15,
  "was": 30,
  "wasMarker": "(Reg. $30",
  "url": null,
  "seenAt": "2026-11-27T22:04:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "16) LEGO Sets for just $15 at Walmart (Reg. $30)!"
  },
  "lowClaim": null,
  "code": "FWJJ70U5",
  "endsAt": "January 11, 2027"
 },
 {
  "id": "27-under-armour-charged-assert-10-men-s-running-shoe-underarmour",
  "title": "27) Under Armour Charged Assert 10 Men’s Running Shoes",
  "store": "Under Armour",
  "category": "Apparel",
  "price": 30.07,
  "was": 75,
  "wasMarker": "(Reg. $75",
  "url": null,
  "seenAt": "2026-11-27T22:04:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "27) Under Armour Charged Assert 10 Men’s Running Shoes only $30.07 shipped (Reg. $75), plus more!"
  },
  "lowClaim": null,
  "code": "FWJJ70U5",
  "endsAt": "January 11, 2027"
 },
 {
  "id": "men-s-cygnet-leather-shoes-merrell",
  "title": "Men’s Cygnet Leather Shoes",
  "store": "Merrell",
  "category": "Apparel",
  "price": 35.99,
  "was": 80,
  "wasMarker": "(regularly $80",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Men’s Cygnet Leather Shoes for only $35.99 after code (regularly $80)! Get the women’s version here ."
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "men-s-hut-moc-2-slides-cozy-merrell",
  "title": "Men’s Hut Moc 2 Slides Cozy",
  "store": "Merrell",
  "category": "Apparel",
  "price": 23.99,
  "was": 75,
  "wasMarker": "(regularly $75",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Men’s Hut Moc 2 Slides Cozy for only $23.99 after code (regularly $75)! Get the women’s version here ."
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "men-s-jungle-moc-ice-shoes-merrell",
  "title": "Men’s Jungle Moc Ice+ Shoes",
  "store": "Merrell",
  "category": "Apparel",
  "price": 35.99,
  "was": 110,
  "wasMarker": "(regularly $110",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Men’s Jungle Moc Ice+ Shoes for only $35.99 after code (regularly $110)! Available in two colors."
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "men-s-moab-3-hiking-shoes-merrell",
  "title": "Men’s Moab 3 Hiking Shoes",
  "store": "Merrell",
  "category": "Apparel",
  "price": 65.99,
  "was": 145,
  "wasMarker": "(regularly $145",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Men’s Moab 3 Hiking Shoes for only $65.99 after code (regularly $145)! Get the women’s version here ."
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "men-s-thermo-akita-mid-waterproof-boots-merrell",
  "title": "Men’s Thermo Akita Mid Waterproof Boots",
  "store": "Merrell",
  "category": "Apparel",
  "price": 53.99,
  "was": 130,
  "wasMarker": "(regularly $130",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Men’s Thermo Akita Mid Waterproof Boots for only $53.99 after promo code (regularly $130)! Available in medium and wide widths . Get the women’s version here ."
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "men-s-thermo-kiruna-2-mid-waterproof-boots-merrell",
  "title": "Men’s Thermo Kiruna 2 Mid Waterproof Boots",
  "store": "Merrell",
  "category": "Apparel",
  "price": 41.99,
  "was": 140,
  "wasMarker": "(regularly $140",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Men’s Thermo Kiruna 2 Mid Waterproof Boots for only $41.99 after promo code (regularly $140)! Available in medium and wide widths ."
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "women-s-alpine-83-sneakers-sport-allure-merrell",
  "title": "Women’s Alpine 83 Sneakers Sport Allure",
  "store": "Merrell",
  "category": "Apparel",
  "price": 23.99,
  "was": 80,
  "wasMarker": "(regularly $80",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Women’s Alpine 83 Sneakers Sport Allure for only $23.99 after code (regularly $80)! Sarah here – I’m on my second pair of these Alpine sneakers and love them! So cute and comfy!"
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "women-s-clover-mid-wool-waterproof-boots-merrell",
  "title": "Women’s Clover Mid Wool Waterproof Boots",
  "store": "Merrell",
  "category": "Apparel",
  "price": 44.99,
  "was": 150,
  "wasMarker": "(regularly $150",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Women’s Clover Mid Wool Waterproof Boots for only $44.99 after code (regularly $150)!"
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "women-s-hut-moc-2-shoes-merrell",
  "title": "Women’s Hut Moc 2 Shoes",
  "store": "Merrell",
  "category": "Apparel",
  "price": 23.99,
  "was": 85,
  "wasMarker": "(regularly $85",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Women’s Hut Moc 2 Shoes for only $23.99 after code (regularly $85)!"
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "women-s-marquette-thermo-lace-waterproof-boots-merrell",
  "title": "Women’s Marquette Thermo Lace Waterproof Boots",
  "store": "Merrell",
  "category": "Apparel",
  "price": 56.99,
  "was": 160,
  "wasMarker": "(regularly $160",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Women’s Marquette Thermo Lace Waterproof Boots for only $56.99 (regularly $160)! Available in two colors."
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "women-s-sprint-anthem-leather-shoes-merrell",
  "title": "Women’s Sprint Anthem Leather Shoes",
  "store": "Merrell",
  "category": "Apparel",
  "price": 49.19,
  "was": 110,
  "wasMarker": "(regularly $110",
  "url": null,
  "seenAt": "2026-11-27T22:03:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Women’s Sprint Anthem Leather Shoes for only $49.19 after code (regularly $110)! Get the men’s version here ."
  },
  "lowClaim": null,
  "code": "EXTRA40",
  "endsAt": null
 },
 {
  "id": "some-hot-deals-on-kids-underwear-multipacks-walmart",
  "title": "some hot deals on kids’ underwear multipacks",
  "store": "Walmart",
  "category": "Other",
  "price": 2,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T22:00:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 29th, head over to Walmart.com where you can score some hot deals on kids’ underwear multipacks starting at just $2! Choose from everyday cotton briefs, fun holiday prints, popular character underwear, a"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "gci-firepit-rocker-with-beverage-holder-camping-chai-amazon",
  "title": "GCI FirePit Rocker with Beverage Holder Camping Chair",
  "store": "Amazon",
  "category": "Kitchen & food",
  "price": 56,
  "was": 95,
  "wasMarker": "(reg $95",
  "url": null,
  "seenAt": "2026-11-27T21:57:24Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Grab the GCI FirePit Rocker with Beverage Holder Camping Chair on sale for $56 (reg $95)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "we-have-this-chair-and-it-s-super-comfy-grab-the-gci-amazon",
  "title": "We have this chair and it’s super comfy! Grab the GCI Stowaway Rocker Chair",
  "store": "Amazon",
  "category": "Home",
  "price": 72,
  "was": 90,
  "wasMarker": "(reg $90",
  "url": null,
  "seenAt": "2026-11-27T21:57:24Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "We have this chair and it’s super comfy! Grab the GCI Stowaway Rocker Chair for just $72 (reg $90)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "8-different-scents-of-these-touchland-fragrance-mist-amazon",
  "title": "8 different scents of these Touchland Fragrance Mists",
  "store": "Amazon",
  "category": "Other",
  "price": 10,
  "was": 20,
  "wasMarker": "(reg $20",
  "url": null,
  "seenAt": "2026-11-27T21:57:09Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Amazon has 8 different scents of these Touchland Fragrance Mists on sale for $10 (reg $20)! The CUTEST sprays for smelling amazing on the go! This hydrating mist works for your body AND hair, and the tropical scent sound"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "touchland-body-and-hair-fragrance-mist-amazon",
  "title": "Touchland Body and Hair Fragrance Mist",
  "store": "Amazon",
  "category": "Other",
  "price": 10,
  "was": 20,
  "wasMarker": "(reg $20",
  "url": null,
  "seenAt": "2026-11-27T21:57:09Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Amazon has 8 different scents of these Touchland Fragrance Mists on sale for $10 (reg $20)! The CUTEST sprays for smelling amazing on the go! This hydrating mist works for your body AND hair, and the tropical scent sound"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "makeup-brush-blending-sponge-12-piece-set-amazon",
  "title": "Makeup Brush & Blending Sponge 12-Piece Set",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 4,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T21:50:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Zip over to Amazon where you can snag this BEAKEY Makeup Brushes & Blending Sponges 12-Piece Set for as low as $4.19 when you use promo code KZYIHK2E at checkout! BEAKEY Makeup Brush 12-Piece Set w/ Paper Case $6.99 (reg"
  },
  "lowClaim": null,
  "code": "KZYIHK2E",
  "endsAt": null
 },
 {
  "id": "super-hot-nike-kids-dri-fit-crew-socks-6-packs-nike",
  "title": "SUPER HOT* Nike Kids’ Dri-FIT Crew Socks 6-Packs",
  "store": "Nike",
  "category": "Apparel",
  "price": 10.48,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T21:46:23Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these Nike Performance Basics Kids’ Dri-FIT Crew Socks 6-Packs for $10.48 after code!"
  },
  "lowClaim": null,
  "code": "BFRIDAY",
  "endsAt": null
 },
 {
  "id": "time-and-true-women-s-crewneck-sweatshirts-walmart",
  "title": "Time and True Women’s Crewneck Sweatshirts",
  "store": "Walmart",
  "category": "Other",
  "price": 8,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T21:44:57Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Walmart has this Time and Tru Women’s Crewneck Sweatshirt for only $8 right now! Available in several colors at this price."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "movie-theater-candy-boxes-walmart",
  "title": "Movie Theater Candy Boxes",
  "store": "Walmart",
  "category": "Kitchen & food",
  "price": 1,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T21:40:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Walmart has select Movie Theater Box Candy on sale for just $1 right now!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "deliciously-scented-sol-de-janeiro-limited-edition-l-amazon",
  "title": "deliciously scented Sol de Janeiro Limited Edition Leite Perfume Mists",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 13,
  "was": 26,
  "wasMarker": "(reg $26",
  "url": null,
  "seenAt": "2026-11-27T21:38:22Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Grab the deliciously scented Sol de Janeiro Limited Edition Leite Perfume Mists for just $13 (reg $26) each TODAY ONLY (11/27)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "as-a-deal-idea-you-can-get-matching-holiday-pajama-p-target",
  "title": "As a deal idea, you can get Matching Holiday Pajama Pants or Tops",
  "store": "Target",
  "category": "Apparel",
  "price": 5,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T21:34:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "As a deal idea, you can get Matching Holiday Pajama Pants or Tops for just $5 for the whole family! This is an amazing deal and there are so many cute styles and options included."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "mainstays-faux-fur-throw-pillows-walmart",
  "title": "Mainstays Faux Fur Throw Pillows",
  "store": "Walmart",
  "category": "Home",
  "price": 5,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T21:19:14Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "As part of Walmart Black Friday Sale, you can get Mainstays Faux Heathered Fur Throw Pillow for only $5 ! Available in two colors."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "hop-over-to-amazon-to-snag-this-lysol-all-purpose-cl-amazon",
  "title": "hop over to Amazon to snag this Lysol All Purpose Cleaner Spray 32oz 4-Pack",
  "store": "Amazon",
  "category": "Other",
  "price": 12.91,
  "was": 16.99,
  "wasMarker": "(regularly $16.99",
  "url": null,
  "seenAt": "2026-11-27T21:15:13Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hop over to Amazon to snag this Lysol All Purpose Cleaner Spray 32oz 4-Pack for $12.91 shipped (regularly $16.99) when you opt to Subscribe & Save! Lysol All Purpose Cleaner Spray 32oz 4-Pack $13.59 ("
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "lysol-all-purpose-cleaner-spray-4-pack-amazon",
  "title": "Lysol All Purpose Cleaner Spray 4-Pack",
  "store": "Amazon",
  "category": "Other",
  "price": 12.91,
  "was": 17,
  "wasMarker": "(Reg. $17",
  "url": null,
  "seenAt": "2026-11-27T21:15:13Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hop over to Amazon to snag this Lysol All Purpose Cleaner Spray 32oz 4-Pack for $12.91 shipped (regularly $16.99) when you opt to Subscribe & Save! Lysol All Purpose Cleaner Spray 32oz 4-Pack $13.59 ("
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "fairlife-core-power-26g-protein-milk-shakes-12-packs-amazon",
  "title": "Fairlife Core Power 26g Protein Milk Shakes 12-Packs",
  "store": "Amazon",
  "category": "Other",
  "price": 19.16,
  "was": 40.99,
  "wasMarker": "(regularly $40.99",
  "url": null,
  "seenAt": "2026-11-27T20:45:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hurry over to Amazon where you can score Fairlife Core Power 26g Protein Milk Shakes 12-Packs for just $19.16 shipped (regularly $40.99) when you clip the digital coupon and opt to Subscribe & Save! Fairlife Core Power P"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "fairlife-protein-shakes-12-pack-amazon",
  "title": "Fairlife Protein Shakes 12-Pack",
  "store": "Amazon",
  "category": "Other",
  "price": 19,
  "was": 41,
  "wasMarker": "(Reg. $41",
  "url": null,
  "seenAt": "2026-11-27T20:45:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hurry over to Amazon where you can score Fairlife Core Power 26g Protein Milk Shakes 12-Packs for just $19.16 shipped (regularly $40.99) when you clip the digital coupon and opt to Subscribe & Save! Fairlife Core Power P"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "miss-mouth-s-stain-treater-on-sale-three-amazon",
  "title": "Miss Mouth’s Stain Treater on Sale! THREE",
  "store": "Amazon",
  "category": "Other",
  "price": 15.98,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T20:42:36Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Amazon has a fantastic sale on this MAGIC Stain Remover !!! Get THREE of the Miss Mouth’s® Messy Eater Stain Treater for just $15.98 (reg $9.99 EACH)! Plus, Amazon Prime Members get Free Shipping! This is just $5.32 per "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "major-barbie-deal-for-you-grab-barbie-dolls-target",
  "title": "MAJOR Barbie deal for you! Grab Barbie Dolls",
  "store": "Target",
  "category": "Toys & games",
  "price": 5,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T20:37:23Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Target has a MAJOR Barbie deal for you! Grab Barbie Dolls for JUST $5!! This makes for EXCELLENT stocking stuffers and Christmas gifts!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "27-gallon-heavy-duty-stackable-totes-lowes",
  "title": "27 Gallon Heavy Duty Stackable Totes",
  "store": "Lowe’s",
  "category": "Other",
  "price": 6.98,
  "was": 10,
  "wasMarker": "(reg $10",
  "url": null,
  "seenAt": "2026-11-27T20:36:36Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "27 Gallon Heavy Duty Stackable Totes – $6.98 (reg $10)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "blink-outdoor-4-wireless-smart-security-camera-lowes",
  "title": "Blink Outdoor 4 – Wireless Smart Security Camera",
  "store": "Lowe’s",
  "category": "Smart home",
  "price": 44.99,
  "was": 130,
  "wasMarker": "(reg $130",
  "url": null,
  "seenAt": "2026-11-27T20:36:36Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Blink Outdoor 4 – Wireless Smart Security Camera – $44.99 (reg $130)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "craftsman-versastack-242-pc-tool-set-lowes",
  "title": "Craftsman Versastack 242 pc Tool Set",
  "store": "Lowe’s",
  "category": "Tools",
  "price": 99,
  "was": 229,
  "wasMarker": "(reg $229",
  "url": null,
  "seenAt": "2026-11-27T20:36:36Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Craftsman Versastack 242 pc Tool Set – $99 (reg $229)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "dewalt-20v-5-tool-power-tool-combo-lowes",
  "title": "DeWalt 20V 5 Tool Power Tool Combo",
  "store": "Lowe’s",
  "category": "Tools",
  "price": 399,
  "was": 549,
  "wasMarker": "(reg $549",
  "url": null,
  "seenAt": "2026-11-27T20:36:36Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "DeWalt 20V 5 Tool Power Tool Combo – $399 (reg $549)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "dewalt-tough-grip-screwdriver-bit-set-110-pieces-lowes",
  "title": "DeWalt Tough Grip Screwdriver Bit Set 110 Pieces",
  "store": "Lowe’s",
  "category": "Tools",
  "price": 149,
  "was": 219,
  "wasMarker": "(reg $219",
  "url": null,
  "seenAt": "2026-11-27T20:36:36Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "DeWalt Tough Grip Screwdriver Bit Set 110 Pieces – $149 (reg $219)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "ego-power-56v-handheld-leaf-blower-with-battery-and--lowes",
  "title": "EGO Power 56V Handheld Leaf Blower with Battery and Charger",
  "store": "Lowe’s",
  "category": "Charging & power",
  "price": 149,
  "was": 219,
  "wasMarker": "(reg $219",
  "url": null,
  "seenAt": "2026-11-27T20:36:36Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "EGO Power 56V Handheld Leaf Blower with Battery and Charger – $149 (reg $219)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "kobalt-24-volt-max-brushless-cordless-driver-and-imp-lowes",
  "title": "Kobalt 24 Volt Max Brushless Cordless Driver and Impact Driver",
  "store": "Lowe’s",
  "category": "Tools",
  "price": 79,
  "was": 149,
  "wasMarker": "(reg $149",
  "url": null,
  "seenAt": "2026-11-27T20:36:36Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Kobalt 24 Volt Max Brushless Cordless Driver and Impact Driver – $79 (reg $149)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "little-giant-22ft-ladder-lowes",
  "title": "Little Giant 22ft Ladder",
  "store": "Lowe’s",
  "category": "Tools",
  "price": 189,
  "was": 289,
  "wasMarker": "(reg $289",
  "url": null,
  "seenAt": "2026-11-27T20:36:36Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Little Giant 22ft Ladder – $189 (reg $289)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "celsius-energy-drink-12-pack-amazon",
  "title": "CELSIUS Energy Drink 12-Pack",
  "store": "Amazon",
  "category": "Other",
  "price": 12,
  "was": 25,
  "wasMarker": "(Reg. $25",
  "url": null,
  "seenAt": "2026-11-27T20:30:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hustle over to Amazon where you can snag hot deals on CELSIUS Sparkling Energy Drink 12-Packs when you opt to Subscribe & Save as part of their Black Friday Sale! CELSIUS Sparkling Energy Drink 12-Pac"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "christmas-flannel-sheet-set-target",
  "title": "Christmas Flannel Sheet Set",
  "store": "Target",
  "category": "Home",
  "price": 15,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T20:30:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Target has these Christmas Flannel Sheet Sets as low as $15 as part of their Black Friday sale!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "not-only-do-we-have-a-crazy-deal-on-m5-macbook-air-amazon",
  "title": "Not only do we have a crazy deal on M5 MacBook Air",
  "store": "Amazon",
  "category": "Computing",
  "price": 400,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T20:25:18Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Not only do we have a crazy deal on M5 MacBook Air at $400 off , all of the most affordable MacBook Neo configs are live again at $599 ($100 off), and we have even lower prices on the brand new M6 MacBook Pro at $250 off"
  },
  "lowClaim": "all-time low",
  "code": null,
  "endsAt": null
 },
 {
  "id": "go-kid-s-underwear-multipacks-walmart",
  "title": "GO! Kid’s Underwear Multipacks",
  "store": "Walmart",
  "category": "Other",
  "price": 2,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T20:21:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Wonder Nation Girls Cotton Brief Underwear, 5-Pack – $2"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "girls-5-pack-of-underwear-walmart",
  "title": "Girls 5-pack of Underwear",
  "store": "Walmart",
  "category": "Apparel",
  "price": 2,
  "was": 4.98,
  "wasMarker": "(reg $4.98",
  "url": null,
  "seenAt": "2026-11-27T20:18:33Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "And you can score the Girls 5-pack of Underwear for just $2 (reg $4.98)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "wonder-nation-girls-14-packs-of-brief-underwear-are--walmart",
  "title": "Wonder Nation Girls 14 Packs of Brief Underwear are also",
  "store": "Walmart",
  "category": "Apparel",
  "price": 5,
  "was": 9.98,
  "wasMarker": "(reg $9.98",
  "url": null,
  "seenAt": "2026-11-27T20:18:33Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "The Wonder Nation Girls 14 Packs of Brief Underwear are also just $5 (reg $9.98). What a great deal!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "campbell-s-condensed-cream-of-mushroom-soup-amazon",
  "title": "Campbell’s Condensed Cream of Mushroom Soup",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 0.47,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T20:17:06Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this Campbell’s Condensed Cream of Mushroom Soup for only $0.47 shipped when you check out with Subscribe & Save!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "lifelines-flowart-mini-activity-pads-3-pack-amazon",
  "title": "Lifelines FlowArt Mini Activity Pads, 3-Pack",
  "store": "Amazon",
  "category": "Other",
  "price": 16.99,
  "was": 25,
  "wasMarker": "(Reg. $25",
  "url": null,
  "seenAt": "2026-11-27T20:12:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has these Lifelines FlowArt Mini Activity Pads, 3-Pack for just $16.99 !"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "collin-s-3-piece-pajama-set-walmart",
  "title": "Collin’s 3-Piece Pajama Set",
  "store": "Walmart",
  "category": "Other",
  "price": 14.98,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T20:10:24Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Collin’s 3-Piece Pajama Set is Only $14.98 on Walmart.com"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "cranberry-fluff-body-scrub-amazon",
  "title": "Cranberry Fluff Body Scrub",
  "store": "Amazon",
  "category": "Other",
  "price": 7.73,
  "was": 9.99,
  "wasMarker": "(reg $9.99",
  "url": null,
  "seenAt": "2026-11-27T20:09:48Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "This Cranberry Fluff Body Scrub is just $7.73 (reg $9.99)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "i-also-spotted-the-candy-cane-daily-moisturizing-bod-amazon",
  "title": "I also spotted the Candy Cane Daily Moisturizing Body Scrub",
  "store": "Amazon",
  "category": "Kitchen & food",
  "price": 7.58,
  "was": 9.99,
  "wasMarker": "(was $9.99",
  "url": null,
  "seenAt": "2026-11-27T20:09:48Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "I also spotted the Candy Cane Daily Moisturizing Body Scrub for just $7.58 (was $9.99)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "tree-hut-golden-vanilla-whipped-body-butter-amazon",
  "title": "Tree Hut Golden Vanilla Whipped Body Butter",
  "store": "Amazon",
  "category": "Other",
  "price": 7.64,
  "was": 8.99,
  "wasMarker": "( was $8.99",
  "url": null,
  "seenAt": "2026-11-27T20:09:48Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Snag the Tree Hut Golden Vanilla Whipped Body Butter for $7.64 ( was $8.99)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "spotted-the-viral-lanc-me-mascara-amazon",
  "title": "Spotted the VIRAL Lancôme Mascara",
  "store": "Amazon",
  "category": "Other",
  "price": 14,
  "was": 30,
  "wasMarker": "Reg. $30",
  "url": null,
  "seenAt": "2026-11-27T20:08:44Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Lancome Mascara on sale! This Lancôme Monsieur Big Mascara is normally $30 , but now it’s on sale at $14 during Amazon Black Friday Days! This is a popular one! Reg. $30, and they also have ALL of their other mascaras on"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "amazon-s-black-friday-supplement-deals-start-amazon",
  "title": "Amazon’s Black Friday supplement deals start",
  "store": "Amazon",
  "category": "Health",
  "price": 11,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T20:05:14Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Amazon’s Black Friday supplement deals start at just $11: Up to 33% off Thorne Research, Vital Proteins, more"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "dove-sugar-body-scrub-amazon",
  "title": "Dove Sugar Body Scrub",
  "store": "Amazon",
  "category": "Other",
  "price": 5,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T20:05:08Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Dash over to Amazon where you can grab Dove Sugar Body Scrub for as low as $5.12 shipped when you opt to Subscribe & Save! Dove Body Scrub 15oz – Brown Sugar & Coconut Butter $5.69 (reg. $8.99) Opt to Subscribe & Save (1"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "faux-fur-throw-blanket-amazon",
  "title": "Faux Fur Throw Blanket",
  "store": "Amazon",
  "category": "Home",
  "price": 18.53,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T20:04:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this Faux Fur Throw Blanket on sale for as low as $18.53 when you use the promo code FWJJ70U5 at checkout!"
  },
  "lowClaim": null,
  "code": "FWJJ70U5",
  "endsAt": null
 },
 {
  "id": "playvibe-1500-piece-puzzle-board-with-drawers-and-co-amazon",
  "title": "PlayVibe 1500-Piece Puzzle Board with Drawers and Cover",
  "store": "Amazon",
  "category": "Toys & games",
  "price": 62.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T19:55:36Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this PlayVibe 1500 Piece Puzzle Board with Drawers and Cover for just $62.99 shipped right now!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "sports-research-collagen-peptides-amazon",
  "title": "Sports Research Collagen Peptides",
  "store": "Amazon",
  "category": "Other",
  "price": 15.81,
  "was": 33,
  "wasMarker": "(Reg. $33",
  "url": null,
  "seenAt": "2026-11-27T19:52:23Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this Sports Research Collagen Peptides, 1 lb for only $15.81 when you clip the 30% off coupon and check out through Subscribe & Save."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "12v-benz-ride-on-car-walmart",
  "title": "12V Benz Ride On Car",
  "store": "Walmart",
  "category": "Toys & games",
  "price": 139.99,
  "was": 269.99,
  "wasMarker": "(was $269.99",
  "url": null,
  "seenAt": "2026-11-27T19:47:23Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "12V Benz Ride On Car – $139.99 (was $269.99)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "12v-chevrolet-colorado-ride-on-car-walmart",
  "title": "12V Chevrolet Colorado Ride On Car",
  "store": "Walmart",
  "category": "Toys & games",
  "price": 99.99,
  "was": 207.99,
  "wasMarker": "(was $207.99",
  "url": null,
  "seenAt": "2026-11-27T19:47:23Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "12V Chevrolet Colorado Ride On Car – $99.99 (was $207.99)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "6v-3-wheel-ride-on-motorcycle-walmart",
  "title": "6V 3 Wheel Ride On Motorcycle",
  "store": "Walmart",
  "category": "Toys & games",
  "price": 69.98,
  "was": 179,
  "wasMarker": "(was $179",
  "url": null,
  "seenAt": "2026-11-27T19:47:23Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "6V 3 Wheel Ride On Motorcycle – $69.98 (was $179)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "6v-jurassic-world-t-rex-quad-walmart",
  "title": "6V Jurassic World T-Rex Quad",
  "store": "Walmart",
  "category": "Toys & games",
  "price": 49,
  "was": 66,
  "wasMarker": "(was $66",
  "url": null,
  "seenAt": "2026-11-27T19:47:23Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "6V Jurassic World T-Rex Quad – $49 (was $66)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "best-black-friday-deals-on-ride-on-toys-12v-trucks-walmart",
  "title": "BEST Black Friday Deals on Ride On Toys! 12V Trucks",
  "store": "Walmart",
  "category": "Toys & games",
  "price": 99.99,
  "was": 208,
  "wasMarker": "(reg $208",
  "url": null,
  "seenAt": "2026-11-27T19:47:23Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "12V Chevrolet Colorado Ride On Car – $99.99 (was $207.99)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "shark-powerdetect-duoclean-upright-bagless-vacuum-wi-amazon",
  "title": "Shark PowerDetect DuoClean Upright Bagless Vacuum with cleaning tools",
  "store": "Amazon",
  "category": "Smart home",
  "price": 365.31,
  "was": 599.99,
  "wasMarker": "(regularly $599.99",
  "url": null,
  "seenAt": "2026-11-27T19:45:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head over to Amazon where you can score the Shark PowerDetect DuoClean Upright Bagless Vacuum with cleaning tools for just $365.31 shipped (regularly $599.99)! Shark PowerDetect DuoClean Upright Bagle"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "fun-washable-cat-2-7-x-8-runner-rug-amazon",
  "title": "fun Washable Cat 2’7″ x 8′ Runner Rug",
  "store": "Amazon",
  "category": "Home",
  "price": 23.79,
  "was": 27.99,
  "wasMarker": "(regularly $27.99",
  "url": null,
  "seenAt": "2026-11-27T19:30:09Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hop over to Amazon where you can snag this fun Washable Cat 2’7″ x 8′ Runner Rug from just $23.79 (regularly $27.99) as part of their Black Friday Sale! Washable Cat Runner Rug – 2’7″ x 8′ As low as $"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "pok-mon-pokopia-nintendo-switch-2-amazon",
  "title": "Pokémon Pokopia (Nintendo Switch 2)",
  "store": "Amazon",
  "category": "Gaming",
  "price": 63,
  "was": 69,
  "wasMarker": "(Reg. $69",
  "url": null,
  "seenAt": "2026-11-27T19:29:47Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $63 (Reg. $69)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "hydrojug-ease2o-32oz-insulated-water-bottle-straw-ch-amazon",
  "title": "HydroJug Ease2o 32oz Insulated Water Bottle, Straw & Chug Lid",
  "store": "Amazon",
  "category": "Kitchen & food",
  "price": 20.99,
  "was": 39.99,
  "wasMarker": "(regularly $39.99",
  "url": null,
  "seenAt": "2026-11-27T19:28:34Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get this HydroJug Ease2o 32oz Insulated Water Bottle, Straw & Chug Lid for only $20.99 (regularly $39.99)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "women-s-stelle-suede-clogs-amazon",
  "title": "Women’s Stelle Suede Clogs",
  "store": "Amazon",
  "category": "Other",
  "price": 31.07,
  "was": 36.99,
  "wasMarker": "(reg. $36.99",
  "url": null,
  "seenAt": "2026-11-27T19:24:47Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, dash over to Amazon where Prime Members can score these Women’s Stelle Suede Clogs for just $31.07 shipped (reg. $36.99)! Collin says they are super similar to the Rothy’s The Casual Clogs, which are "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "lisen-ultra-slim-magsafe-power-bank-amazon",
  "title": "Lisen Ultra Slim MagSafe Power Bank",
  "store": "Amazon",
  "category": "Charging & power",
  "price": 15.29,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T19:18:56Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this LISEN Qi2 15W Ultra Slim MagSafe Power Bank for only $15.29 when you use promo code B6DIX4IS at checkout."
  },
  "lowClaim": null,
  "code": "B6DIX4IS",
  "endsAt": null
 },
 {
  "id": "casper-element-queen-memory-foam-mattress-casper",
  "title": "Casper Element Queen Memory Foam Mattress",
  "store": "Casper",
  "category": "Home",
  "price": 426,
  "was": 645,
  "wasMarker": "(Reg. $645",
  "url": null,
  "seenAt": "2026-11-27T19:18:34Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $426 (Reg. $645)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "wild-official-airpods-pro-3-black-friday-deal-live-amazon",
  "title": "Wild official AirPods Pro 3 Black Friday deal live",
  "store": "Amazon",
  "category": "Audio",
  "price": 100,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T19:18:00Z",
  "source": {
   "name": "9to5Toys",
   "quote": "The official 2026 main event Black Friday sale is now live at Amazon and the Apple deals are in full force with headliners like the wild $400 price drop on M5 MacBook Air and quite possibly the best deal we have tracked "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "lowest-price-book-cutting-board-set-w-stand-amazon",
  "title": "Lowest Price! Book Cutting Board Set w/ Stand",
  "store": "Amazon",
  "category": "Other",
  "price": 39.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T19:16:28Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head on over to Amazon where you can score this 3-Piece Book Cutting Board Set with Scalloped Stand for just $39.99 shipped (regularly $45.99)! 3-Piece Book Cutting Board Set w/ Scalloped Stand Just $39.99 shipped! This "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "fairlife-core-power-protein-shake-12-pack-amazon",
  "title": "Fairlife Core Power Protein Shake, 12 Pack",
  "store": "Amazon",
  "category": "Other",
  "price": 19.16,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T19:15:55Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this Fairlife Core Power Protein Shake, Strawberry Banana 12 Pack for only $19.16 shipped when you clip the 40% off coupon and check out through Subscribe & Save."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "as-fairy-sheer-mesh-bodysuit-amazon",
  "title": "As Fairy Sheer Mesh Bodysuit",
  "store": "Amazon",
  "category": "Other",
  "price": 14.99,
  "was": 32.99,
  "wasMarker": "(regularly $32.99",
  "url": null,
  "seenAt": "2026-11-27T19:15:23Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head over to Amazon, where Prime members can score this As Fairy Sheer Mesh Bodysuit for as low as $14.99 shipped (regularly $32.99) with promo code 7VED67MK through December 3rd. Not a Prime Member? Sign up for your fre"
  },
  "lowClaim": null,
  "code": "7VED67MK",
  "endsAt": "December 3"
 },
 {
  "id": "huel-black-edition-protein-powder-huel",
  "title": "Huel Black Edition Protein Powder",
  "store": "Huel",
  "category": "Kitchen & food",
  "price": 48,
  "was": 60,
  "wasMarker": "(Reg. $60",
  "url": null,
  "seenAt": "2026-11-27T19:13:50Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $48 (Reg. $60)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "my-everyday-lunch-just-got-more-affordable-with-huel-huel",
  "title": "My everyday lunch just got more affordable with Huel Black Edition",
  "store": "Huel",
  "category": "Kitchen & food",
  "price": 48,
  "was": 60,
  "wasMarker": "(Reg. $60",
  "url": null,
  "seenAt": "2026-11-27T19:13:50Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $48 (Reg. $60)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "hop-over-to-amazon-to-snag-this-befare-7-quart-metal-amazon",
  "title": "hop over to Amazon to snag this BeFare 7-quart Metal Colander with Wood Handles",
  "store": "Amazon",
  "category": "Other",
  "price": 29.99,
  "was": 36.75,
  "wasMarker": "(regularly $36.75",
  "url": null,
  "seenAt": "2026-11-27T19:13:36Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hop over to Amazon to snag this BeFare 7-quart Metal Colander with Wood Handles for just $29.99 (regularly $36.75)! Metal Colander with Wood Handles– 3 colors Just $29.99 (reg. $36.75)! Need a kitchen"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "asus-chromebook-15-6-laptop-walmart",
  "title": "ASUS Chromebook 15.6″ Laptop",
  "store": "Walmart",
  "category": "Computing",
  "price": 159,
  "was": 249,
  "wasMarker": "(Reg. $249",
  "url": null,
  "seenAt": "2026-11-27T19:10:12Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "As part of its Black Friday sale, Walmart has this ASUS Chromebook 15.6″ Laptop for only $159 shipped !"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "dokotoo-women-s-waffle-knit-sweatshirt-amazon",
  "title": "Dokotoo Women’s Waffle Knit Sweatshirt",
  "store": "Amazon",
  "category": "Apparel",
  "price": 18.97,
  "was": 31.88,
  "wasMarker": "(regularly $31.88",
  "url": null,
  "seenAt": "2026-11-27T19:09:44Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Run over to Amazon where Prime members can grab this Dokotoo Women’s Waffle Knit Sweatshirt for as low as $18.97 shipped (regularly $31.88)! Women’s Waffle Knit Sweatshirt As low as $18.97 shipped (reg. $31.88) – Prime m"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "i-shared-these-family-matching-pajama-pants-earlier--walmart",
  "title": "I shared these Family Matching Pajama Pants earlier and they went CRAZY! They’re",
  "store": "Walmart",
  "category": "Apparel",
  "price": 5,
  "was": 20,
  "wasMarker": "(Reg. $20",
  "url": null,
  "seenAt": "2026-11-27T19:05:52Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "I shared these Family Matching Pajama Pants earlier and they went CRAZY! They’re only $5 (Reg. $20) during this sale! Such an affordable option to keep up the family tradition of matching PJs! Tons of pattern/print optio"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "signature-by-ashley-simplejoy-sofa-walmart",
  "title": "Signature By Ashley Simplejoy Sofa",
  "store": "Walmart",
  "category": "Home",
  "price": 299,
  "was": 980,
  "wasMarker": "(Reg $980",
  "url": null,
  "seenAt": "2026-11-27T19:05:52Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Signature By Ashley Simplejoy Sofa $299 (Reg $980)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "blokus-strategy-board-game-target",
  "title": "Blokus Strategy Board Game",
  "store": "Target",
  "category": "Gaming",
  "price": 13.99,
  "was": 20,
  "wasMarker": "(Reg. $20",
  "url": null,
  "seenAt": "2026-11-27T19:03:13Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 29th, hurry over to Target.com where you can grab the Blokus Strategy Board Game for just $13.99 (reg. $19.99) as part of their Black Friday Sale! Blokus Strategy Board Game Just $13.99 (reg. $19.99)! Bl"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "adidas-kid-s-campus-00s-shoes-adidas",
  "title": "adidas Kid’s Campus 00S Shoes",
  "store": "Adidas",
  "category": "Apparel",
  "price": 45,
  "was": 90,
  "wasMarker": "(reg $90",
  "url": null,
  "seenAt": "2026-11-27T19:03:11Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Get these adidas Kid’s Campus 00S Shoes for just $45 (reg $90)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "11/28"
 },
 {
  "id": "adidas-men-s-galaxy-7-running-shoes-adidas",
  "title": "adidas Men’s Galaxy 7 Running Shoes",
  "store": "Adidas",
  "category": "Phones & wearables",
  "price": 24,
  "was": 60,
  "wasMarker": "(reg $60",
  "url": null,
  "seenAt": "2026-11-27T19:03:11Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Grab these adidas Men’s Galaxy 7 Running Shoes for just $24 (reg $60)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "11/28"
 },
 {
  "id": "adidas-women-s-galaxy-7-running-shoes-adidas",
  "title": "Adidas Women’s Galaxy 7 Running Shoes",
  "store": "Adidas",
  "category": "Phones & wearables",
  "price": 24,
  "was": 60,
  "wasMarker": "(reg $60",
  "url": null,
  "seenAt": "2026-11-27T19:03:11Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Score these Adidas Women’s Galaxy 7 Running Shoes for just $24 (reg $60)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "11/28"
 },
 {
  "id": "women-s-gazelle-shoes-adidas",
  "title": "Women’s Gazelle Shoes",
  "store": "Adidas",
  "category": "Apparel",
  "price": 78,
  "was": 130,
  "wasMarker": "(reg $130",
  "url": null,
  "seenAt": "2026-11-27T19:03:11Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Grab these Women’s Gazelle Shoes for only $78 (reg $130)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "11/28"
 },
 {
  "id": "nex-playground-amazon",
  "title": "🔥Nex Playground",
  "store": "Amazon",
  "category": "Other",
  "price": 209,
  "was": 299,
  "wasMarker": "(reg $299",
  "url": null,
  "seenAt": "2026-11-27T19:02:13Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "We got the Nex Playground Gaming System for our kids last Christmas, and they still play with it EVERY SINGLE DAY! There is no need for controllers; you just use your body to play. Fun for the entire family! It reminds m"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "mini-personal-fridge-walmart",
  "title": "Mini Personal Fridge",
  "store": "Walmart",
  "category": "Other",
  "price": 29.84,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T18:58:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Walmart has this Frigidaire 9 Can Retro Mini Fridge for just $29.84 right now!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "re-line-biotin-shampoo-and-conditioner-set-for-hair--amazon",
  "title": "re:line Biotin Shampoo and Conditioner Set for Hair Growth",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 23.97,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T18:56:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this re:line Biotin Shampoo and Conditioner for Hair Growth for just $23.97 shipped when you check out through Subcrib & Save!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "head-over-to-amazon-where-prime-members-can-scoop-up-amazon",
  "title": "Head over to Amazon where Prime members can scoop up this RESOVO Belt Hanger",
  "store": "Amazon",
  "category": "Other",
  "price": 6.25,
  "was": 8.99,
  "wasMarker": "(regularly $8.99",
  "url": null,
  "seenAt": "2026-11-27T18:53:27Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head over to Amazon where Prime members can scoop up this RESOVO Belt Hanger for only $6.25 shipped (regularly $8.99)! Belt Hanger Only $6.25 shipped – Prime member price! This organizer has 14 belt hooks and can hold up"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "puliv-large-pill-bottle-organizer-amazon",
  "title": "PULIV Large Pill Bottle Organizer",
  "store": "Amazon",
  "category": "Home",
  "price": 8.53,
  "was": 13.99,
  "wasMarker": "(regularly $13.99",
  "url": null,
  "seenAt": "2026-11-27T18:51:28Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head over to Amazon and score this PULIV Large Pill Bottle Organizer for just $8.53 shipped (regularly $13.99) when you opt to Subscribe & Save. Collin personally owns this pill organizer and loves it! No more opening a "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "amazon-kids-tablet-8-amazon",
  "title": "Amazon Kids Tablet 8",
  "store": "Amazon",
  "category": "Computing",
  "price": 130,
  "was": 500,
  "wasMarker": "(Reg. $500",
  "url": null,
  "seenAt": "2026-11-27T18:49:26Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $130 (Reg. $500)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "samsung-s-165hz-m9-oled-smart-monitor-hits-amazon-lo-amazon",
  "title": "Samsung’s 165Hz M9 OLED Smart Monitor hits Amazon low for Black Friday",
  "store": "Amazon",
  "category": "TV & monitors",
  "price": 420,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T18:49:15Z",
  "source": {
   "name": "9to5Toys",
   "quote": "As part of the ongoing Black Friday sale , Amazon is offering Samsung’s 32-inch OLED M9 (M90SF) 4K 165Hz QD-OLED Smart Monitor for $1,179.99 shipped . That’s a solid $420 discount on its regular $1,600 price tag, marking"
  },
  "lowClaim": "new low",
  "code": null,
  "endsAt": null
 },
 {
  "id": "codenames-board-game-2nd-edition-amazon",
  "title": "Codenames Board Game (2nd Edition)",
  "store": "Amazon",
  "category": "Gaming",
  "price": 19.98,
  "was": 24.99,
  "wasMarker": "(regularly $24.99",
  "url": null,
  "seenAt": "2026-11-27T18:46:39Z",
  "source": {
   "name": "Hip2Save",
   "quote": "RUN over to Amazon where Prime members can score the Codenames Board Game (2nd Edition) for just $19.98 shipped (regularly $24.99) as part of their Black Friday Sale! Codenames Board Game (2nd Edition) Just $19.98 shippe"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "sol-de-janeiro-jet-set-3-piece-body-care-kits-lotion-amazon",
  "title": "Sol de Janeiro Jet Set 3-Piece Body Care Kits + Lotion",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 24,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T18:44:07Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hurry over to Amazon to grab a Sol de Janeiro Jet Set 3-Piece Body Care Kit for just $24.22 shipped or less when you opt to Subscribe & Save (regularly $34)! Even better, you can currently score a FRE"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "full-size-moisturizers-ultabeauty",
  "title": "Full Size Moisturizers",
  "store": "Ulta Beauty",
  "category": "Other",
  "price": 15,
  "was": 25,
  "wasMarker": "(reg $25",
  "url": null,
  "seenAt": "2026-11-27T18:36:00Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "The Full Size Moisturizers are just $15 (reg $25)! A great time to stock up on your faves! Even the popular Glow Getter is this price!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "i-love-love-love-this-whipped-vanilla-sleep-mask-gra-ultabeauty",
  "title": "I love, love, LOVE this Whipped Vanilla Sleep Mask ! Grab it while it",
  "store": "Ulta Beauty",
  "category": "Other",
  "price": 7.8,
  "was": 13,
  "wasMarker": "(reg $13",
  "url": null,
  "seenAt": "2026-11-27T18:36:00Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "I love, love, LOVE this Whipped Vanilla Sleep Mask ! Grab it while it is just $7.80 (reg $13)."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "glad-forceflex-trash-bags-110-count-amazon",
  "title": "Glad ForceFlex Trash Bags 110-Count",
  "store": "Amazon",
  "category": "Other",
  "price": 17.57,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T18:25:04Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Glad ForceFlex Trash Bags 110-Count Only $17.57 Shipped on Amazon"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "no-boundaries-cozy-teddy-shorts-walmart",
  "title": "No Boundaries Cozy Teddy Shorts",
  "store": "Walmart",
  "category": "Other",
  "price": 6.74,
  "was": 15,
  "wasMarker": "(regularly $15",
  "url": null,
  "seenAt": "2026-11-27T18:21:22Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these No Boundaries Cozy Teddy Shorts for only $6.74 (regularly $15)! Available in four colors."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "hanes-men-s-sleep-pants-2-pack-walmart",
  "title": "Hanes Men’s Sleep Pants 2-Pack",
  "store": "Walmart",
  "category": "Apparel",
  "price": 13.48,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T18:18:59Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Walmart has this Hanes Knit Sleep Pants 2-Pack for only $13.48 ! That’s only $6.74 per pair. Hurry — these are selling fast!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "target-lego-deals-lego-disney-frozen-olaf-and-bruni--target",
  "title": "Target LEGO Deals: LEGO Disney Frozen Olaf and Bruni’s Picnic Fun",
  "store": "Target",
  "category": "Toys & games",
  "price": 23.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T18:13:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get this LEGO Disney Frozen Olaf and Bruni’s Picnic Fun for just $23.99 !"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "ulta-beauty-boxes-ultabeauty",
  "title": "Ulta Beauty Boxes",
  "store": "Ulta Beauty",
  "category": "Beauty & jewellery",
  "price": 16.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T18:11:37Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Check out this deal on the popular Beauty Boxes that are at Ulta . Right now, they are $16.99 (reg $19.99 with a $133 value)! These always sell like CRAZY, and last year they sold out! Just such a good tween gift. You ca"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "rare-black-friday-sandisk-storage-deals-now-live-ssd-amazon",
  "title": "Rare Black Friday SanDisk storage deals now live: SSDs, microSD cards, more",
  "store": "Amazon",
  "category": "Computing",
  "price": 13,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T18:09:46Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Rare Black Friday SanDisk storage deals now live: SSDs, microSD cards, more from just $13 (Up to 46% off)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "cute-st-john-s-bay-faux-fur-lined-winter-boots-target",
  "title": "cute St John’s Bay Faux Fur Lined Winter Boots",
  "store": "Target",
  "category": "Apparel",
  "price": 19.99,
  "was": 70,
  "wasMarker": "(was $70",
  "url": null,
  "seenAt": "2026-11-27T18:03:55Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Get these cute St John’s Bay Faux Fur Lined Winter Boots for $19.99 (was $70)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "st-john-s-bay-hope-stacked-heel-booties-target",
  "title": "St. John’s Bay Hope Stacked Heel Booties",
  "store": "Target",
  "category": "Apparel",
  "price": 19.99,
  "was": 40,
  "wasMarker": "(reg $40",
  "url": null,
  "seenAt": "2026-11-27T18:03:55Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Score these St. John’s Bay Hope Stacked Heel Booties for $19.99 (reg $40)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "women-s-maddox-chelsea-boots-target",
  "title": "Women’s Maddox Chelsea Boots",
  "store": "Target",
  "category": "Apparel",
  "price": 27.99,
  "was": 60,
  "wasMarker": "(was $60",
  "url": null,
  "seenAt": "2026-11-27T18:03:55Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "You can grab these Women’s Maddox Chelsea Boots for only $27.99 (was $60)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "cerave-night-cream-with-peptides-niacinamide-1-7oz-cerave",
  "title": "CeraVe Night Cream with Peptides & Niacinamide, 1.7oz",
  "store": "CeraVe",
  "category": "Beauty & jewellery",
  "price": 11,
  "was": 15.5,
  "wasMarker": "(Reg. $15.50",
  "url": null,
  "seenAt": "2026-11-27T17:59:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $11 (Reg. $15.50)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "protege-20-inch-hardside-carry-on-spinner-luggage-walmart",
  "title": "Protege 20 Inch Hardside Carry-on Spinner Luggage",
  "store": "Walmart",
  "category": "Other",
  "price": 24,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:54:53Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "As part of Walmart Black Friday Sale, you can get Protege 20 Inch Hardside Upright Luggage for only $24 right now! Available in four colors."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "men-s-goodfellow-co-every-wear-fleece-crewneck-pullo-target",
  "title": "Men’s Goodfellow & Co Every Wear Fleece Crewneck Pullover Sweatshirt",
  "store": "Target",
  "category": "Apparel",
  "price": 10,
  "was": 20,
  "wasMarker": "(reg. $20",
  "url": null,
  "seenAt": "2026-11-27T17:43:43Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get this Men’s Goodfellow & Co Every Wear Fleece Crewneck Pullover Sweatshirt for just $10 (reg. $20!)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "toddler-character-long-sleeve-pajama-sets-walmart",
  "title": "Toddler Character Long Sleeve Pajama Sets",
  "store": "Walmart",
  "category": "Other",
  "price": 6,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:43:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Walmart has these Toddler Character Pajama Sets for only $6 right now!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "sweet-shimmer-min-ultabeauty",
  "title": "Sweet & Shimmer Min",
  "store": "Ulta Beauty",
  "category": "Other",
  "price": 0.9,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:34:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "You can get Sweet & Shimmer Minis for just $0.90 each at Ulta right now!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "wrangler-workwear-men-s-hoodies-walmart",
  "title": "Wrangler Workwear Men’s Hoodies",
  "store": "Walmart",
  "category": "Other",
  "price": 13,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:32:44Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "As part of Walmart Black Friday Sale, you can get Wrangler Workwear Men’s Hoodies for only $13 ! Choose from several colors in sizes S to 3XL."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "amazon-alexa-digital-photo-frame-amazon",
  "title": "Amazon Alexa Digital Photo Frame",
  "store": "Amazon",
  "category": "Smart home",
  "price": 115,
  "was": 200,
  "wasMarker": "(Reg. $200",
  "url": null,
  "seenAt": "2026-11-27T17:31:47Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $115 (Reg. $200)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "lunakai-pro-usa-made-women-s-hair-growth-restore-vit-amazon",
  "title": "Lunakai PRO USA Made Women’s Hair Growth & Restore Vitamins, 90 Count",
  "store": "Amazon",
  "category": "Other",
  "price": 15.17,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:30:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this Lunakai PRO USA Made Women’s Hair Growth & Restore Vitamins, 90 Count, for only $15.17 shipped when you clip the 25% off coupon and check out through Subscribe & Save (regularly $39.95)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "you-can-also-get-these-lunakai-usa-made-hair-vitamin-amazon",
  "title": "You can also get these Lunakai USA Made Hair Vitamins for Men, 90 Capsules",
  "store": "Amazon",
  "category": "Other",
  "price": 10.42,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:30:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "You can also get these Lunakai USA Made Hair Vitamins for Men, 90 Capsules for just $10.42 shipped when you clip the 25% off e-coupon and check out through Subscribe & Save!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "12-days-of-character-socks-sets-walmart",
  "title": "12 Days of Character Socks Sets",
  "store": "Walmart",
  "category": "Apparel",
  "price": 10,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:26:32Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "As part of its Black Friday Deals, Walmart has these 12 Days of Character Socks sets for only $10 ! Choose from 11 character sets, including Peanuts, the Avengers, and Hello Kitty."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "amazon-echo-time-smart-clock-amazon",
  "title": "Amazon Echo Time Smart Clock",
  "store": "Amazon",
  "category": "Smart home",
  "price": 100,
  "was": 200,
  "wasMarker": "(Reg. $200",
  "url": null,
  "seenAt": "2026-11-27T17:25:52Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $100 (Reg. $200)"
  },
  "lowClaim": "new low",
  "code": null,
  "endsAt": null
 },
 {
  "id": "barbie-dolls-target",
  "title": "Barbie Dolls",
  "store": "Target",
  "category": "Other",
  "price": 5,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:19:04Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Target has select Barbie dolls for as low as $5 right now!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "amazon-echo-dot-max-amazon",
  "title": "Amazon Echo Dot Max",
  "store": "Amazon",
  "category": "Smart home",
  "price": 50,
  "was": 120,
  "wasMarker": "(Reg. $120",
  "url": null,
  "seenAt": "2026-11-27T17:16:55Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $50 (Reg. $120)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "ember-s-new-dishwasher-safe-smart-mug-3-just-hit-a-n-amazon",
  "title": "Ember’s new dishwasher-safe Smart Mug 3 just hit a new Black Friday low",
  "store": "Amazon",
  "category": "Smart home",
  "price": 95,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:10:54Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Ember’s new dishwasher-safe Smart Mug 3 just hit a new Black Friday low at $95 (Save $55)"
  },
  "lowClaim": "new low",
  "code": null,
  "endsAt": null
 },
 {
  "id": "grace-stella-cooling-eye-roller-amazon",
  "title": "Grace & Stella Cooling Eye Roller",
  "store": "Amazon",
  "category": "Other",
  "price": 6.7,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:10:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this grace & stella Under Eye Brightener with Cooling Metal Rollerball for just $6.70 shipped when you check out through Subscribe & Save!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "grace-stella-lip-gloss-butter-amazon",
  "title": "Grace & Stella Lip Gloss Butter",
  "store": "Amazon",
  "category": "Other",
  "price": 7.15,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:10:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has these Grace & Stella Lip Gloss Butters for just $7.15 shipped when you check out through Subscribe & Save!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "amazon-fire-tv-stick-4k-newest-model-amazon",
  "title": "Amazon Fire TV Stick 4K (Newest Model)",
  "store": "Amazon",
  "category": "TV & monitors",
  "price": 20,
  "was": 60,
  "wasMarker": "(Reg. $60",
  "url": null,
  "seenAt": "2026-11-27T17:07:58Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $20 (Reg. $60)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "maryruth-multivitamin-for-women-men-kids-32-oz-amazon",
  "title": "MaryRuth Multivitamin for Women, Men & Kids, 32 oz",
  "store": "Amazon",
  "category": "Health",
  "price": 20.49,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:04:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this MaryRuth Multivitamin for Women, Men & Kids, 32 oz for just $20.49 shipped when you check out through Subscribe & Save! This is the HUGE bottle and such a great price!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "or-get-this-maryruth-s-daily-liquid-hair-formula-16--amazon",
  "title": "Or get this MaryRuth’s Daily Liquid Hair Formula, 16 fl oz",
  "store": "Amazon",
  "category": "Health",
  "price": 18.87,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:04:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Or get this MaryRuth’s Daily Liquid Hair Formula, 16 fl oz for just $18.87 shipped when you check out through Subscribe & Save!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "or-get-this-maryruth-s-liquid-nighttime-multimineral-amazon",
  "title": "Or get this MaryRuth’s Liquid Nighttime Multimineral, 15.22 oz",
  "store": "Amazon",
  "category": "Health",
  "price": 10.68,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:04:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Or get this MaryRuth’s Liquid Nighttime Multimineral, 15.22 oz for just $10.68 shipped when you check out through Subscribe & Save!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "nike-kids-runner-5-shoes-nike",
  "title": "Nike Kids’ Runner 5 Shoes",
  "store": "Nike",
  "category": "Apparel",
  "price": 47.04,
  "was": 60,
  "wasMarker": "(reg $60",
  "url": null,
  "seenAt": "2026-11-27T17:00:18Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Nike Kids’ Runner 5 Shoes $47.04 (reg $60)"
  },
  "lowClaim": null,
  "code": "TAKE20",
  "endsAt": null
 },
 {
  "id": "nike-men-s-flex-train-shoes-nike",
  "title": "Nike Men’s Flex Train Shoes",
  "store": "Nike",
  "category": "Apparel",
  "price": 49.97,
  "was": 80,
  "wasMarker": "(reg $80",
  "url": null,
  "seenAt": "2026-11-27T17:00:18Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Nike Men’s Flex Train Shoes $49.97 (reg $80)"
  },
  "lowClaim": null,
  "code": "TAKE20",
  "endsAt": null
 },
 {
  "id": "nike-women-s-revolution-8-shoes-nike",
  "title": "Nike Women’s Revolution 8 Shoes",
  "store": "Nike",
  "category": "Apparel",
  "price": 59.97,
  "was": 75,
  "wasMarker": "(reg $75",
  "url": null,
  "seenAt": "2026-11-27T17:00:18Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Nike Women’s Revolution 8 Shoes $59.97 (reg $75)"
  },
  "lowClaim": null,
  "code": "TAKE20",
  "endsAt": null
 },
 {
  "id": "nike-women-s-winflo-11-shoes-nike",
  "title": "Nike Women’s Winflo 11 Shoes",
  "store": "Nike",
  "category": "Apparel",
  "price": 87.97,
  "was": 119,
  "wasMarker": "(reg $119",
  "url": null,
  "seenAt": "2026-11-27T17:00:18Z",
  "source": {
   "name": "Passion for Savings",
   "quote": "Nike Women’s Winflo 11 Shoes $87.97 (reg $119)"
  },
  "lowClaim": null,
  "code": "TAKE20",
  "endsAt": null
 },
 {
  "id": "dawn-powerwash-4-pack-amazon",
  "title": "Dawn Powerwash 4-Pack",
  "store": "Amazon",
  "category": "Other",
  "price": 10.66,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T17:00:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head over to Amazon where you can score this Dawn Platinum Powerwash Dish Spray Bottle w/ 3 refills in Fresh Scent for just $10.66 shipped or less when you opt to Subscribe & Save! Dawn Platinum Powerwash Dish Spray 16oz"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "lego-technic-koenigsegg-jesko-absolut-grey-hypercar--walmart",
  "title": "LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar Set",
  "store": "Walmart",
  "category": "Toys & games",
  "price": 24.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T16:59:44Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Walmart has this LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar Set for only $24.99 right now!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "brooks-running-shoes-sale-prices-woot",
  "title": "Brooks Running Shoes Sale: Prices",
  "store": "Woot",
  "category": "Apparel",
  "price": 53.89,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T16:58:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Prices start as low as low as $53.89 after code. Hurry — styles and sizes are selling fast!"
  },
  "lowClaim": null,
  "code": "BIGFRIDAY",
  "endsAt": null
 },
 {
  "id": "family-feud-the-big-buzzer-edition-party-card-game-target",
  "title": "Family Feud The Big Buzzer Edition Party Card Game",
  "store": "Target",
  "category": "Gaming",
  "price": 10,
  "was": 20,
  "wasMarker": "(reg. $20",
  "url": null,
  "seenAt": "2026-11-27T16:54:46Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "You can get Family Feud The Big Buzzer Edition Party Card Game for just $10 (reg. $20!)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "game-of-life-target",
  "title": "Game Of Life",
  "store": "Target",
  "category": "Gaming",
  "price": 10,
  "was": 25,
  "wasMarker": "(reg. $25",
  "url": null,
  "seenAt": "2026-11-27T16:54:46Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "You can get The Game Of Life for just $10 (reg. $25!)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "you-can-also-grab-poetry-for-neanderthals-target",
  "title": "You can also grab Poetry for Neanderthals",
  "store": "Target",
  "category": "Other",
  "price": 10,
  "was": 20,
  "wasMarker": "(reg. $20",
  "url": null,
  "seenAt": "2026-11-27T16:54:46Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "You can also grab Poetry for Neanderthals for only $10 (reg. $20!)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "wooden-13-piece-christmas-nativity-scene-set-amazon",
  "title": "Wooden 13-Piece Christmas Nativity Scene Set",
  "store": "Amazon",
  "category": "Other",
  "price": 9.49,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T16:51:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has this adorable Wooden 13-Piece Christmas Nativity Scene Set for just $9.49 right now!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "ua-charged-assert-10-men-s-running-shoes-underarmour",
  "title": "UA Charged Assert 10 Men’s Running Shoes",
  "store": "Under Armour",
  "category": "Apparel",
  "price": 30.07,
  "was": 75,
  "wasMarker": "(regularly $75",
  "url": null,
  "seenAt": "2026-11-27T16:46:35Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these UA Charged Assert 10 Men’s Running Shoes for only $30.07 shipped after stacked codes (regularly $75)! Available in six colors."
  },
  "lowClaim": null,
  "code": "BLACKFRIDAY",
  "endsAt": "November 29, 2026"
 },
 {
  "id": "ua-charged-gemini-women-s-running-shoes-underarmour",
  "title": "UA Charged Gemini Women’s Running Shoes",
  "store": "Under Armour",
  "category": "Apparel",
  "price": 42.82,
  "was": 110,
  "wasMarker": "(regularly $110",
  "url": null,
  "seenAt": "2026-11-27T16:46:35Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these UA Charged Gemini Women’s Running Shoes for only $42.82 shipped after stacked codes (regularly $110)! Available in four colors. Get the Men’s version here."
  },
  "lowClaim": null,
  "code": "BLACKFRIDAY",
  "endsAt": "November 29, 2026"
 },
 {
  "id": "ua-expanse-mid-waterproof-men-s-boots-underarmour",
  "title": "UA Expanse Mid Waterproof Men’s Boots",
  "store": "Under Armour",
  "category": "Apparel",
  "price": 63.22,
  "was": 130,
  "wasMarker": "(regularly $130",
  "url": null,
  "seenAt": "2026-11-27T16:46:35Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these UA Expanse Mid Waterproof Men’s Boots for only $63.22 shipped after stacked codes (regularly $130)!"
  },
  "lowClaim": null,
  "code": "BLACKFRIDAY",
  "endsAt": "November 29, 2026"
 },
 {
  "id": "ua-pursuit-4-men-s-running-shoes-underarmour",
  "title": "UA Pursuit 4 Men’s Running Shoes",
  "store": "Under Armour",
  "category": "Apparel",
  "price": 34.66,
  "was": 75,
  "wasMarker": "(regularly $75",
  "url": null,
  "seenAt": "2026-11-27T16:46:35Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these UA Pursuit 4 Men’s Running Shoes for only $34.66 shipped after stacked promo codes (regularly $75)! Available in four colors."
  },
  "lowClaim": null,
  "code": "BLACKFRIDAY",
  "endsAt": "November 29, 2026"
 },
 {
  "id": "ua-rogue-5-men-s-running-shoes-underarmour",
  "title": "UA Rogue 5 Men’s Running Shoes",
  "store": "Under Armour",
  "category": "Apparel",
  "price": 40.78,
  "was": 85,
  "wasMarker": "(regularly $85",
  "url": null,
  "seenAt": "2026-11-27T16:46:35Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these UA Rogue 5 Men’s Running Shoes for only $40.78 shipped after stacked codes (regularly $85)! Available in three colors."
  },
  "lowClaim": null,
  "code": "BLACKFRIDAY",
  "endsAt": "November 29, 2026"
 },
 {
  "id": "ua-st-court-men-s-shoes-underarmour",
  "title": "UA ST Court Men’s Shoes",
  "store": "Under Armour",
  "category": "Apparel",
  "price": 34.15,
  "was": 75,
  "wasMarker": "(regularly $75",
  "url": null,
  "seenAt": "2026-11-27T16:46:35Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these UA ST Court Men’s Shoes for only $34.15 shipped after stacked codes (regularly $75)! Available in two colors."
  },
  "lowClaim": null,
  "code": "BLACKFRIDAY",
  "endsAt": "November 29, 2026"
 },
 {
  "id": "ua-st-court-suede-men-s-shoes-underarmour",
  "title": "UA ST Court Suede Men’s Shoes",
  "store": "Under Armour",
  "category": "Apparel",
  "price": 34.66,
  "was": 75,
  "wasMarker": "(regularly $75",
  "url": null,
  "seenAt": "2026-11-27T16:46:35Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get these UA ST Court Suede Men’s Shoes for only $34.66 shipped after stacked codes (regularly $75)!"
  },
  "lowClaim": null,
  "code": "BLACKFRIDAY",
  "endsAt": "November 29, 2026"
 },
 {
  "id": "lego-star-wars-kylo-ren-s-command-shuttle-walmart",
  "title": "LEGO Star Wars Kylo Ren’s Command Shuttle",
  "store": "Walmart",
  "category": "Toys & games",
  "price": 35,
  "was": 69.99,
  "wasMarker": "(regularly $69.99",
  "url": null,
  "seenAt": "2026-11-27T16:46:06Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get this LEGO Star Wars Kylo Ren’s Command Shuttle for only $35 (regularly $69.99)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "women-s-lace-up-ankle-snow-boots-amazon",
  "title": "Women’s Lace Up Ankle Snow Boots",
  "store": "Amazon",
  "category": "Apparel",
  "price": 29.59,
  "was": null,
  "wasMarker": null,
  "url": "https://amazon.com/dp/B0HC1GCF71",
  "seenAt": "2026-11-27T16:45:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has these DREAM PAIRS Women’s Lace Up Ankle Snow Boots for just $29.59 shipped when you use the promo code LPCVD5WI at checkout! This is the lowest price on record!"
  },
  "lowClaim": "lowest price yet",
  "code": "LPCVD5WI",
  "endsAt": null
 },
 {
  "id": "lego-creator-3-in-1-cute-animals-red-panda-set-walmart",
  "title": "LEGO Creator 3 in 1 Cute Animals: Red Panda Set",
  "store": "Walmart",
  "category": "Toys & games",
  "price": 15,
  "was": 29.99,
  "wasMarker": "(regularly $29.99",
  "url": null,
  "seenAt": "2026-11-27T16:44:24Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Get this LEGO Creator 3 in 1 Cute Animals: Red Panda Set for only $15 (regularly $29.99)!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "lego-sets-walmart",
  "title": "LEGO Sets",
  "store": "Walmart",
  "category": "Toys & games",
  "price": 15,
  "was": 30,
  "wasMarker": "(Reg. $30",
  "url": null,
  "seenAt": "2026-11-27T16:44:24Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "These LEGO sets are just $15 at Walmart right now!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "velotric-brings-back-lowest-prices-in-final-black-fr-velotric",
  "title": "Velotric brings back lowest prices in final Black Friday sale phase: Fold 1 Plus e-bike",
  "store": "Velotric",
  "category": "Outdoors & fitness",
  "price": 1199,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T16:31:14Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Velotric brings back lowest prices in final Black Friday sale phase: Fold 1 Plus e-bike at $1,199, more from $1,099"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "nike-unisex-everyday-training-crew-socks-6-packs-nike",
  "title": "Nike Unisex Everyday Training Crew Socks 6-Packs",
  "store": "Nike",
  "category": "Apparel",
  "price": 16.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T16:31:06Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Macy’s has these Nike Unisex Everyday Cushioned Crew Socks, 6-Pack for only $16.99 right now!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "wild-fable-sweatpants-hoodies-target",
  "title": "Wild Fable Sweatpants & Hoodies",
  "store": "Target",
  "category": "Other",
  "price": 15,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T16:30:01Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Right now at Target, you can get Wild Fable sweatpants & hoodies for just $15! Hurry – sizes and colors will sell out."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29, 2026"
 },
 {
  "id": "no-boundaries-women-s-cargo-pants-walmart",
  "title": "No Boundaries Women’s Cargo Pants",
  "store": "Walmart",
  "category": "Apparel",
  "price": 12.5,
  "was": 16.98,
  "wasMarker": "(regularly $16.98",
  "url": null,
  "seenAt": "2026-11-27T16:19:18Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hurry over to Walmart.com where you can snag these No Boundaries Women’s Cargo Pants for just $12.50 (regularly $16.98) during Walmart’s Black Friday Sale! No Boundaries Women’s Cargo Pants Only $12.50 (reg. $16.98)! The"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "team-fave-lanc-me-mascaras-amazon",
  "title": "Team-Fave Lancôme Mascaras",
  "store": "Amazon",
  "category": "Other",
  "price": 13,
  "was": 30,
  "wasMarker": "(Reg. $30",
  "url": null,
  "seenAt": "2026-11-27T16:12:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hurry over to Amazon where they are offering some sweet deals on Lancôme Mascaras, plus you can save even more when you opt to Subscribe & Save! Lancôme Lash Idôle Mascara $14 (reg. $30) Opt to Subscribe & Save (5-10% of"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "free-shipping-on-qualifying-orders-sorting-hat-surpr-target",
  "title": "free shipping on qualifying orders! Sorting Hat Surprise Hot Chocolate Bomb",
  "store": "Target",
  "category": "Kitchen & food",
  "price": 3.49,
  "was": 4.99,
  "wasMarker": "(reg. $4.99",
  "url": null,
  "seenAt": "2026-11-27T16:11:39Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 29th, hurry to Target.com where you can score 30% off select Harry Potter Candy as part of Target’s Black Friday Sale! Don’t forget, Target Circle Card holders get an extra 5% off and score free shipping"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "traeger-pro-22-bronze-pellet-grill-lowes",
  "title": "Traeger Pro 22 Bronze Pellet Grill",
  "store": "Lowe’s",
  "category": "Kitchen & food",
  "price": 389,
  "was": 549,
  "wasMarker": "(regularly $549",
  "url": null,
  "seenAt": "2026-11-27T16:08:20Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Today only, November 27th, hurry over to Lowes.com and score this Traeger Pro 22 Bronze Pellet Grill for only $389 delivered (regularly $549) as part of their Black Friday Sale! Even sweeter, you’ll also snag a FREE 20-p"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "go-target-universal-thread-tote-bags-target",
  "title": "GO! Target Universal Thread Tote Bags",
  "store": "Target",
  "category": "Home",
  "price": 6,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T16:05:30Z",
  "source": {
   "name": "Hip2Save",
   "quote": "GO! Target Universal Thread Tote Bags ONLY $6"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 29"
 },
 {
  "id": "aqara-uwb-smart-lock-u400-aqara",
  "title": "Aqara UWB Smart Lock U400",
  "store": "Aqara",
  "category": "Smart home",
  "price": 200,
  "was": 270,
  "wasMarker": "(Reg. $270",
  "url": null,
  "seenAt": "2026-11-27T16:02:26Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $200 (Reg. $270)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "hands-free-uwb-apple-home-key-matter-over-thread-mor-aqara",
  "title": "Hands-free UWB, Apple Home Key, Matter over Thread, more headline Aqara’s",
  "store": "Aqara",
  "category": "Smart home",
  "price": 200,
  "was": 270,
  "wasMarker": "(Reg. $270",
  "url": null,
  "seenAt": "2026-11-27T16:02:26Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $200 (Reg. $270)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "laneige-lip-sleeping-mask-amazon",
  "title": "Laneige Lip Sleeping Mask",
  "store": "Amazon",
  "category": "Other",
  "price": 11.4,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T16:01:32Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head over to Amazon where you can grab the popular LANEIGE Lip Sleeping Mask for as low as $11.40 shipped (regularly $24) when you opt to Subscribe & Save – the lowest price we’ve seen! LANEIGE Lip Sleeping Mask as low a"
  },
  "lowClaim": "lowest price yet",
  "code": null,
  "endsAt": null
 },
 {
  "id": "bose-noise-canceling-headphones-amazon",
  "title": "Bose Noise-Canceling Headphones",
  "store": "Amazon",
  "category": "Audio",
  "price": 229,
  "was": 429,
  "wasMarker": "(Reg. $429",
  "url": null,
  "seenAt": "2026-11-27T15:54:15Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Today, November 27th only, hurry over to Woot where you can snag these Bose QuietComfort Ultra 1st Gen headphones for only $229 (regularly $429). Amazon Prime members score free shipping on all orders when you ‘Log in wi"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "bose-quietcomfort-ultra-1st-gen-headphones-amazon",
  "title": "Bose QuietComfort Ultra 1st Gen headphones",
  "store": "Amazon",
  "category": "Audio",
  "price": 229,
  "was": 429,
  "wasMarker": "(regularly $429",
  "url": null,
  "seenAt": "2026-11-27T15:54:15Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Today, November 27th only, hurry over to Woot where you can snag these Bose QuietComfort Ultra 1st Gen headphones for only $229 (regularly $429). Amazon Prime members score free shipping on all orders when you ‘Log in wi"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "wow-macy-s-holiday-sheet-sets-macys",
  "title": "WOW! Macy’s Holiday Sheet Sets",
  "store": "Macy’s",
  "category": "Home",
  "price": 7.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T15:40:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 28th, hurry over to Macys.com to score up to 75% off holiday bedding as part of their Black Friday sale! Grab festive comforter sets in ANY size for $21.99 and complete sheet sets from $7.99 to instantly"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 28"
 },
 {
  "id": "se-premier-protein-shakes-12-count-chocolate-amazon",
  "title": "se Premier Protein Shakes (12 count), Chocolate",
  "store": "Amazon",
  "category": "Other",
  "price": 13.3,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T15:29:00Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has these Premier Protein Shakes (12 count), Chocolate, for only $13.30 shipped when you check out through Subscribe & Save!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "hop-over-to-kohls-com-to-snag-this-25-days-of-christ-kohls",
  "title": "hop over to Kohls.com to snag this 25 Days of Christmas Votive Candle Advent Calendar",
  "store": "Kohl’s",
  "category": "Home",
  "price": 24.99,
  "was": 49.99,
  "wasMarker": "(reg. $49.99",
  "url": null,
  "seenAt": "2026-11-27T15:23:11Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 28th, hop over to Kohls.com to snag this 25 Days of Christmas Votive Candle Advent Calendar for just $24.99 (reg. $49.99) as part of their Black Friday Sale! Even sweeter, you can save an extra 20% with "
  },
  "lowClaim": null,
  "code": "TAKE20",
  "endsAt": "November 28"
 },
 {
  "id": "votive-candle-advent-calendar-kohls",
  "title": "Votive Candle Advent Calendar",
  "store": "Kohl’s",
  "category": "Home",
  "price": 19.99,
  "was": 50,
  "wasMarker": "(Reg. $50",
  "url": null,
  "seenAt": "2026-11-27T15:23:11Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Votive Candle Advent Calendar Just $19.99 on Kohls.com (Reg. $50)"
  },
  "lowClaim": null,
  "code": "TAKE20",
  "endsAt": "November 28"
 },
 {
  "id": "sleenova-soundmask-sleep-headphones-amazon",
  "title": "Sleenova SoundMask Sleep Headphones",
  "store": "Amazon",
  "category": "Audio",
  "price": 89.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T15:22:58Z",
  "source": {
   "name": "Money Saving Mom",
   "quote": "Amazon has these Sleenova SoundMask Sleep Headphones for only $89.99 with free Prime shipping!"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30, 2026"
 },
 {
  "id": "goveelife-7l-smart-humidifier-max-govee",
  "title": "GoveeLife 7L Smart Humidifier Max",
  "store": "Govee",
  "category": "Smart home",
  "price": 66,
  "was": 90,
  "wasMarker": "(Reg. $90",
  "url": null,
  "seenAt": "2026-11-27T15:14:24Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $66 (Reg. $90)"
  },
  "lowClaim": "all-time low",
  "code": null,
  "endsAt": null
 },
 {
  "id": "adidas-men-s-puffer-jacket-adidas",
  "title": "Adidas Men’s Puffer Jacket",
  "store": "Adidas",
  "category": "Apparel",
  "price": 29.99,
  "was": 120,
  "wasMarker": "(Reg. $120",
  "url": null,
  "seenAt": "2026-11-27T15:01:54Z",
  "source": {
   "name": "Hip2Save",
   "quote": "While supplies last, hurry over to SideDeal where you can snag this Adidas Men’s Puffer Jacket for just $29.99 shipped when you use promo code HIP2SAVE at checkout (regularly $120)! Note that you’ll need to click through"
  },
  "lowClaim": null,
  "code": "HIP2SAVE",
  "endsAt": null
 },
 {
  "id": "mrs-meyer-s-hand-soap-3-pack-amazon",
  "title": "Mrs. Meyer’s Hand Soap 3-Pack",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 10,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T14:55:18Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Mrs. Meyer’s Hand Soap 3-Pack Just $10 Shipped on Amazon"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "24-day-squishy-advent-calendar-amazon",
  "title": "24-Day Squishy Advent Calendar",
  "store": "Amazon",
  "category": "Home",
  "price": 17.49,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T14:30:36Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 29th, head to Woot, where new customers can score this 24-Day Squishy Advent Calendar for just $17.49, and current customers can score it for just $19.99 when you use promo code BIGFRIDAY at checkout! Am"
  },
  "lowClaim": null,
  "code": "BIGFRIDAY",
  "endsAt": "November 29"
 },
 {
  "id": "assassin-s-creed-black-flag-resynced-amazon",
  "title": "Assassin’s Creed Black Flag Resynced",
  "store": "Amazon",
  "category": "Gaming",
  "price": 30,
  "was": 60,
  "wasMarker": "(Reg. $60",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Assassin’s Creed Black Flag Resynced $30 (Reg. $60) – All-time low"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "call-of-duty-modern-warfare-4-amazon",
  "title": "Call of Duty: Modern Warfare 4",
  "store": "Amazon",
  "category": "Gaming",
  "price": 60,
  "was": 70,
  "wasMarker": "(Reg. $70",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Call of Duty: Modern Warfare 4 $60 (Reg. $70)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "control-resonant-amazon",
  "title": "CONTROL Resonant",
  "store": "Amazon",
  "category": "Gaming",
  "price": 50,
  "was": 60,
  "wasMarker": "(Reg. $60",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "CONTROL Resonant $50 (Reg. $60)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "donkey-kong-bananza-amazon",
  "title": "Donkey Kong Bananza",
  "store": "Amazon",
  "category": "Gaming",
  "price": 49,
  "was": 70,
  "wasMarker": "(Reg. $70",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Donkey Kong Bananza $49 (Reg. $70)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "donkey-kong-country-returns-hd-amazon",
  "title": "Donkey Kong Country Returns HD",
  "store": "Amazon",
  "category": "Gaming",
  "price": 42,
  "was": 60,
  "wasMarker": "(Reg. $60",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Donkey Kong Country Returns HD $42 (Reg. $60)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "elden-ring-tarnished-edition-nintendo-switch-2-amazon",
  "title": "ELDEN RING: Tarnished Edition – Nintendo Switch 2",
  "store": "Amazon",
  "category": "Gaming",
  "price": 60,
  "was": 80,
  "wasMarker": "(Reg. $80",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "ELDEN RING: Tarnished Edition – Nintendo Switch 2 $60 (Reg. $80)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "ghost-of-y-tei-amazon",
  "title": "Ghost of Yōtei",
  "store": "Amazon",
  "category": "Gaming",
  "price": 35,
  "was": 55,
  "wasMarker": "(Reg. $55",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Ghost of Yōtei $35 (Reg. $55+)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "kingdom-hearts-collection-amazon",
  "title": "KINGDOM HEARTS Collection",
  "store": "Amazon",
  "category": "Gaming",
  "price": 60,
  "was": 75,
  "wasMarker": "(Reg. $75",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "KINGDOM HEARTS Collection [I–III] $60 (Reg. $75)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "kirby-air-riders-amazon",
  "title": "Kirby Air Riders",
  "store": "Amazon",
  "category": "Gaming",
  "price": 50,
  "was": 70,
  "wasMarker": "(Reg. $70",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Kirby Air Riders $50 (Reg. $70)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "kirby-and-the-forgotten-land-switch-2-edition-star-c-amazon",
  "title": "Kirby and the Forgotten Land Switch 2 Edition + Star-Crossed World",
  "store": "Amazon",
  "category": "Gaming",
  "price": 56,
  "was": 80,
  "wasMarker": "(Reg. $80",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Kirby and the Forgotten Land Switch 2 Edition + Star-Crossed World $56 (Reg. $80)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "legend-of-zelda-ocarina-of-time-amazon",
  "title": "Legend of Zelda: Ocarina of Time",
  "store": "Amazon",
  "category": "Gaming",
  "price": 55,
  "was": 60,
  "wasMarker": "(Reg. $60",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "The Legend of Zelda: Ocarina of Time $55 (Reg. $60)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "marvel-t-kon-fighting-souls-amazon",
  "title": "Marvel Tōkon: Fighting Souls",
  "store": "Amazon",
  "category": "Gaming",
  "price": 40,
  "was": 60,
  "wasMarker": "(Reg. $60",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Marvel Tōkon: Fighting Souls $40 (Reg. $60)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "marvel-s-wolverine-amazon",
  "title": "Marvel’s Wolverine",
  "store": "Amazon",
  "category": "Gaming",
  "price": 50,
  "was": 70,
  "wasMarker": "(Reg. $70",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Marvel’s Wolverine $50 (Reg. $70)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "metal-gear-solid-master-collection-vol-2-amazon",
  "title": "METAL GEAR SOLID | MASTER COLLECTION Vol. 2",
  "store": "Amazon",
  "category": "Gaming",
  "price": 30,
  "was": 50,
  "wasMarker": "(Reg. $50",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "METAL GEAR SOLID | MASTER COLLECTION Vol. 2 $30 (Reg. $50)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "nba-2k27-amazon",
  "title": "NBA 2K27",
  "store": "Amazon",
  "category": "Gaming",
  "price": 30,
  "was": 70,
  "wasMarker": "(Reg. $70",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "NBA 2K27 $30 (Reg. $70)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "nintendo-switch-sports-resort-amazon",
  "title": "Nintendo Switch Sports Resort",
  "store": "Amazon",
  "category": "Gaming",
  "price": 45,
  "was": 50,
  "wasMarker": "(Reg. $50",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Nintendo Switch Sports Resort $45 (Reg. $50)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "silent-hill-townfall-amazon",
  "title": "Silent Hill: townfall",
  "store": "Amazon",
  "category": "Gaming",
  "price": 30,
  "was": 50,
  "wasMarker": "(Reg. $50",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Silent Hill: townfall $30 (Reg. $50)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "star-wars-galactic-racer-deluxe-edition-amazon",
  "title": "Star Wars Galactic Racer: Deluxe Edition",
  "store": "Amazon",
  "category": "Gaming",
  "price": 50,
  "was": 80,
  "wasMarker": "(Reg. $80",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Star Wars Galactic Racer: Deluxe Edition $50 (Reg. $80)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "super-mario-party-jamboree-nintendo-switch-2-edition-amazon",
  "title": "Super Mario Party Jamboree – Nintendo Switch 2 Edition",
  "store": "Amazon",
  "category": "Gaming",
  "price": 59,
  "was": 80,
  "wasMarker": "(Reg. $80",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Super Mario Party Jamboree – Nintendo Switch 2 Edition $59 (Reg. $80)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "xenoblade-chronicles-switch-2-edition-amazon",
  "title": "Xenoblade Chronicles Switch 2 Edition",
  "store": "Amazon",
  "category": "Gaming",
  "price": 49,
  "was": 70,
  "wasMarker": "(Reg. $70",
  "url": null,
  "seenAt": "2026-11-27T14:23:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Xenoblade Chronicles Switch 2 Edition $49 (Reg. $70)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "amazon-lego-black-friday-offers-retired-statue-of-li-amazon",
  "title": "Amazon LEGO Black Friday offers retired Statue of Liberty",
  "store": "Amazon",
  "category": "Toys & games",
  "price": 84,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T14:01:32Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Amazon LEGO Black Friday offers retired Statue of Liberty at $84 low, and much more at up to 64% off from $12"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "hurry-poetry-for-neanderthals-game-amazon",
  "title": "HURRY! Poetry for Neanderthals Game",
  "store": "Amazon",
  "category": "Gaming",
  "price": 9.99,
  "was": 20,
  "wasMarker": "(Reg. $20",
  "url": null,
  "seenAt": "2026-11-27T13:48:11Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head over to Amazon where you can grab the Poetry for Neanderthals Game by Exploding Kittens for just $9.99 (regularly $19.99) as part of their Black Friday Sale! Poetry for Neanderthals Game Only $9.99 (reg. $19.99)! Ge"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "poetry-for-neanderthals-game-by-exploding-kittens-amazon",
  "title": "Poetry for Neanderthals Game by Exploding Kittens",
  "store": "Amazon",
  "category": "Gaming",
  "price": 9.99,
  "was": 19.99,
  "wasMarker": "(regularly $19.99",
  "url": null,
  "seenAt": "2026-11-27T13:48:11Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head over to Amazon where you can grab the Poetry for Neanderthals Game by Exploding Kittens for just $9.99 (regularly $19.99) as part of their Black Friday Sale! Poetry for Neanderthals Game Only $9.99 (reg. $19.99)! Ge"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "merkury-innovations-jellyfish-lamp-walmart",
  "title": "Merkury Innovations Jellyfish Lamp",
  "store": "Walmart",
  "category": "Home",
  "price": 10,
  "was": 25,
  "wasMarker": "(regularly $25",
  "url": null,
  "seenAt": "2026-11-27T13:43:45Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hurry over to Walmart.com where you can find this Merkury Innovations Jellyfish Lamp for only $10 (regularly $25) as part of their Black Friday Deals! Jellyfish Lamp Only $10! Collin got this lamp last time it was on sal"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "miss-mouth-s-stain-treater-3-pack-amazon",
  "title": "Miss Mouth’s Stain Treater 3-Pack",
  "store": "Amazon",
  "category": "Other",
  "price": 11,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T13:35:32Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Jump over to Amazon and score the Miss Mouth’s Messy Eater Stain Treater 4oz Spray 3-Pack for just $11.18 shipped when you clip the digital coupon and opt to Subscribe & Save! That’s just $3.73 each which is a HOT price "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "gleemoria-woven-style-christmas-figurine-sets-amazon",
  "title": "GLEEMORIA Woven Style Christmas Figurine Sets",
  "store": "Amazon",
  "category": "Toys & games",
  "price": 14.99,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T13:04:42Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head over to Amazon where you can score these GLEEMORIA Woven Style Christmas Figurine Sets for as low as $14.99 when you use promo code XMFQT62C at checkout! Woven Style Christmas Figurines 3-Piece Set – Trees $16.99 Us"
  },
  "lowClaim": null,
  "code": "XMFQT62C",
  "endsAt": null
 },
 {
  "id": "nanoleaf-light-therapy-face-mask-amazon",
  "title": "Nanoleaf Light Therapy Face Mask",
  "store": "Amazon",
  "category": "Other",
  "price": 99.99,
  "was": 249.99,
  "wasMarker": "(regularly $249.99",
  "url": null,
  "seenAt": "2026-11-27T12:54:23Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through December 2nd, hop over to Amazon where you can snag this Nanoleaf Light Therapy Face Mask for just $99.99 shipped (regularly $249.99) as part of their Black Friday Sale! Nanoleaf Light Therapy Face Mask Only $99."
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "December 2"
 },
 {
  "id": "jarlink-5-shelf-over-the-door-organizer-in-gray-amazon",
  "title": "Jarlink 5-Shelf Over-the-Door Organizer in Gray",
  "store": "Amazon",
  "category": "Home",
  "price": 18.97,
  "was": 26.99,
  "wasMarker": "(reg. $26.99",
  "url": null,
  "seenAt": "2026-11-27T12:43:51Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head over to Amazon where Prime Members can snag this Jarlink 5-Shelf Over-the-Door Organizer in Gray for just $18.97 shipped (reg. $26.99) as one of their Black Friday Deals! Jarlink Over-the-Door Or"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "babyvue-7-2-wireless-dual-baby-car-camera-amazon",
  "title": "Babyvue 7.2″ Wireless Dual Baby Car Camera",
  "store": "Amazon",
  "category": "Smart home",
  "price": 151.99,
  "was": 199.99,
  "wasMarker": "(reg. $199.99",
  "url": null,
  "seenAt": "2026-11-27T12:37:16Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 30th, dash over to Amazon where Prime members can snag this Babyvue 7.2″ Wireless Dual Baby Car Camera for just $151.99 shipped (reg. $199.99)! Wireless Dual Baby Car Camera Only $151.99 shipped (reg. $1"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30"
 },
 {
  "id": "bedelite-satin-pillowcase-2-packs-amazon",
  "title": "Bedelite Satin Pillowcase 2-Packs",
  "store": "Amazon",
  "category": "Other",
  "price": 3.18,
  "was": 6.97,
  "wasMarker": "(regularly $6.97",
  "url": null,
  "seenAt": "2026-11-27T12:31:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 30th, dash over to Amazon where Prime Members can grab these Bedelite Satin Pillowcase 2-Packs for as low as $3.18 (regularly $6.97) when you use promo code MB9JP013 at checkout! Bedelite Satin Pillowcas"
  },
  "lowClaim": null,
  "code": "MB9JP013",
  "endsAt": "November 30"
 },
 {
  "id": "jarlink-mesh-zipper-pouch-18-pack-amazon",
  "title": "JARLINK Mesh Zipper Pouch 18-Pack",
  "store": "Amazon",
  "category": "Other",
  "price": 9.99,
  "was": 15.99,
  "wasMarker": "(regularly $15.99",
  "url": null,
  "seenAt": "2026-11-27T12:25:31Z",
  "source": {
   "name": "Hip2Save",
   "quote": "If your board game boxes are falling apart or your craft drawer could use a reset, head over to Amazon where Prime members can snag this JARLINK Mesh Zipper Pouch 18-Pack for just $9.99 shipped (regularly $15.99). That’s"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "mesh-zipper-pouches-18-count-amazon",
  "title": "Mesh Zipper Pouches 18-Count",
  "store": "Amazon",
  "category": "Other",
  "price": 9.99,
  "was": 16,
  "wasMarker": "(Reg. $16",
  "url": null,
  "seenAt": "2026-11-27T12:25:31Z",
  "source": {
   "name": "Hip2Save",
   "quote": "If your board game boxes are falling apart or your craft drawer could use a reset, head over to Amazon where Prime members can snag this JARLINK Mesh Zipper Pouch 18-Pack for just $9.99 shipped (regularly $15.99). That’s"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "oeak-women-s-jelly-bras-amazon",
  "title": "OEAK Women’s Jelly Bras",
  "store": "Amazon",
  "category": "Other",
  "price": 7.83,
  "was": 24.99,
  "wasMarker": "(regularly $24.99",
  "url": null,
  "seenAt": "2026-11-27T12:19:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head to Amazon where you can score these OEAK Women’s Jelly Bras for as low as $7.83 (regularly $24.99) when you use promo code OW66FMAB at checkout! OEAK Women’s Jelly Bras as low as $14.23 (reg. $24"
  },
  "lowClaim": null,
  "code": "OW66FMAB",
  "endsAt": null
 },
 {
  "id": "keychron-b2-pro-ultra-slim-wireless-keyboard-for-mac-keychron",
  "title": "Keychron B2 Pro Ultra-Slim Wireless Keyboard for Mac/Windows",
  "store": "Keychron",
  "category": "Computing",
  "price": 32,
  "was": 40,
  "wasMarker": "(Reg. $40",
  "url": null,
  "seenAt": "2026-11-27T12:15:11Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $32 (Reg. $40)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "sweet-deals-on-select-roborock-vacuums-roborock-h60--amazon",
  "title": "sweet deals on select Roborock Vacuums! Roborock H60 Hub Cordless Stick Vacuum",
  "store": "Amazon",
  "category": "Smart home",
  "price": 149.99,
  "was": 299.99,
  "wasMarker": "(reg. $299.99",
  "url": null,
  "seenAt": "2026-11-27T12:14:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head on over to Amazon where you can score sweet deals on select Roborock Vacuums! Roborock H60 Hub Cordless Stick Vacuum Only $149.99 shipped (reg. $299.99)! This cordless stick vacuum features an au"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "macy-s-beauty-advent-calendar-macys",
  "title": "Macy’s Beauty Advent Calendar",
  "store": "Macy’s",
  "category": "Beauty & jewellery",
  "price": 59,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T12:10:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 28th, hurry over to Macys.com to score major savings on select Beauty Advent Calendars as part of their Black Friday Sale! Even sweeter, all of these sets ship for free! Created for Macy’s 25-Days of Bea"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 28"
 },
 {
  "id": "silicone-scalp-massager-amazon",
  "title": "Silicone Scalp Massager",
  "store": "Amazon",
  "category": "Other",
  "price": 5.49,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T12:05:08Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head to Amazon to grab this HEETA Scalp Massager Hair Growth Scrubber for as low as $5.49. Scalp Massager Hair Growth Scrubber in Black As low as $5.49 (regularly $7.99)! Give your scalp some extra TL"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "microsoft-s-2026-snapdragon-surface-pro-2-in-1-amazon",
  "title": "Microsoft’s 2026 Snapdragon Surface Pro 2-in-1",
  "store": "Amazon",
  "category": "Other",
  "price": 500,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T11:36:48Z",
  "source": {
   "name": "9to5Toys",
   "quote": "As part of the ongoing Black Friday sale , Amazon is offering one of Microsoft’s latest Snapdragon-powered Surface Pro 2-in-1 Copilot+ PCs for $999.99 shipped . This is regularly a $1,500 config powered by the Snapdragon"
  },
  "lowClaim": "all-time low",
  "code": null,
  "endsAt": null
 },
 {
  "id": "ugg-throw-blankets-macys",
  "title": "UGG Throw Blankets",
  "store": "Macy’s",
  "category": "Home",
  "price": 25,
  "was": 48,
  "wasMarker": "(Reg. $48",
  "url": null,
  "seenAt": "2026-11-27T11:35:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Today, November 27th only, head over to Macys.com where they are offering select UGG Throw Blankets for just $25 shipped (regularly $48) as part of their Black Friday Sale! UGG Avery Reversible Throw – 6 colors Only $25 "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "farberware-build-a-boards-w-locking-lids-kohls",
  "title": "Farberware Build-a-Boards w/ Locking Lids",
  "store": "Kohl’s",
  "category": "Other",
  "price": 14.39,
  "was": 50,
  "wasMarker": "(Reg. $50",
  "url": null,
  "seenAt": "2026-11-27T11:33:37Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Farberware Build-a-Boards w/ Locking Lids Just $14.39 on Kohls.com (Reg. $50)"
  },
  "lowClaim": null,
  "code": "TAKE20",
  "endsAt": "November 28"
 },
 {
  "id": "free-people-women-s-sweater-macys",
  "title": "Free People Women’s Sweater",
  "store": "Macy’s",
  "category": "Other",
  "price": 49.99,
  "was": 128,
  "wasMarker": "(Reg. $128",
  "url": null,
  "seenAt": "2026-11-27T11:22:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 30th, click over to Macys.com where you can snag this Free People Women’s Oversized Sweater on sale for just $49.99 shipped (regularly $128) as part of their Black Friday Sale! Free People Women’s Oversi"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30"
 },
 {
  "id": "bounty-quick-size-family-triple-roll-paper-towels-amazon",
  "title": "Bounty Quick-Size Family Triple Roll Paper Towels",
  "store": "Amazon",
  "category": "Other",
  "price": 19.99,
  "was": 29.99,
  "wasMarker": "(reg. $29.99",
  "url": null,
  "seenAt": "2026-11-27T10:35:46Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head to Amazon where you can score this Bounty Quick-Size Family Triple Roll Paper Towels for just $19.99 shipped or less (reg. $29.99) when you clip the digital coupon and opt to Subscribe & Save! Bo"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "lg-washer-dryer-set-bestbuy",
  "title": "LG Washer & Dryer Set",
  "store": "Best Buy",
  "category": "Other",
  "price": 919.98,
  "was": 1800,
  "wasMarker": "(Reg. $1,800",
  "url": null,
  "seenAt": "2026-11-27T10:27:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Today, November 27th only, dash over to BestBuy.com where you can score this LG Washer & Electric Dryer Pair for just $919.98 (regularly $1,799.98) – that’s a whopping $880 in savings! 🔥 Note that an additional fee appl"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "lg-washer-electric-dryer-pair-bestbuy",
  "title": "LG Washer & Electric Dryer Pair",
  "store": "Best Buy",
  "category": "Other",
  "price": 919.98,
  "was": 1799.98,
  "wasMarker": "(regularly $1,799.98",
  "url": null,
  "seenAt": "2026-11-27T10:27:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Today, November 27th only, dash over to BestBuy.com where you can score this LG Washer & Electric Dryer Pair for just $919.98 (regularly $1,799.98) – that’s a whopping $880 in savings! 🔥 Note that an additional fee appl"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "highly-rated-mccook-german-stainless-steel-kitchen-k-amazon",
  "title": "highly rated McCook German Stainless Steel Kitchen Knife Block Set w/ Built-in Sharpener",
  "store": "Amazon",
  "category": "Kitchen & food",
  "price": 49.99,
  "was": 99.99,
  "wasMarker": "(reg. $99.99",
  "url": null,
  "seenAt": "2026-11-27T10:11:14Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 30th, hop over to Amazon where you can snag this highly rated McCook German Stainless Steel Kitchen Knife Block Set w/ Built-in Sharpener for just $49.99 shipped (reg. $99.99) as part of their Black Frid"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30"
 },
 {
  "id": "most-affordable-m5-macbook-air-amazon",
  "title": "Most affordable M5 MacBook Air",
  "store": "Amazon",
  "category": "Computing",
  "price": 300,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T08:49:00Z",
  "source": {
   "name": "9to5Toys",
   "quote": "The official Amazon Black Friday main event is now live and not is it carrying the wild $400 price drops over on the upgraded M5 MacBook Air models , but it is now offering all four colors on the most affordable model do"
  },
  "lowClaim": "all-time low",
  "code": null,
  "endsAt": null
 },
 {
  "id": "lego-icons-project-hail-mary-lego",
  "title": "LEGO Icons Project Hail Mary",
  "store": "LEGO",
  "category": "Toys & games",
  "price": 70,
  "was": 100,
  "wasMarker": "(Reg. $100",
  "url": null,
  "seenAt": "2026-11-27T08:44:35Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $70 (Reg. $100)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "airpods-pro-3-amazon",
  "title": "AirPods Pro 3",
  "store": "Amazon",
  "category": "Audio",
  "price": 149,
  "was": 249,
  "wasMarker": "(Reg. $249",
  "url": null,
  "seenAt": "2026-11-27T08:39:00Z",
  "source": {
   "name": "9to5Toys",
   "quote": "AirPods Pro 3 $149 (Reg. $249) – $100 off, All-time low"
  },
  "lowClaim": "all-time low",
  "code": null,
  "endsAt": null
 },
 {
  "id": "tapo-matter-in-wall-outlet-samsung",
  "title": "Tapo Matter In-Wall Outlet",
  "store": "Samsung",
  "category": "Smart home",
  "price": 18,
  "was": 26,
  "wasMarker": "(Reg. $26",
  "url": null,
  "seenAt": "2026-11-27T08:36:32Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $18 (Reg. $26)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "baseus-6-in-1-70w-retractable-usb-c-travel-adapter-baseus",
  "title": "Baseus 6-in-1 70W Retractable USB-C Travel Adapter",
  "store": "Baseus",
  "category": "Charging & power",
  "price": 36,
  "was": 50,
  "wasMarker": "(Reg. $50",
  "url": null,
  "seenAt": "2026-11-27T08:31:54Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $36 (Reg. $50)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "tapo-apple-home-ready-9-in-1-usb-c-outlet-extender-tapo",
  "title": "Tapo Apple Home-ready 9-in-1 USB-C Outlet Extender",
  "store": "Tapo",
  "category": "Smart home",
  "price": 33,
  "was": 40,
  "wasMarker": "(Reg. $40",
  "url": null,
  "seenAt": "2026-11-27T05:54:44Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $33 (Reg. $40)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "gerber-prybrid-8-in-1-multi-tool-amazon",
  "title": "Gerber Prybrid 8-in-1 Multi-Tool",
  "store": "Amazon",
  "category": "Tools",
  "price": 14,
  "was": 22,
  "wasMarker": "(Reg. $22",
  "url": null,
  "seenAt": "2026-11-27T05:42:24Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Buy for $14 (Reg. $22)"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "alienware-gaming-monitors-get-massive-black-friday-d-dell",
  "title": "Alienware gaming monitors get massive Black Friday deals",
  "store": "Dell",
  "category": "Gaming",
  "price": 150,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T05:31:15Z",
  "source": {
   "name": "9to5Toys",
   "quote": "Alienware gaming monitors get massive Black Friday deals from just $150: OLED displays, dual-mode models, more"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "designer-fragrance-discovery-sets-macys",
  "title": "Designer Fragrance Discovery Sets",
  "store": "Macy’s",
  "category": "Other",
  "price": 25,
  "was": 45,
  "wasMarker": "(Reg. $45",
  "url": null,
  "seenAt": "2026-11-27T04:55:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Discover your next signature scent with Macy’s perfume sets! Through November 30th, hurry over to Macy’s, where you can snag these 17-Piece Fragrance Discovery Sets for only $25 shipped (regularly $45)! Shop our top pick"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30"
 },
 {
  "id": "rare-deal-hit-ring-wired-doorbell-4k-elite-amazon",
  "title": "Rare deal hit Ring Wired Doorbell 4K Elite",
  "store": "Amazon",
  "category": "Smart home",
  "price": 150,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T04:46:59Z",
  "source": {
   "name": "9to5Toys",
   "quote": "The Amazon Black Friday Week sale is already flying ahead of tomorrow’s main event, and there are some brilliant Ring smart doorbell and camera deals up for grabs. You can literally grab one of the Amazon brand’s latest "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "under-armour-men-s-polos-underarmour",
  "title": "Under Armour Men’s Polos",
  "store": "Under Armour",
  "category": "Other",
  "price": 28,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T04:30:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Under Armour Men’s Polos Only $28 Shipped (Easy Gift Idea for Him!)"
  },
  "lowClaim": null,
  "code": "BLACKFRIDAY",
  "endsAt": "November 29"
 },
 {
  "id": "skedaddle-over-to-amazon-to-score-dream-pairs-women--amazon",
  "title": "Skedaddle over to Amazon to score DREAM PAIRS Women’s Knee-High Cowboy Boots",
  "store": "Amazon",
  "category": "Apparel",
  "price": 25.99,
  "was": 49.99,
  "wasMarker": "(regularly $49.99",
  "url": null,
  "seenAt": "2026-11-27T03:40:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Skedaddle over to Amazon to score DREAM PAIRS Women’s Knee-High Cowboy Boots for as low as $25.99 (regularly $49.99)! DREAM PAIRS Cowboy Boots – 10 options As low as $25.99 (reg. $49.99)! DREAM PAIRS Knee-High Cowboy Boo"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "women-s-cowboy-boots-amazon",
  "title": "Women’s Cowboy Boots",
  "store": "Amazon",
  "category": "Apparel",
  "price": 25.99,
  "was": 50,
  "wasMarker": "(Reg. $50",
  "url": null,
  "seenAt": "2026-11-27T03:40:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Skedaddle over to Amazon to score DREAM PAIRS Women’s Knee-High Cowboy Boots for as low as $25.99 (regularly $49.99)! DREAM PAIRS Cowboy Boots – 10 options As low as $25.99 (reg. $49.99)! DREAM PAIRS Knee-High Cowboy Boo"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "burt-s-bees-lip-balm-advent-calendar-amazon",
  "title": "Burt’s Bees Lip Balm Advent Calendar",
  "store": "Amazon",
  "category": "Home",
  "price": 20.98,
  "was": 30,
  "wasMarker": "(Reg. $30",
  "url": null,
  "seenAt": "2026-11-27T03:10:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hop on over to Amazon where you can score sweet deals on Burt’s Bees Lip Care Sets featuring their popular lip balms and more during their Black Friday Sale! Plus, select items offer Subscribe & Save for extra savings! B"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "freshdew-1500w-ptc-ceramic-space-heater-walmart",
  "title": "FRESHDEW 1500W PTC Ceramic Space Heater",
  "store": "Walmart",
  "category": "Home",
  "price": 39.99,
  "was": 119.89,
  "wasMarker": "(regularly $119.89",
  "url": null,
  "seenAt": "2026-11-27T02:50:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hurry over to Walmart.com where you can snag this FRESHDEW 1500W PTC Ceramic Space Heater for just $39.99 shipped (regularly $119.89) during Walmart’s Black Friday Sale! FRESHDEW 1500W PTC Ceramic Space Heater Just $39.9"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "plush-bathtub-pillow-amazon",
  "title": "Plush Bathtub Pillow",
  "store": "Amazon",
  "category": "Toys & games",
  "price": 16.97,
  "was": 28,
  "wasMarker": "(Reg. $28",
  "url": null,
  "seenAt": "2026-11-27T02:40:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head to Amazon where you can score this VOXOR Plush Bath Pillow for just $16.97 (regularly $27.98) when you use promo code R6JMWZDY at checkout! Plush Bath Pillow as low as $19.97 (reg. $27.98) Use pr"
  },
  "lowClaim": null,
  "code": "R6JMWZDY",
  "endsAt": null
 },
 {
  "id": "voxor-plush-bath-pillow-amazon",
  "title": "VOXOR Plush Bath Pillow",
  "store": "Amazon",
  "category": "Toys & games",
  "price": 16.97,
  "was": 27.98,
  "wasMarker": "(regularly $27.98",
  "url": null,
  "seenAt": "2026-11-27T02:40:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head to Amazon where you can score this VOXOR Plush Bath Pillow for just $16.97 (regularly $27.98) when you use promo code R6JMWZDY at checkout! Plush Bath Pillow as low as $19.97 (reg. $27.98) Use pr"
  },
  "lowClaim": null,
  "code": "R6JMWZDY",
  "endsAt": null
 },
 {
  "id": "lumineux-teeth-whitening-strips-21-treatments-set-amazon",
  "title": "Lumineux Teeth Whitening Strips 21 Treatments Set",
  "store": "Amazon",
  "category": "Other",
  "price": 23.18,
  "was": 44.99,
  "wasMarker": "(regularly $44.99",
  "url": null,
  "seenAt": "2026-11-27T02:20:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Head to Amazon where you can score this Lumineux Teeth Whitening Strips 21 Treatments Set for just $23.18 shipped (regularly $44.99) or less when you opt to Subscribe & Save! Lumineux Teeth Whitening Strips 21 Treatments"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "blackstone-original-36-griddle-soft-cover-amazon",
  "title": "Blackstone Original 36″ Griddle Soft Cover",
  "store": "Amazon",
  "category": "Other",
  "price": 20.99,
  "was": 37.99,
  "wasMarker": "(regularly $37.99",
  "url": null,
  "seenAt": "2026-11-27T01:50:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, head to Amazon or Walmart.com and score this Blackstone Original 36″ Griddle Soft Cover for only $20.99 (regularly $37.99)! Blackstone Original Griddle Cover Only $20.99 (reg. $37.99) This weather-res"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "kobalt-nfl-mini-toolboxes-lowes",
  "title": "Kobalt NFL Mini Toolboxes",
  "store": "Lowe’s",
  "category": "Other",
  "price": 24.98,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T01:35:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Through November 30th, hurry over to Lowes.com where MyLowe’s Rewards Members (free to join) can score these Kobalt NFL Mini Toolboxes for only $24.98 (regularly $31.98) after an automatic $7 discount at checkout! Plus, "
  },
  "lowClaim": null,
  "code": null,
  "endsAt": "November 30"
 },
 {
  "id": "kitsch-hair-perfume-amazon",
  "title": "Kitsch Hair Perfume",
  "store": "Amazon",
  "category": "Beauty & jewellery",
  "price": 10.49,
  "was": 20,
  "wasMarker": "(Reg. $20",
  "url": null,
  "seenAt": "2026-11-27T01:30:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hop on over to Amazon where you can score Kitsch Hair Perfume for just $10.49 shipped or less (regularly $19.99) when you clip the digital coupon and opt to Subscribe & Save! Kitsch Hair Perfume 1.7oz as low as $13.99 (r"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "walmart-s-viral-looking-cordless-lamp-walmart",
  "title": "Walmart’s Viral-Looking Cordless Lamp",
  "store": "Walmart",
  "category": "Home",
  "price": 5,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T01:20:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "For a limited time, hop over to Walmart.com where you can snag this Mainstays 10″ Cordless Lamp for just $5 as part of Walmart’s Black Friday Sale! Mainstays Rechargable Cordless Lamp Only $5! *This deal will be availabl"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "artika-sewing-kit-amazon",
  "title": "Artika Sewing Kit",
  "store": "Amazon",
  "category": "Other",
  "price": 5,
  "was": 9.99,
  "wasMarker": "(reg. $9.99",
  "url": null,
  "seenAt": "2026-11-27T01:10:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hop on over to Amazon where you can score this Artika Sewing Kit for just $5 (reg. $9.99)! Artika 142-Piece Sewing Kit Only $5 (reg. $9.99)! This handy sewing kit is perfect for quick fixes like reattaching a button or m"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "travel-sewing-kit-amazon",
  "title": "Travel Sewing Kit",
  "store": "Amazon",
  "category": "Other",
  "price": 5,
  "was": 10,
  "wasMarker": "(Reg. $10",
  "url": null,
  "seenAt": "2026-11-27T01:10:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hop on over to Amazon where you can score this Artika Sewing Kit for just $5 (reg. $9.99)! Artika 142-Piece Sewing Kit Only $5 (reg. $9.99)! This handy sewing kit is perfect for quick fixes like reattaching a button or m"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 },
 {
  "id": "grinch-scene-setter-blind-boxes-amazon",
  "title": "Grinch Scene Setter Blind Boxes",
  "store": "Amazon",
  "category": "Other",
  "price": 9.97,
  "was": null,
  "wasMarker": null,
  "url": null,
  "seenAt": "2026-11-27T00:50:00Z",
  "source": {
   "name": "Hip2Save",
   "quote": "Hustle over to Amazon or Walmart to score these new Just Play The Grinch Scene Setters Blind Boxes for just $9.97! Just Play The Grinch Scene Setters Blind Boxes Only $9.97 on Amazon or Walmart.com! Every box reveals one"
  },
  "lowClaim": null,
  "code": null,
  "endsAt": null
 }
];
