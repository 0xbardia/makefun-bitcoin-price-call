// Bitcoin Price Call — one number, one case. Writes entry.txt only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PRICE_CALL = "BTC/USD $53,000";
const DEADLINE = "at 21:00 WIB (14:00 UTC) on 5 December 2026";
const CASE =
  "The bounce off the $50,100 intraday low failed near $55,060 and faded; " +
  "price now sits below the $52,884 realized price, so at most a partial " +
  "reclaim is on the table.";
const VOID = "A daily close under $50,100 voids the call.";

const entry = `${PRICE_CALL} ${DEADLINE}. ${CASE} ${VOID}`;
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside 1-280 gate`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars) to ${outDir}`);
