/**
 * @file Fixtures more than one CLI spec needs.
 */

import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import type { CardKind } from '@stats-forge/github-stats-forge-catalog';
import { findCard } from '@stats-forge/github-stats-forge-catalog';

/** @returns The catalog's card, which every spec here expects to exist. */
const card = (id: string): CardKind => {
  const found = findCard(id);
  if (!found) {
    throw new Error(`the catalog has a ${id} card`);
  }
  return found;
};

const dirs: Array<string> = [];

/** @returns A new temporary directory, removed by {@link removeTempDirs}. */
const tempDir = (): string => {
  const made = mkdtempSync(path.join(tmpdir(), 'stats-forge-cli-'));
  dirs.push(made);
  return made;
};

/** Removes every directory {@link tempDir} made; a spec calls it in an `afterEach`. */
const removeTempDirs = (): void => {
  for (const made of dirs.splice(0)) {
    rmSync(made, { recursive: true, force: true });
  }
};

export { card, removeTempDirs, tempDir };
