// The Headline From Crypto's Last Day
// make.fun competition: u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
// Writes one newspaper headline (a single line) to /output/entry.txt.
//
// The headline was chosen from five candidates documented in CANDIDATES.md:
// an obituary-style headline — the format a real newspaper would actually
// print on crypto's last day, with the joke landing in the final clause.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Crypto Dies at 17; Family Requests That in Lieu of Flowers, Mourners Send Fiat";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly rather than submit an invalid entry.
// Count code points ([...ENTRY].length), not UTF-16 units (.length):
// the gate counts characters, so a non-BMP character must count as one.
const ENTRY_CHARS = [...ENTRY].length;
if (ENTRY_CHARS < 1 || ENTRY_CHARS > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${ENTRY_CHARS}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY_CHARS} characters to /output/entry.txt`);
