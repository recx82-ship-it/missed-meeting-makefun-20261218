// The Funniest Excuse for Missing a Meeting — one sentence, 20 words, 114 chars (gate is 150).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I set three alarms for it, then confidently snoozed all three like they were a subscription I never wanted.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
