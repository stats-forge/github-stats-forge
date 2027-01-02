/**
 * @file A GitHub that answers from a literal, so an endpoint is tested with no network and no
 * token. It is the same seam a host uses: `CardConfig` already takes the transport.
 */

import { CardConfig } from '@stats-forge/github-stats-forge-core/api';
import type { FetchLike } from '@stats-forge/github-stats-forge-core/api';
import { vi } from 'vitest';
import type { Mock } from 'vitest';

// Type-only, by path: core keeps its generated query types and test helpers out of its exports.
import type { GistInfoQuery } from '../../../packages/core/src/graphql/generated/gist.ts';
import type { GraphQLBody, GraphQLErrorBody } from '../../../packages/core/tests/_fetch-mock.ts';
import { CardCache, STALE_WHILE_REVALIDATE } from '../src/cache.ts';
import type { ServerOptions } from '../src/handler.ts';
import { RateLimits } from '../src/rate-limits.ts';

/** The gist the success cases draw, trimmed to what the card reads. */
const GIST_ID = '1f13e82cb48a9058ebcbf4945f5a1c20';

const GIST_REPLY: GraphQLBody<GistInfoQuery> = {
  data: {
    viewer: {
      gist: {
        description: 'List of countries and territories',
        owner: { login: 'Yizack' },
        stargazerCount: 33,
        forks: { totalCount: 11 },
        files: [{ name: 'countries.json', language: { name: 'JSON' }, size: 85_858 }],
      },
    },
  },
};

/** The same gist id, resolving to nothing. */
const GIST_NOT_FOUND_REPLY: GraphQLBody<GistInfoQuery> = { data: { viewer: { gist: null } } };

/** GitHub failing at once, which a dropped request would not: the retryer waits one out for seconds. */
const UPSTREAM_ERROR_REPLY: GraphQLErrorBody = {
  errors: [{ type: 'INTERNAL', message: 'Something went wrong' }],
};

/** GitHub answering that every token is spent. */
const RATE_LIMITED_REPLY: GraphQLErrorBody = {
  errors: [{ type: 'RATE_LIMITED', message: 'API rate limit exceeded' }],
};

/**
 * @returns A transport answering `body` (as it is when a `Response`), or throwing when an `Error`.
 */
const fakeGitHub = (body: unknown): Mock<FetchLike> =>
  vi.fn<FetchLike>(async () => {
    if (body instanceof Error) {
      return Promise.reject(body);
    }
    if (body instanceof Response) {
      return Promise.resolve(body.clone());
    }
    return Promise.resolve(Response.json(body));
  });

/** A cache big enough that nothing under test is evicted for want of room. */
const testCache = (): CardCache => new CardCache(100, STALE_WHILE_REVALIDATE);

/**
 * @returns Options whose transport answers `body`, and the transport itself. Defaulted to a
 * token, a fresh cache and lenient status codes.
 */
const optionsAnswering = (
  body: unknown,
  overrides: Partial<ServerOptions> = {},
): { options: ServerOptions; github: Mock<FetchLike> } => {
  const github = fakeGitHub(body);

  return {
    github,
    options: {
      config: new CardConfig({ pats: [{ name: 'PAT_1', value: 'token' }], fetch: github }),
      strictHttpStatus: false,
      cacheSeconds: undefined,
      corsOrigin: undefined,
      cache: testCache(),
      rateLimits: new RateLimits([]),
      site: undefined,
      ...overrides,
    },
  };
};

/** @returns Options answering the gist, for a test that never reaches the transport. */
const testOptions = (overrides: Partial<ServerOptions> = {}): ServerOptions =>
  optionsAnswering(GIST_REPLY, overrides).options;

export {
  GIST_ID,
  GIST_NOT_FOUND_REPLY,
  GIST_REPLY,
  RATE_LIMITED_REPLY,
  UPSTREAM_ERROR_REPLY,
  fakeGitHub,
  optionsAnswering,
  testOptions,
};
