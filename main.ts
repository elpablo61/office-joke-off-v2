import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const joke =
  "At 3:22 PM, you catch Greg from accounting whispering 'please' to the office printer as it blinks its red error light, and for one awful second you understand him.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
