// Entry (validated): copy the bundled wordless image to entry.png.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.png");
const maxBytes = 1048576;
const size = statSync(source).size;
if (size === 0 || size > maxBytes) throw new Error("image size out of range: " + size);
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
console.log("Wrote " + destination + " (" + size + " bytes)");
