import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// One deadpan line from a houseplant that has given up: 91 characters.
const line = "You cut off my brown leaves before guests came. I stopped growing new ones for you to hide.";

const outDir = process.argv[2] || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
