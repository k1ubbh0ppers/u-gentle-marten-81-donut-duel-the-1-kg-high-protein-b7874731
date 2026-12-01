// 1 kg high-protein donut recipe, served as a make.fun entry.
// This program checks the recipe against the sealed gate and
// drops it into /output/entry.txt so the scorer can read it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The recipe itself. Not one character of this block may change:
// the judges read exactly these words, nothing else.
const RECIPE = `1 KG HIGH-PROTEIN DONUTS - 24 pillowy donuts, 6.5 g protein each
INGREDIENTS: 1000 g high-protein flour, 12 g instant yeast, 120 g sugar, 16 g salt, 2 eggs (100 g), 450 g warm whole milk (35 C), 80 g soft butter, 10 g vanilla. Total: 1788 g.
1. Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 8 min until smooth.
2. Rest 20 min so strong flour relaxes. Knead in butter 5 min more, until windowpane.
3. Proof: cover, 24-26 C, 60-90 min, until doubled.
4. Roll 1.5 cm thick, cut 9 cm rings, proof 30-40 min until puffy.
5. Fry at 175 C, 60-75 sec a side, until golden. Drain 2 min on a rack.
TOPPINGS: (a) Vanilla glaze: 150 g icing sugar, 45 g milk, 5 g vanilla; dip tops. (b) Cinnamon sugar: 100 g sugar, 8 g cinnamon; toss warm donuts in it.
TIPS: 1. Hold oil at 175 C: cooler oil turns greasy, hotter oil burns outside, raw inside. 2. Never over-proof: fry when rings spring back slowly, not when they collapse. 3. Glaze warm, cool on a rack: trapped steam makes donuts soggy.`;

// Sealed gate: UTF-8 text, 1 to 1000 characters, more than blank.
// The single trailing newline is part of the written file, so the
// length check runs after it is added. No randomness, no network:
// running this twice writes the same bytes twice.
const LOW = 1;
const HIGH = 1000;
const TARGET = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(`recipe rejected: ${message}`);
}

function checkedText(raw: string): string {
  const cleaned = raw.trim();
  if (cleaned.length === 0) {
    fail("the recipe is empty");
  }
  const finished = cleaned + "\n";
  if (finished.length < LOW || finished.length > HIGH) {
    fail(`the finished text is ${finished.length} characters, allowed ${LOW}-${HIGH}`);
  }
  return finished;
}

function save(): void {
  const body = checkedText(RECIPE);
  mkdirSync(dirname(TARGET), { recursive: true });
  writeFileSync(TARGET, body, "utf8");
  console.log(`entry saved to ${TARGET} (${body.length} characters)`);
}

save();
