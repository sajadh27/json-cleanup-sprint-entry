'use strict';

const { mkdirSync, writeFileSync } = require('node:fs');

const source = `const { readFileSync } = require('node:fs');

const records = JSON.parse(readFileSync(0, 'utf8'));
const firstById = new Map();

// The first record for an id wins; later duplicates may hold different data.
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Subtracting ids gives numeric order, including negative and large safe ids.
const result = Array.from(firstById.values()).sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(result));
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, source, 'utf8');
