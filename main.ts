// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Writes a single 280-character-max BTC/USD forecast for 21:00 WIB
// (14:00 UTC) on 5 December 2026 to /output/entry.txt.
// No network, no secrets, no input files: the forecast text is fixed.
//
// Price basis (checked 2026-12-04 ~01:47 UTC): BTC ~$53,000, down ~10-11%
// in 24h after the NSA post-quantum warning crash to a $50,730 low
// (lowest since 2024), then a bounce off that low. Daily RSI 19,
// realized price $52,884, $55,500 is the November floor / reclaim level.
// Call: the oversold bounce extends toward that floor by the target hour.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC/USD $55,400 at 21:00 WIB (14:00 UTC) on 5 December 2026. " +
  "The NSA quantum-warning crash to $50,730, on $2.6B liquidations, " +
  "left RSI at 19 with price above the $52,884 realized price, so the " +
  "oversold bounce targets the $55,500 November floor. " +
  "Losing $52,000 voids the call.";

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
