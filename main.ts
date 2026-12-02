import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line a GPS says out loud at the moment it finally gives up on you.
// Gate: UTF-8 text, 1-200 characters.
const line =
  "I give up. From here, the little blue dot is decorative. It will keep moving, because one of us should look confident.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
