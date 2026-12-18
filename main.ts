// The Little Baker — a flour-dusted kitchen robot hoists its lopsided sourdough.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
const bakerNote = "loaf overhead, one foot slipping in flour, oven still glowing";
console.log(`entry.png written: 1024x1024 robot bread portrait (${bakerNote})`);
