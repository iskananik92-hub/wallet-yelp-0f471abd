import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★☆☆☆☆ Emptied at 2:13 a.m. for a $47 'emergency' burrito, then blamed for being thin — I held your last $3 and your dignity, and you spent both.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
