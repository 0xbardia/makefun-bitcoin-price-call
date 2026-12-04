// Bitcoin Price Call — one number, one case.
// Writes the entry text (and nothing else) to entry.txt.
// Basis, checked live 4 Dec 2026 ~15:00 UTC: BTC ~$51,675 on Binance,
// day range $50,100-$55,060; the bounce off the low failed near $55,060
// and faded, and the price sits below the $52,884 realized price.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PRICE_CALL = "$53,000";
const DEADLINE = "21:00 WIB (14:00 UTC) on 5 December 2026";

const CASE =
  "The bounce off the $50,100 intraday low failed near $55,060 and faded; " +
  "price now sits below the $52,884 realized price, so at most a partial " +
  "reclaim is on the table.";

const VOID = "Losing $50,100 voids the call.";

const ENTRY = `BTC/USD ${PRICE_CALL} at ${DEADLINE}. ${CASE} ${VOID}`;

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-280 gate`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
