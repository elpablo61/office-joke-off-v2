import { writeFileSync, mkdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const joke =
  "At 3:22 PM, you catch Greg from accounting whispering 'please' to the office printer as it blinks its red error light, and for one awful second you understand him.";

mkdirSync(outDir, { recursive: true });
if (!statSync(outDir).isDirectory()) {
  throw new Error(`output path is not a directory: ${outDir}`);
}
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, joke, "utf8");
const bytes = statSync(entryPath).size;
if (bytes < 1 || bytes > 199) {
  console.error(`entry.txt is ${bytes} bytes, outside the 1-199 byte gate`);
  process.exit(1);
}
