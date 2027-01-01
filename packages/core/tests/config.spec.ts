/**
 * @file What `CardConfig.fromEnv` takes from an environment it does not own, a container's
 * being shared with whatever else runs beside it, and the deadline it puts on each request.
 */

import type { FetchLike, Logger } from '@stats-forge/card-kit';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { CardConfig } from '../src/common/config.ts';

import { testLogger } from './_config.ts';

/** A server that accepted the connection and then went quiet. */
const stalled: FetchLike = async (_input, init) =>
  new Promise((_resolve, reject) => {
    // the reason is a `DOMException`, which this realm does not count as an `Error`
    init?.signal?.addEventListener('abort', () => {
      reject(init.signal?.reason as Error);
    });
  });

describe('CardConfig.fromEnv', () => {
  it('reads the PAT_n names the CLI and the compose file write', () => {
    const config = CardConfig.fromEnv({ PAT_1: 'one', PAT_2: 'two', HOME: '/somewhere' });

    expect(config.pats).toStrictEqual([
      { name: 'PAT_1', value: 'one' },
      { name: 'PAT_2', value: 'two' },
    ]);
  });

  it('orders by name, whatever order the environment happens to hold them in', () => {
    const config = CardConfig.fromEnv({ PAT_3: 'three', PAT_1: 'one', PAT_2: 'two' });

    expect(config.pats.map((pat) => pat.name)).toStrictEqual(['PAT_1', 'PAT_2', 'PAT_3']);
  });

  it('skips an empty variable, docker compose writing `PAT_2=` for a blank token', () => {
    const config = CardConfig.fromEnv({ PAT_1: 'one', PAT_2: '' });

    expect(config.pats).toStrictEqual([{ name: 'PAT_1', value: 'one' }]);
  });

  it("leaves a neighbour's token alone, whatever it is suffixed with", () => {
    const config = CardConfig.fromEnv({
      PAT: 'x',
      PAT_: 'y',
      PAT_ONE: 'z',
      MY_PAT_1: 'mine',
      AZURE_PAT_1: 'azure',
      GH_PAT_1: 'gh',
    });

    expect(config.pats).toStrictEqual([]);
  });
});

describe('CardConfig.wakatimeHosts', () => {
  it.each([{}, { WAKATIME_HOSTS: '' }])('allows WakaTime alone when %j sets none', (env) => {
    expect(CardConfig.fromEnv(env).wakatimeHosts).toStrictEqual(['wakatime.com']);
    expect(new CardConfig().wakatimeHosts).toStrictEqual(['wakatime.com']);
  });

  it('reads WAKATIME_HOSTS as a list, and keeps it through `with`', () => {
    const config = CardConfig.fromEnv({ WAKATIME_HOSTS: ' wakatime.com, wakapi.lan:3000,' });

    expect(config.with({ pats: [] }).wakatimeHosts).toStrictEqual([
      'wakatime.com',
      'wakapi.lan:3000',
    ]);
  });
});

describe('CardConfig.includePrivateRepositories', () => {
  it('is off unless the host sets it, and is kept through `with`', () => {
    expect(new CardConfig().includePrivateRepositories).toBe(false);
    expect(
      new CardConfig({ includePrivateRepositories: true }).with({ pats: [] })
        .includePrivateRepositories,
    ).toBe(true);
  });

  it('cannot be turned on from the environment, a server answering anyone', () => {
    const env = { INCLUDE_PRIVATE: 'true', INCLUDE_PRIVATE_REPOSITORIES: 'true' };

    expect(CardConfig.fromEnv(env).includePrivateRepositories).toBe(false);
  });
});

describe('CardConfig.requestTimeoutMs', () => {
  it('gives up on a request that never answers', async () => {
    const config = new CardConfig({ fetch: stalled, requestTimeoutMs: 20 });

    await expect(config.fetch('https://api.github.com/graphql')).rejects.toMatchObject({
      name: 'TimeoutError',
    });
  });

  it('keeps what the request carried, adding the deadline', async () => {
    const transport = vi.fn<FetchLike>(async () => Promise.resolve(new Response('{}')));
    const config = new CardConfig({ fetch: transport, requestTimeoutMs: 1000 });

    await config.fetch('https://api.github.com/graphql', { method: 'POST', body: '{}' });

    const [input, init] = transport.mock.calls[0] ?? [];
    expect(input).toBe('https://api.github.com/graphql');
    expect(init).toMatchObject({ method: 'POST', body: '{}' });
    expect(init?.signal).toBeInstanceOf(AbortSignal);
  });

  it('hands the transport over untouched when unset', () => {
    expect(new CardConfig({ fetch: stalled }).fetch).toBe(stalled);
  });

  it('survives `with`, still around the transport it was given', async () => {
    const config = new CardConfig({ fetch: stalled, requestTimeoutMs: 20 }).with({ pats: [] });

    expect(config.requestTimeoutMs).toBe(20);
    await expect(config.fetch('https://api.github.com/graphql')).rejects.toMatchObject({
      name: 'TimeoutError',
    });
    expect(config.with({ requestTimeoutMs: undefined }).fetch).toBe(stalled);
  });
});

describe('CardConfig.hints', () => {
  it('survives `with`, unless the copy brings its own', () => {
    const config = new CardConfig({ hints: { rate_limited: 'Wait' } });

    expect(config.with({ pats: [] }).hints).toStrictEqual({ rate_limited: 'Wait' });
    expect(config.with({ hints: {} }).hints).toStrictEqual({});
  });
});

describe('CardConfig.logger', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('writes to the console when the host gives none', () => {
    const written = vi.spyOn(console, 'error').mockReturnValue();

    new CardConfig().logger.error('refused');

    expect(written).toHaveBeenCalledWith('refused');
  });

  it('survives `with`, unless the copy brings its own', () => {
    const logger: Logger = { log: vi.fn<Logger['log']>(), error: vi.fn<Logger['error']>() };
    const config = new CardConfig({ logger });

    expect(config.with({ pats: [] }).logger).toBe(logger);
    expect(config.with({ logger: testLogger }).logger).toBe(testLogger);
  });
});

describe('CardConfig.githubApiUrl', () => {
  it("is GitHub.com's unless the host names another", () => {
    expect(new CardConfig().githubApiUrl).toBe('https://api.github.com');
    expect(CardConfig.fromEnv({ GITHUB_API_URL: '' }).githubApiUrl).toBe('https://api.github.com');
  });

  it('reads the GITHUB_API_URL an Enterprise Server runner sets, without its trailing slash', () => {
    const config = CardConfig.fromEnv({ GITHUB_API_URL: 'https://ghe.example.com/api/v3/' });

    expect(config.githubApiUrl).toBe('https://ghe.example.com/api/v3');
    expect(config.with({ pats: [] }).githubApiUrl).toBe('https://ghe.example.com/api/v3');
  });
});
