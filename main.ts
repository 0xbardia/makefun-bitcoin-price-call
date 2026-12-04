// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Writes a single 280-character-max BTC/USD forecast for 21:00 WIB
// (14:00 UTC) on 5 December 2026 to /output/entry.txt.
// No network, no secrets, no input files: the forecast text is fixed.
//
// Price basis (re-checked 2026-12-04 ~14:56 UTC, CoinGecko): BTC ~$51,409,
// -2.6% in 24h. The bounce off the $50,730 crash low failed at ~$54,800
// and faded; price now sits BELOW the $52,884 realized price and below
// the v1 $52,000 void level, so the $55,400 call is void on its own terms.
// Call: at most a partial reclaim toward $53,000 by the target hour;
// losing the $50,730 crash low voids the call.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC/USD $53,000 at 21:00 WIB (14:00 UTC) on 5 December 2026. " +
  "The bounce off the $50,730 crash low failed at ~$54,800 and faded; " +
  "price now sits below the $52,884 realized price, so at most a partial " +
  "reclaim is on the table. Losing $50,730 voids the call.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only whitespace. Fail loudly here rather than shipping a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-280 gate`);
}

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ||
    process.env.OUTPUT_DIR ||
    "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
