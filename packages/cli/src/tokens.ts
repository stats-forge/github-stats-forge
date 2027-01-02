/**
 * @file Where the GitHub token comes from.
 *
 * In the order a run should prefer them: the flag, the `PAT_n` variables from the environment or
 * an env file, then the `GH_TOKEN` or `GITHUB_TOKEN` that `gh` and GitHub Actions set.
 * Whatever is left over is asked for interactively, so a first run needs no setup.
 */

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parseEnv } from 'node:util';

import type { PersonalAccessToken } from '@stats-forge/github-stats-forge-core/api';

/** The file loaded when `--env-file` is not given. */
export const DEFAULT_ENV_FILE = '.env';

/**
 * What is taken from a file nobody named. Its folder may be someone else's, and Node obeys variables
 * of its own while running, such as the one that turns certificate checks off.
 */
const FOUND_FILE_NAMES = /^(?:PAT_\d+|GH_TOKEN|GITHUB_TOKEN|GITHUB_API_URL|WAKATIME_HOSTS)$/;

/**
 * Loads an env file into `process.env`, where a variable already set wins: all of it, as
 * `node --env-file` would, when it was named, and only what the CLI reads when it was not.
 *
 * @throws {Error} When `named` and the file is not there.
 *
 * @returns Whether there was a file.
 */
export const loadEnvFile = (filePath: string, named: boolean): boolean => {
  const absolute = path.resolve(process.cwd(), filePath);
  if (!existsSync(absolute)) {
    if (named) {
      throw new Error(`No env file at ${absolute}`);
    }
    return false;
  }
  if (named) {
    process.loadEnvFile(absolute);
    return true;
  }
  for (const [name, value] of Object.entries(parseEnv(readFileSync(absolute, 'utf8')))) {
    if (FOUND_FILE_NAMES.test(name)) {
      process.env[name] ??= value;
    }
  }
  return true;
};

/**
 * The tokens an env holds, under the `PAT_1`, `PAT_2`, … names core reads,
 * in name order and skipping any that are empty.
 *
 * @returns The tokens, in name order, skipping any that are empty.
 */
export const tokensFromEnv = (
  env: Record<string, string | undefined>,
): Array<PersonalAccessToken> =>
  Object.keys(env)
    .filter((name) => /^PAT_\d+$/.test(name))
    .toSorted()
    .flatMap((name) => {
      const value = env[name];
      return value ? [{ name, value }] : [];
    });

/** Where `gh` and GitHub Actions already keep a token. */
const SHARED_TOKEN_NAMES = ['GH_TOKEN', 'GITHUB_TOKEN'] as const;

/**
 * The tokens a run will use.
 *
 * @returns The tokens, empty when the run has none yet.
 */
export const resolveTokens = (
  flags: ReadonlyArray<string>,
  env: Record<string, string | undefined>,
): Array<PersonalAccessToken> => {
  const fromFlags = flags
    .map((value) => value.trim())
    .filter(Boolean)
    .map((value, index) => ({ name: `--pat #${index + 1}`, value }));

  if (fromFlags.length > 0) {
    return fromFlags;
  }
  const fromPATs = tokensFromEnv(env);
  if (fromPATs.length > 0) {
    return fromPATs;
  }
  // gh's own precedence: one token, GH_TOKEN before the GITHUB_TOKEN Actions sets
  const name = SHARED_TOKEN_NAMES.find((candidate) => env[candidate]);
  if (name === undefined) {
    return [];
  }
  return [{ name, value: env[name] ?? '' }];
};
