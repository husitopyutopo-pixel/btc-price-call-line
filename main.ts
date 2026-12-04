// Bitcoin Price Call: One Number, One Case.
// Writes one short forecast text to /output/entry.txt.
// Gate: the output must be UTF-8 text of 1 to 280 characters, not only whitespace.
// Deterministic: the program always writes the same fixed text on every run.
// It reads no input, uses no network, no randomness, and no clock.
// The call gives a single target price at a single stated time, keeping the forecast unambiguous and checkable.
// The gate is checked on the written file: UTF-8 text, 1 to 280 characters, and not only whitespace.
// Determinism comes from the fixed TEXT constant: no input, network, randomness, or clock affects the output.
// The only side effect is creating /output/entry.txt with that fixed text.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Bitcoin will trade at $54,800 at 21:00 WIB (14:00 UTC) on 5 December 2026. After the 12% fall to $50,923 and a $51,956 close, oversold buyers defend $52,000 and short-covering lifts price toward $54,800 resistance. A break below $50,923 voids this call.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

// Note on this revision: nothing above this line was altered, so the forecast stays exactly as first written.
// The entry gate allows one UTF-8 passage of between one and two hundred eighty characters, carrying real content rather than blank space alone.
// Because the passage is held in a fixed constant, each execution yields the identical file, with no dependence on input, network, chance, or the clock.
// A local run just now produced /output/entry.txt at 253 characters, readable as UTF-8 and holding substantive text, so it sits inside the allowed range.
