import type { ApiResult, Logger } from '@stats-forge/card-kit';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { contributedTo } from '../src/api/contributed-to.ts';
import { gist } from '../src/api/gist.ts';
import { orgActivity } from '../src/api/org-activity.ts';
import { pin } from '../src/api/pin.ts';
import { stats } from '../src/api/stats.ts';
import { topLangs } from '../src/api/top-langs.ts';
import { wakatime } from '../src/api/wakatime.ts';
import { CardConfig } from '../src/common/config.ts';

// Values containing characters outside the safe set /^[-\w/.,]+$/. These must be
// rejected before any network request is made.
const unsafeValues = ['user name', 'user@evil.com', 'a<b', 'a?b', 'a:b', 'a&b'];

// Never reached: every case is rejected before a token would be used.
const config = new CardConfig({ pats: [{ name: 'PAT_1', value: 'token' }] });

/*
 * Each row sends the value as one param and nothing else,
 * so the rejection cannot be blamed on another param.
 */
const endpoints: Array<[string, string, (value: string) => Promise<ApiResult>]> = [
  ['gist', 'id', async (id): Promise<ApiResult> => gist({ id }, config)],
];

/** Every endpoint whose `username` is a GitHub login. */
const githubUsernameEndpoints: Array<[string, (username: string) => Promise<ApiResult>]> = [
  ['top-langs', async (username): Promise<ApiResult> => topLangs({ username }, config)],
  ['contributed-to', async (username): Promise<ApiResult> => contributedTo({ username }, config)],
  ['stats', async (username): Promise<ApiResult> => stats({ username }, config)],
  ['pin', async (username): Promise<ApiResult> => pin({ username }, config)],
];

/** Both ends of the range, on each card that counts within one. */
const rangeParams: Array<[string, string, (value: string) => Promise<ApiResult>]> = [
  [
    'top-langs',
    'pushed_from',
    async (pushed_from): Promise<ApiResult> => topLangs({ username: 'user', pushed_from }, config),
  ],
  [
    'top-langs',
    'pushed_to',
    async (pushed_to): Promise<ApiResult> => topLangs({ username: 'user', pushed_to }, config),
  ],
  [
    'contributed-to',
    'from',
    async (from): Promise<ApiResult> => contributedTo({ username: 'user', from }, config),
  ],
  [
    'contributed-to',
    'to',
    async (to): Promise<ApiResult> => contributedTo({ username: 'user', to }, config),
  ],
  ['stats', 'from', async (from): Promise<ApiResult> => stats({ username: 'user', from }, config)],
  ['stats', 'to', async (to): Promise<ApiResult> => stats({ username: 'user', to }, config)],
  [
    'org-activity',
    'from',
    async (from): Promise<ApiResult> => orgActivity({ org: 'org', from }, config),
  ],
  ['org-activity', 'to', async (to): Promise<ApiResult> => orgActivity({ org: 'org', to }, config)],
];

// Within the safe set, but not logins GitHub can issue.
const malformedUsernames = ['a_b', 'a.b', 'a'.repeat(40)];

