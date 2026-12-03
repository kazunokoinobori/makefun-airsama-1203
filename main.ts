// Apakah semua air sama? — one line, in Indonesian: no. Mineral water
// is sold; tap water is only billed. The program writes the answer to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR) and nothing else; the text
// is a fixed string, so every run produces the same bytes.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const answer =
  "Tidak sama: air mineral dijual, air keran cuma ditagih.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const dest = join(out, "entry.txt");
writeFileSync(dest, answer + "\n", "utf8");
chmodSync(dest, 0o644);
