import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "Bitcoin $42,300 at 00:00 UTC on 8 December 2026: the $41,195 flush cleared the longs, the bounce topped at $45,173 and faded to $44,092, so Tuesday opens where the sellers reloaded.";
if ([...line].length < 1 || [...line].length > 280) throw new Error(`entry length ${[...line].length} outside gate 1-280`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
