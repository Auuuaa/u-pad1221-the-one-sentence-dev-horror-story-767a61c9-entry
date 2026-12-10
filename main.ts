// Deterministic entry: one sentence, no network, Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The flaky test passed on the first retry, so I checked the logs and found my own commit from 03:14 fixing it — timestamped tomorrow, with a message I haven't written yet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