describe('API input validation', () => {
  describe.each(endpoints)('%s: %s', (_endpoint, param, send) => {
    it.each(unsafeValues)(`rejects unsafe ${param} %j`, async (value) => {
      const result = await send(value);
      expect(result.status).toBe('error');
      expect(result.content).toContain('unsafe characters');
    });
  });

  // A name alone: an owner in it would be one no allowlist checked.
  it.each([...unsafeValues, 'owner/name', 'a/b/c', 'a,b', '..', '.'])(
    'pin: rejects repo %j',
    async (value) => {
      const result = await pin({ username: 'user', repo: value }, config);
      expect(result).toMatchObject({
        status: 'error',
        error: { code: 'invalid_param', param: 'repo' },
      });
    },
  );

  // Not a GitHub login, but still one segment of the URL path it is fetched from.
  it.each([...unsafeValues, 'a/b', '..', '.'])('wakatime: rejects username %j', async (value) => {
    const result = await wakatime({ username: value }, config);
    expect(result).toMatchObject({
      status: 'error',
      error: { code: 'invalid_param', param: 'username' },
    });
  });

  it.each([
    'evil.com/path',
    'evil.com?x=',
    'evil.com#',
    'user@evil.com',
    'evil.com:80@internal',
    'evil.com/',
    'wakapi.dev:0',
    'wakapi.dev:65536',
    'wakapi.dev:99999',
    '-evil.com',
    'evil..com',
    String.raw`evil.com\x`,
  ])('wakatime: rejects wakatime_host %j', async (wakatime_host) => {
    const result = await wakatime({ username: 'user', wakatime_host }, config);
    expect(result).toMatchObject({
      status: 'error',
      retryable: false,
      error: { code: 'invalid_param', param: 'wakatime_host' },
    });
    expect(result.content).toContain(
      'Invalid hostname input for parameter &#34;wakatime_host&#34;',
    );
  });

  it.each(['localhost:3000', '127.0.0.1', '169.254.169.254', '10.0.0.1:8080'])(
    'wakatime: refuses wakatime_host %j, which the deployment does not list, before fetching',
    async (wakatime_host) => {
      const transport = vi.fn<typeof fetch>();
      const result = await wakatime(
        { username: 'user', wakatime_host },
        config.with({ fetch: transport }),
      );

      expect(result).toMatchObject({
        status: 'error',
        retryable: false,
        error: { code: 'invalid_param', reason: 'wakatime_invalid_host', param: 'wakatime_host' },
      });
      expect(transport).not.toHaveBeenCalled();
    },
  );

  describe.each(githubUsernameEndpoints)('%s: username', (_endpoint, send) => {
    it.each([...unsafeValues, ...malformedUsernames])('rejects username %j', async (value) => {
      const result = await send(value);
      expect(result).toMatchObject({
        status: 'error',
        retryable: false,
        error: { code: 'invalid_param', param: 'username' },
      });
      // the error card html-escapes the quotes around the parameter name
      expect(result.content).toContain('Invalid username input for parameter &#34;username&#34;');
    });
  });

  const rangeEndpoints: Array<[string, (query: Record<string, string>) => Promise<ApiResult>]> = [
    ['stats', async (query): Promise<ApiResult> => stats(query, config)],
    ['contributed-to', async (query): Promise<ApiResult> => contributedTo(query, config)],
  ];

  it.each(rangeEndpoints)('%s: rejects a from after its to', async (_endpoint, send) => {
    const result = await send({ username: 'user', from: '2024', to: '2022' });

    expect(result).toMatchObject({
      status: 'error',
      retryable: false,
      error: { code: 'invalid_param', param: 'from' },
    });
    expect(result.content).toContain('Range &#34;from&#34; is after &#34;to&#34;');
  });

  it('top-langs: rejects a pushed_from after its pushed_to', async () => {
    const result = await topLangs(
      { username: 'user', pushed_from: '2024', pushed_to: '2022' },
      config,
    );

    expect(result).toMatchObject({
      status: 'error',
      retryable: false,
      error: { code: 'invalid_param', param: 'pushed_from' },
    });
    expect(result.content).toContain('Range &#34;pushed_from&#34; is after &#34;pushed_to&#34;');
  });

  it.each([
    'vitest',
    'a/b/c',
    'a b/c',
    'evil/<x>',
    Array.from({ length: 11 }, (_, index) => `o${index}/*`).join(','),
  ])('stats: rejects scope %j', async (scope) => {
    const result = await stats({ username: 'user', show: 'prs_opened', scope }, config);

    expect(result).toMatchObject({ error: { code: 'invalid_param', param: 'scope' } });
  });

  it.each(['show', 'hide'])('stats: names a bad %s sent beside a scope', async (param) => {
    const result = await stats(
      { username: 'user', scope: 'vitest-dev/*', show: 'prs_opened', [param]: 'nope' },
      config,
    );

    expect(result).toMatchObject({ retryable: false, error: { code: 'invalid_param', param } });
  });

  it('stats: rejects a scope when no search stat is drawn', async () => {
    const result = await stats({ username: 'user', scope: 'vitest-dev/*' }, config);

    expect(result).toMatchObject({ error: { code: 'invalid_param', param: 'scope' } });
    expect(result.content).toContain('applies only to stats counted by search');
  });

  it.each([
    { show: 'prs_opened', hide: 'prs_opened' },
    { include_all_commits: 'true', hide: 'commits' },
  ])('stats: rejects a scope when the search stat is hidden (%j)', async (query) => {
    const result = await stats({ username: 'user', scope: 'vitest-dev/*', ...query }, config);

    expect(result).toMatchObject({ error: { code: 'invalid_param', param: 'scope' } });
  });

  it('org-activity: rejects days together with a range', async () => {
    const result = await orgActivity({ org: 'vitest-dev', days: '30', from: '2024' }, config);

    expect(result).toMatchObject({ error: { code: 'invalid_param', param: 'days' } });
    expect(result.content).toContain('cannot be combined with');
  });

  describe.each(rangeParams)('%s: %s', (_endpoint, param, send) => {
    it.each(['abc', '1', '12', '20244', '2024.5', '-2024', '2024-13', '2023-02-29'])(
      'rejects %j',
      async (value) => {
        const result = await send(value);

        expect(result).toMatchObject({
          status: 'error',
          retryable: false,
          error: { code: 'invalid_param', param },
        });
        // the error card html-escapes the quotes around the parameter name
        expect(result.content).toContain(`Invalid date input for parameter &#34;${param}&#34;`);
      },
    );

    // GitHub launched in 2008, and no contribution has been made in a later year than this one
    it.each(['2007-12-31', '3000'])('rejects out of range %j', async (value) => {
      const result = await send(value);

      expect(result).toMatchObject({ status: 'error', error: { code: 'invalid_param', param } });
      expect(result.content).toContain(`Out of range date for parameter &#34;${param}&#34;`);
    });
  });
});

describe('org-activity: a from with no to, the window then ending today', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  // answers at once, so the accepted case fails upstream rather than waiting out the retryer
  const refused = new CardConfig({
    pats: [{ name: 'PAT_1', value: 'token' }],
    fetch: async (): Promise<Response> =>
      Promise.resolve(Response.json({ errors: [{ type: 'INTERNAL', message: 'refused' }] })),
    logger: { log: vi.fn<Logger['log']>(), error: vi.fn<Logger['error']>() },
  });

  it('rejects one after today, which would end before it starts', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-06-15T12:00:00Z') });

    const result = await orgActivity({ org: 'vitest-dev', from: '2026-06-16' }, refused);

    expect(result).toMatchObject({ error: { code: 'invalid_param', param: 'from' } });
  });

  it.each([{ from: '2026-06-15' }, { from: '2026-06-16', to: '2026-06-20' }])(
    'accepts %j',
    async (query) => {
      vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-06-15T12:00:00Z') });

      const result = await orgActivity({ org: 'vitest-dev', ...query }, refused);

      expect(result).toMatchObject({ error: { code: 'upstream' } });
    },
  );
});
