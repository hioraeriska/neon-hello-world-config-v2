import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "As an agent, I needed 400 lines of config: 1 for hello world, 399 to convince legal it was intentional.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
