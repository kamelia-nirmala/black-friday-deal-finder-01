// The deal list the app reads, assembled from the four hand-written parts beside this file. Splitting it keeps each
// part small enough to read in one sitting, and the order is the display order: deepest cut first, ties broken by
// the lower price. There is no build step, so the file the browser loads is the file a reader can open and check
// line by line — nothing in it was serialised by a script.
//
// Every deal in the four parts comes from one cached feed item, and its source.quote is the run of that item's own
// text which names the product and prints both the sale price and the comparison price. A deal whose item printed
// no direct product link carries url: null and is shown as "no direct link", never pointed at a redirector.

import { deals01 } from './deals_01.js';
import { deals02 } from './deals_02.js';
import { deals03 } from './deals_03.js';
import { deals04 } from './deals_04.js';

export const deals = [...deals01, ...deals02, ...deals03, ...deals04];
