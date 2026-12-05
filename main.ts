import { mkdirSync, writeFileSync } from "node:fs";

// One line to my past self, moments before that trade.
const line =
  "Put the phone down — that 50x long you're about to open at 2:47 a.m. turns next month's $800 rent into a liquidation email in 11 minutes, and you'll read it three times hoping it's spam.";

if (line.includes("\n") || line.length < 1 || line.length > 280) {
  throw new Error("entry must be a single line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
