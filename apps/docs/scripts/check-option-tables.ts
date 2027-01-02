#!/usr/bin/env node
/**
 * @file Fails when a page has lost the marker its option table is generated from.
 *
 * @returns Nothing; the process exits non-zero naming each missing marker.
 */

import { readFileSync } from 'node:fs';

import { CARDS } from '../src/anvil/cards.ts';

const PAGES = new URL('../src/content/docs/docs/', import.meta.url);

/** Each page's path, and what follows `generated` in each of its markers. */
const MARKERS: ReadonlyArray<readonly [path: string, markers: ReadonlyArray<string>]> = [
  ['customization/common-options.md', ['common: options']],
  ...CARDS.map(
    ({ id, docs }) => [`cards/${docs}.md`, [`required: ${id}`, `options: ${id}`]] as const,
  ),
];

const failures = MARKERS.flatMap(([path, markers]) => {
  const page = readFileSync(new URL(path, PAGES), 'utf8');
  return markers
    .map((marker) => `<!-- generated ${marker} -->`)
    .filter((marker) => !page.includes(marker))
    .map((marker) => `${path}: \`${marker}\` is missing`);
});

if (failures.length > 0) {
  process.stderr.write(`${failures.join('\n')}\n`);
  process.exitCode = 1;
} else {
  process.stderr.write(`  ✓ ${String(MARKERS.length)} pages have their option tables\n`);
}
