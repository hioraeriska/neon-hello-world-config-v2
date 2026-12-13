import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line does the greeting; the other 399 exist for the paperwork.
const greeting = "As an agent, I needed 400 lines of config: 1 for hello world,";
const paperwork = "399 to convince legal it was intentional.";
const excuse = `${greeting} ${paperwork}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
