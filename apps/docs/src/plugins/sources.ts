/** @file What the `<!-- generated … -->` markers are written from, so an edit there shows. */

import { globSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Core's as well as the catalog's: an option's accepted values are core's. */
export const SOURCE_DIRS = ['core', 'catalog'].map((name) =>
  fileURLToPath(new URL(`../../../../packages/${name}/src/`, import.meta.url)),
);

/** @returns The most recent modification time of the files `pattern` matches, in milliseconds. */
const changedAt = (dirs: ReadonlyArray<string>, pattern: string): number =>
  Math.max(
    ...dirs.flatMap((cwd) =>
      globSync(pattern, { cwd }).map((file) => statSync(path.join(cwd, file)).mtimeMs),
    ),
  );

export const sourcesChangedAt = (): number => changedAt(SOURCE_DIRS, '**/*.ts');

/** Read once, with the code it dates: a running server keeps the generators it started with. */
export const GENERATORS_CHANGED_AT = changedAt(
  [fileURLToPath(new URL('../', import.meta.url))],
  '{constants.ts,plugins/**/*.ts}',
);

/** @returns What `read` returns, or a function throwing what it threw. */
const outcome = <T>(read: () => T): (() => T) => {
  try {
    const value = read();
    return () => value;
  } catch (error) {
    return () => {
      throw error;
    };
  }
};

/** @returns `read`, run again only once a source has changed, whether it returned or threw. */
export const cachedBySources = <T>(read: () => T): (() => T) => {
  let cache: { at: number; get: () => T } | undefined;
  return () => {
    const at = sourcesChangedAt();
    if (cache?.at !== at) {
      cache = { at, get: outcome(read) };
    }
    return cache.get();
  };
};
