import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const programText = `import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();

// First record per id wins; later duplicates are dropped.
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric comparison: negatives and large safe integers sort correctly.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

process.stdout.write(JSON.stringify(cleaned));
`;

function writeEntry(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), programText, "utf8");
}

writeEntry();
