import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { afterEach, describe, expect, it, vi } from 'vitest';

import { loadEnvFile, resolveTokens, tokensFromEnv } from '../src/tokens.ts';

import { removeTempDirs, tempDir } from './_fixtures.ts';

afterEach(() => {
  vi.unstubAllEnvs();
  removeTempDirs();
});

describe(tokensFromEnv, () => {
  it('reads the PAT_n names core writes', () => {
    expect(tokensFromEnv({ PAT_1: 'one', PAT_2: 'two', HOME: '/somewhere' })).toStrictEqual([
      { name: 'PAT_1', value: 'one' },
      { name: 'PAT_2', value: 'two' },
    ]);
  });

  it('skips a name that holds nothing', () => {
    expect(tokensFromEnv({ PAT_1: '', PAT_2: 'two' })).toStrictEqual([
      { name: 'PAT_2', value: 'two' },
    ]);
  });

  it('ignores a name that only looks like one', () => {
    expect(tokensFromEnv({ PAT: 'x', PAT_ONE: 'y', MY_PAT_1: 'z' })).toStrictEqual([]);
  });
});

describe(resolveTokens, () => {
  it('prefers the flag over the environment', () => {
    expect(resolveTokens(['from-flag'], { PAT_1: 'from-env' })).toStrictEqual([
      { name: '--pat #1', value: 'from-flag' },
    ]);
  });

  it('falls back to the environment', () => {
    expect(resolveTokens([], { PAT_1: 'from-env' })).toStrictEqual([
      { name: 'PAT_1', value: 'from-env' },
    ]);
  });

  it('falls back to GH_TOKEN, then GITHUB_TOKEN, when no PAT_n is set', () => {
    const shared = { GH_TOKEN: 'from-gh', GITHUB_TOKEN: 'from-actions' };

    expect(resolveTokens([], { PAT_1: 'from-env', ...shared })).toStrictEqual([
      { name: 'PAT_1', value: 'from-env' },
    ]);
    expect(resolveTokens([], shared)).toStrictEqual([{ name: 'GH_TOKEN', value: 'from-gh' }]);
    expect(resolveTokens([], { GH_TOKEN: '', GITHUB_TOKEN: 'from-actions' })).toStrictEqual([
      { name: 'GITHUB_TOKEN', value: 'from-actions' },
    ]);
  });

  it('answers with nothing when none has one', () => {
    expect(resolveTokens([], {})).toStrictEqual([]);
  });
});

describe(loadEnvFile, () => {
  it('loads the PAT the file carries', () => {
    // unset first, since a file never overrides a variable already set; restored by `afterEach`
    vi.stubEnv('PAT_1', undefined);
    const dir = tempDir();
    const file = path.join(dir, '.env');
    writeFileSync(file, 'PAT_1=from-file\n');

    expect(loadEnvFile(file, true)).toBe(true);
    expect(process.env['PAT_1']).toBe('from-file');
  });

  it.each([
    [false, undefined],
    [true, '0'],
  ])('turns certificate checks off only from a named file (named: %s)', (named, expected) => {
    vi.stubEnv('NODE_TLS_REJECT_UNAUTHORIZED', undefined);
    vi.stubEnv('PAT_1', undefined);
    vi.stubEnv('PAT_2', 'from-shell');
    const file = path.join(tempDir(), '.env');
    writeFileSync(file, 'NODE_TLS_REJECT_UNAUTHORIZED=0\nPAT_1=from-file\nPAT_2=from-file\n');

    loadEnvFile(file, named);

    expect(process.env['NODE_TLS_REJECT_UNAUTHORIZED']).toBe(expected);
    expect(process.env['PAT_1']).toBe('from-file');
    expect(process.env['PAT_2']).toBe('from-shell');
  });

  it('passes over a default file that is not there', () => {
    expect(loadEnvFile(path.join(tmpdir(), 'no-such-dir', '.env'), false)).toBe(false);
  });

  it('says so when a named file is not there', () => {
    expect(() => loadEnvFile(path.join(tmpdir(), 'no-such-dir', '.env'), true)).toThrow(
      /No env file at/,
    );
  });
});
