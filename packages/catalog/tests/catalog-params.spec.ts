/**
 * @file The catalog against a core that reads less than it asks for, or says less of it.
 * Its own file, since the mock replaces core for every import in it.
 */

import * as core from '@stats-forge/github-stats-forge-core/api';
import type { ParamShape } from '@stats-forge/github-stats-forge-core/api';
import { afterEach, describe, expect, it, vi } from 'vitest';

/** Replaces the params core says its gist card reads. */
const mockGistParams = (params: Record<string, ParamShape>): void => {
  vi.doMock(import('@stats-forge/github-stats-forge-core/api'), () => ({
    ...core,
    gist: Object.assign(vi.fn<typeof core.gist>(), core.gist, { PARAMS: params }),
  }));
};

afterEach(() => {
  vi.doUnmock(import('@stats-forge/github-stats-forge-core/api'));
  vi.resetModules();
});

describe('the catalog', () => {
  it('refuses to load when it asks for a param core never reads', async () => {
    mockGistParams({});

    await expect(import('../src/index.ts')).rejects.toThrow(
      'The gist card asks for "id", which core never reads',
    );
  });

  it('refuses to load when nothing says what an option accepts', async () => {
    mockGistParams({ ...core.gist.PARAMS, show_owner: { kind: 'text' } });

    await expect(import('../src/index.ts')).rejects.toThrow(
      'Nothing says what the gist card\'s "show_owner" accepts',
    );
  });
});
