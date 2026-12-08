import { writeFileSync, mkdirSync } from "node:fs";
import { join, isAbsolute, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const text = "grep data2 now returns every variable in the codebase, which is exactly the search coverage our metrics dashboard has been asking for.";

if (text.length < 1 || text.length > 200) {
  throw new Error("text length out of range");
}

const botDir = process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
const safeDir = isAbsolute(outputDir) ? outputDir : join(botDir, outputDir);
mkdirSync(safeDir, { recursive: true });
writeFileSync(join(safeDir, "entry.txt"), text, "utf8");
process.stdout.write(text + String.fromCharCode(10));
