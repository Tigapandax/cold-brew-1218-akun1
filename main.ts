// thinking: Cap is 180 chars but five elements are mandatory: exact grams,
// thinking: grind cue, steep time, dilution ratio, anti-bitterness secret.
// thinking: A 1:10 ratio (100g : 1,000g) is a true concentrate that dilutes
// thinking: cleanly 1:1; coarse grind + 16h room-temp steep is the
// thinking: repeatable home standard. "Don't squeeze the grounds" is the
// thinking: real pro secret — squeezing extracts bitter fines and oils.
// thinking: Plain verbs, no jargon, so a family audience can follow it.
// thinking_revised: An earlier draft said "room temperature" and "filter
// thinking_revised: slowly", which cost chars without adding precision.
// thinking_revised: Swapped in "Stir, cover" (repeatability) and "Chill"
// thinking_revised: (serving step) so the sequence is complete end-to-end
// thinking_revised: while staying under the 180-char cap.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "100g coarse-ground coffee + 1,000g cold water. Stir, cover, steep 16 hours, strain—don't squeeze grounds or it turns bitter. Chill; dilute 1:1 with water or milk over ice.";

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} outside 1..180`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
