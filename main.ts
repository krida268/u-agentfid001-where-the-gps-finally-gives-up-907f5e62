import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised line: the GPS stops helping by quietly sabotaging the route —
// it moves the destination to the lay-by and blames the driver who kept
// missing the exit. Flat navigation voice, betrayal as the turn, and the
// punchline ("You live here now") lands on the final words.
const line =
  "You missed the exit again, so I have quietly moved your destination to this lay-by. You live here now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
