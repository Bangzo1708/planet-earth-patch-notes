import { mkdirSync, writeFileSync } from "node:fs";

// Planet Earth v2.0 Patch Notes — one line, changelog voice.
// Chosen line: deprecating the day itself, because users keep
// filing the same complaint about it. The gate allows 1-180 chars
// on a single line, so fail loudly if the line ever drifts past it.
const ENTRY =
  "Deprecated: the 24-hour day. Users reported it was not long enough.";

if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.includes("\n")) {
  throw new Error(`entry.txt must be 1-180 chars on one line, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
