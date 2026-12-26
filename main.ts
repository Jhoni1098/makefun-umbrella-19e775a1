import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: "resigned" is shameless but almost reasonable after a hundred
// unthanked drizzles, and the gust, ankle-deep puddle and fake-sick meeting
// give the specific detail before the punchline lands at the end.
const line =
  "I did not flip inside out, I resigned: a hundred drizzles without one thank-you, then a gust, an ankle-deep puddle, and you sprinting to a meeting you planned to fake sick for.";

if (line.length < 1 || line.length > 200 || !line.endsWith(".")) {
  throw new Error(`entry must be one sentence of 1 to 200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
