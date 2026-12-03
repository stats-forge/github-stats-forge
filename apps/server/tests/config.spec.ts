import { gist, wakatime } from '@stats-forge/github-stats-forge-core/api';
import type { ApiResult } from '@stats-forge/github-stats-forge-core/api';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { readSettings } from '../src/config.ts';
import { DEFAULT_HOST, DEFAULT_PORT } from '../src/health.ts';
import { coreLogger } from '../src/log.ts';

const success: ApiResult = { status: 'success', content: '<svg />' };

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe(readSettings, () => {
  it('defaults to the port and host the image exposes', () => {
    const settings = readSettings({});

    expect(settings.port).toBe(DEFAULT_PORT);
    expect(settings.host).toBe(DEFAULT_HOST);
  });

  it('reads CACHE_SECONDS as the one switch, unset by default', () => {
    expect(readSettings({}).options.cacheSeconds).toBeUndefined();
    expect(readSettings({ CACHE_SECONDS: '0' }).options.cacheSeconds).toBe(0);
  });

  // `docker compose` writes `""` for every `${VAR:-}` it has no value for
  it('reads a variable set to nothing as one that is not set', () => {
    const settings = readSettings({ CACHE_SECONDS: '', CORS_ORIGIN: '', HOST: '' });

    expect(settings.options.cacheSeconds).toBeUndefined();
    expect(settings.options.corsOrigin).toBeUndefined();
    expect(settings.host).toBe(DEFAULT_HOST);
  });

  it('falls back from a number that is not one, rather than reading it as 0', () => {
    const settings = readSettings({ CACHE_SECONDS: 'soon', PORT: 'any' });

    expect(settings.options.cacheSeconds).toBeUndefined();
    expect(settings.port).toBe(DEFAULT_PORT);
  });

  it('drops a token that is only a name, so the pool spends no retry on it', () => {
    const settings = readSettings({ PAT_1: 'real', PAT_2: '' });

    expect(settings.options.config.pats.map((pat) => pat.name)).toStrictEqual(['PAT_1']);
  });

  it.each([
    {
      operator: 'no token',
      env: {},
      reply: {},
      says: 'Please add an env variable called PAT_1 with your GitHub API token in your deployment environment',
    },
    {
      operator: 'only rejected tokens',
      env: { PAT_1: 'lapsed' },
      reply: { message: 'Bad credentials' },
      says: 'Replace the expired or revoked PAT_* variables in your deployment environment',
    },
    {
      operator: 'every token rate limited',
      env: { PAT_1: 'spent' },
      reply: { errors: [{ type: 'RATE_LIMITED' }] },
      says: 'You can deploy own instance or wait until public will be no longer limited',
    },
  ])('keeps its own advice for an operator with $operator', async ({ env, reply, says }) => {
    // silences the line core writes for each refused token
    vi.spyOn(process.stdout, 'write').mockReturnValue(true);
    const config = readSettings(env).options.config.with({
      fetch: async () => Promise.resolve(Response.json(reply)),
    });

    await expect(gist({ id: 'abc' }, config)).resolves.toMatchObject({
      error: { secondaryMessage: says },
    });
  });

  it.each([
    { env: {}, host: 'wakapi.example.com', fetched: false },
    { env: { WAKATIME_HOSTS: 'wakapi.example.com' }, host: 'wakapi.example.com', fetched: true },
    { env: { WAKATIME_HOSTS: 'wakapi.example.com' }, host: '169.254.169.254', fetched: false },
  ])('fetches WakaTime stats from $host under $env: $fetched', async ({ env, host, fetched }) => {
    const transport = vi.fn<typeof fetch>(async () => Promise.resolve(Response.json({})));
    const config = readSettings(env).options.config.with({ fetch: transport });

    await wakatime({ username: 'user', wakatime_host: host }, config);

    expect(transport).toHaveBeenCalledTimes(fetched ? 1 : 0);
  });

  it('gives each GitHub request 10 seconds unless REQUEST_TIMEOUT_MS says otherwise', () => {
    expect(readSettings({}).options.config.requestTimeoutMs).toBe(10_000);
    expect(readSettings({ REQUEST_TIMEOUT_MS: '2500' }).options.config.requestTimeoutMs).toBe(2500);
  });

  it("logs core's diagnostics as JSON lines", () => {
    expect(readSettings({}).options.config.logger).toBe(coreLogger);
  });

  it('watches the rate limit of each token it was given', async () => {
    const fetch = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('{}', { headers: { 'x-ratelimit-remaining': '42' } }));
    const { options } = readSettings({ PAT_1: 'token', CACHE_UPSTREAM_MB: '0' });

    await options.config.fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: 'bearer token' },
    });

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(options.rateLimits.snapshot()).toMatchObject([
      { name: 'PAT_1', budgets: { core: { remaining: 42 } } },
    ]);
  });

  it('keeps the card cache in memory alone unless CACHE_DIR names a place', () => {
    expect(readSettings({}).cacheDir).toBeUndefined();
    expect(readSettings({ CACHE_DIR: '' }).cacheDir).toBeUndefined();
    expect(readSettings({ CACHE_DIR: '/cache' }).cacheDir).toBe('/cache');
  });

  it('answers with real status codes only when asked to', () => {
    expect(readSettings({}).options.strictHttpStatus).toBe(false);
    expect(readSettings({ STRICT_HTTP_STATUS: 'true' }).options.strictHttpStatus).toBe(true);
  });

  it('keeps the last good card a day past its TTL unless STALE_SECONDS says otherwise', () => {
    vi.useFakeTimers();
    const kept = readSettings({}).options.cache;
    const none = readSettings({ STALE_SECONDS: '0' }).options.cache;
    kept.set('k', success, 60);
    none.set('k', success, 60);

    vi.advanceTimersByTime(61_000);

    expect(kept.getStale('k')).toBeDefined();
    expect(none.getStale('k')).toBeUndefined();
  });
});
