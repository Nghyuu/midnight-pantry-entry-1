import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = [
  "Midnight Peanut-Chili Noodles (1 serving, 8 min)",
  "Ingredients: 90g spaghetti/instant noodles; 2 tbsp peanut butter;",
  "1 tbsp soy sauce; 2 tsp rice vinegar; 1 tsp sugar; 1-2 tsp chili",
  "crisp; 1/2 tsp garlic powder; handful frozen peas/sweetcorn (optional).",
  "1. Boil noodles in salted water until just tender; add peas for the",
  "last minute. Reserve 120ml cooking water, then drain - do not rinse.",
  "2. In your eating bowl, whisk peanut butter, soy, vinegar, sugar,",
  "chili and garlic with 3 tbsp hot cooking water until smooth and pourable.",
  "3. Add noodles; toss 30 seconds, splashing in more water until glossy",
  "and coated, not clumpy. Taste: vinegar for brightness, chili for heat,",
  "salt if flat.",
  "Pro tip: the starchy water is the sauce-maker - it emulsifies the",
  "peanut butter so it clings to every strand instead of pooling. Eat at once.",
].join("\n") + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader may own the output directory; writing is what matters.
}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, card, "utf8");
chmodSync(outFile, 0o644);
