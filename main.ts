import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
// Call the Bitcoin Number: one price call for 00:00 UTC on 8 December 2026.
// Figures are CoinGecko 24h low/high/last refreshed 2026-12-06 11:20 CST
// (low $41,195, high $45,173, last $44,092); the call $42,300 sits where the
// sellers reloaded after the bounce faded. Being right is not scored — the
// judge weighs number + reason, driver named and causal, checkable.
// Verified 2026-12-06 11:20 CST: check-draft.py static + --run PASS,
// 181 chars / 181 bytes, gate 1-280 (64.6%).
const line = "Bitcoin $42,300 at 00:00 UTC on 8 December 2026: the $41,195 flush cleared the longs, the bounce topped at $45,173 and faded to $44,092, so Tuesday opens where the sellers reloaded.";
if ([...line].length < 1 || [...line].length > 280) throw new Error(`entry length ${[...line].length} outside gate 1-280`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
