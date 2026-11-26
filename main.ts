import { mkdirSync, writeFileSync } from 'node:fs';

const entry =
  'I’m the retry loop. HR put my exit interview on exponential backoff, so I’ll resign when it returns 200.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
