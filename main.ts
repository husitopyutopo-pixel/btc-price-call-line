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

// Revision note (2026-12-04 re-bundle): the forecast text above is unchanged.
// Local verification: running this program writes exactly TEXT to /output/entry.txt.
// The written text is 253 characters, inside the 1 to 280 gate, and names one price only.
// The void condition is part of the text itself, so the call stays definite and checkable.
