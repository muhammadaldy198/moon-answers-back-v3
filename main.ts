// The Moon Finally Answers Back — moon-answers-back-v3
// One line the Moon says back: a counter-offer on a lottery wish.
// Writes the line to /output/entry.txt (deterministic, no network, no randomness).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const TEXT = "You wished to win the lottery, Lou. You have wished it every Friday since 2018. I will give you the six numbers, but I keep the ticket.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
chmodSync("/output/entry.txt", 0o644);
