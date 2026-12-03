/**
 * @file Each token's rate limit, as GitHub last reported it: read off the answers already passing
 * through, so knowing it costs no request.
 */

import type { FetchLike, PersonalAccessToken } from '@stats-forge/github-stats-forge-core/api';

/** One budget of a token, as of the last answer GitHub sent for it. */
interface Budget {
  remaining: number;
  limit: number | null;
  /** ISO 8601. */
  resetsAt: string | null;
}

/** One token's budgets: GitHub counts GraphQL, REST and search apart. */
interface RateLimit {
  /** The token's env variable, never its value. */
  name: string;
  /** By `x-ratelimit-resource`, such as `graphql` or `search`; empty until GitHub has answered. */
  budgets: Record<string, Budget>;
}

/** GraphQL sends `bearer` and REST `token`, so the scheme is no part of who is asking. */
const AUTHORIZATION = /^(?:bearer|token) (?<token>.+)$/i;

/** What an Enterprise Server too old to name the resource is taken to mean. */
const UNNAMED_RESOURCE = 'core';

/**
 * @returns The header as a whole number, or `undefined` when GitHub sent none.
 */
const headerNumber = (headers: Headers, name: string): number | undefined => {
  const value = Number.parseInt(headers.get(name) ?? '', 10);
  return Number.isNaN(value) ? undefined : value;
};

class RateLimits {
  readonly #byToken = new Map<string, RateLimit>();

  constructor(pats: ReadonlyArray<PersonalAccessToken>) {
    for (const pat of pats) {
      this.#byToken.set(pat.value, { name: pat.name, budgets: {} });
    }
  }

  /** @returns Every token's last reported budgets, in the order the tokens are tried. */
  snapshot(): Array<RateLimit> {
    return [...this.#byToken.values()].map(({ name, budgets }) => ({
      name,
      budgets: structuredClone(budgets),
    }));
  }

  /** @returns The transport, recording each GitHub answer's rate-limit headers on the way back. */
  observing(fetch: FetchLike): FetchLike {
    return async (input, init) => {
      const response = await fetch(input, init);
      const authorization = new Headers(init?.headers).get('authorization') ?? '';
      const token = AUTHORIZATION.exec(authorization)?.groups?.['token'];
      const entry = token === undefined ? undefined : this.#byToken.get(token);
      const remaining = headerNumber(response.headers, 'x-ratelimit-remaining');
      if (entry === undefined || remaining === undefined) {
        return response;
      }

      const resource = response.headers.get('x-ratelimit-resource') ?? UNNAMED_RESOURCE;
      const reset = headerNumber(response.headers, 'x-ratelimit-reset');
      entry.budgets[resource] = {
        remaining,
        limit: headerNumber(response.headers, 'x-ratelimit-limit') ?? null,
        resetsAt: reset === undefined ? null : new Date(reset * 1000).toISOString(),
      };
      return response;
    };
  }
}

export { RateLimits };
