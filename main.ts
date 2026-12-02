import { mkdirSync, writeFileSync } from 'node:fs';

const entry = "The best thing about your sourdough is the butter, and we could've put that on bread that doesn't fight back.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
console.log(`${entry}\nCharacter count: ${entry.length}`);
