import { consoleLogger, defaultFetch, parseArray, withTimeout } from '@stats-forge/card-kit';
import type { FetchLike, Logger } from '@stats-forge/card-kit';

import { DEFAULT_WAKATIME_HOST } from './constants.ts';
import type { FailureReason } from './error.ts';
import { GITHUB_API_URL } from './http.ts';

type Env = Record<string, string | undefined>;

/** Which list guards an identity. `username` is any GitHub login, an organization's included. */
type AllowlistKind = 'username' | 'gist';

interface PersonalAccessToken {
  /** Where the token came from, such as its env variable: logged and shown in place of the value. */
  name: string;
  value: string;
}

/** Only WakaTime's own service: a host that fetched any other could be made to reach a private one. */
const DEFAULT_WAKATIME_HOSTS: ReadonlyArray<string> = [DEFAULT_WAKATIME_HOST];

/** Overrides for a {@link CardConfig}; the constructor defaults anything omitted. */
interface CardConfigInit {
  pats?: ReadonlyArray<PersonalAccessToken>;
  usernameAllowlist?: ReadonlyArray<string> | undefined;
  gistAllowlist?: ReadonlyArray<string> | undefined;
  excludeRepositories?: ReadonlyArray<string>;
  fetchMultiPageStars?: number;
  fetch?: FetchLike;
  requestTimeoutMs?: number | undefined;
  hints?: Partial<Record<FailureReason, string>>;
  logger?: Logger;
  githubApiUrl?: string | undefined;
  wakatimeHosts?: ReadonlyArray<string> | undefined;
  includePrivateRepositories?: boolean;
}

/**
 * @returns The comma-separated values, trimmed, or `undefined` when the variable is unset or empty.
 */
const parseCsv = (value: string | undefined): Array<string> | undefined => {
  const values = parseArray(value);
  return values.length > 0 ? values : undefined;
};

/**
 * @returns Page limit: `"true"` means every page, a positive number caps the pages, anything else means one.
 */
const parseFetchMultiPageStars = (value: string | undefined): number => {
  if (value === 'true') {
    return Infinity;
  }
  const limit = Number(value);
  return limit > 0 ? limit : 1;
};

/**
 * An empty variable is an unset one: `docker compose` writes `PAT_2=` for a token left blank.
 * The pattern is anchored so a neighbour's `AZURE_PAT_1` is never sent to GitHub as a token.
 *
 * @returns Personal access tokens found in the environment, in name order.
 */
const parsePATsFromEnv = (env: Env): Array<PersonalAccessToken> =>
  Object.keys(env)
    .filter((key) => /^PAT_\d+$/.test(key))
    .toSorted()
    .map((name) => ({ name, value: env[name] ?? '' }))
    .filter((pat) => pat.value !== '');

/**
 * Deployment-wide configuration for the card renderers.
 *
 * Immutable, and built by the host rather than read from the environment, so the
 * library behaves identically under Node, in the browser and under vitest.
 */
export class CardConfig {
  readonly pats: ReadonlyArray<PersonalAccessToken>;
  /** Allowed usernames; `undefined` means no allowlist configured. */
  readonly usernameAllowlist: ReadonlyArray<string> | undefined;
  /** Allowed gist ids; `undefined` means no allowlist configured. */
  readonly gistAllowlist: ReadonlyArray<string> | undefined;
  readonly excludeRepositories: ReadonlyArray<string>;
  /** Max pages of starred repos; `Infinity` means every page, `1` only the first. */
  readonly fetchMultiPageStars: number;
  /** Milliseconds each request may take before it fails as a `TimeoutError`; `undefined` waits. */
  readonly requestTimeoutMs: number | undefined;
  /** Transport every fetcher sends through, bounded by `requestTimeoutMs`; defaults to `globalThis.fetch`. */
  readonly fetch: FetchLike;
  /** A host's own second line for a failure, by reason: its advice in place of core's. */
  readonly hints: Partial<Record<FailureReason, string>>;
  /** Where core's diagnostics go; defaults to `console`. */
  readonly logger: Logger;
  /** The REST API's base, a GitHub Enterprise Server's `https://HOST/api/v3`; no trailing slash. */
  readonly githubApiUrl: string;
  /** WakaTime hosts `wakatime_host` may name, matched case-insensitively; `wakatime.com` alone unless set. */
  readonly wakatimeHosts: ReadonlyArray<string>;
  /** Counts private repositories in top languages, stars, the all-time count, a `scope` and an organization's activity; `fromEnv` leaves it off, a server answering anyone. */
  readonly includePrivateRepositories: boolean;
  /** What it was built from, copied, so `with` rebuilds rather than wraps the transport twice. */
  private readonly init: CardConfigInit;

  constructor(init: CardConfigInit = {}) {
    this.init = { ...init };
    this.pats = init.pats ?? [];
    this.usernameAllowlist = init.usernameAllowlist;
    this.gistAllowlist = init.gistAllowlist;
    this.excludeRepositories = init.excludeRepositories ?? [];
    this.fetchMultiPageStars = init.fetchMultiPageStars ?? 1;
    this.requestTimeoutMs = init.requestTimeoutMs;
    this.fetch = withTimeout(init.fetch ?? defaultFetch, this.requestTimeoutMs);
    this.hints = init.hints ?? {};
    this.logger = init.logger ?? consoleLogger;
    // the lookbehind keeps a long run of slashes from backtracking quadratically
    this.githubApiUrl = (init.githubApiUrl ?? GITHUB_API_URL).replace(/(?<!\/)\/+$/, '');
    this.wakatimeHosts = init.wakatimeHosts ?? DEFAULT_WAKATIME_HOSTS;
    this.includePrivateRepositories = init.includePrivateRepositories ?? false;
  }

  /** @returns Config for this deployment. */
  static fromEnv(env: Env): CardConfig {
    return new CardConfig({
      pats: parsePATsFromEnv(env),
      usernameAllowlist: parseCsv(env['ALLOWLIST']),
      gistAllowlist: parseCsv(env['GIST_ALLOWLIST']),
      excludeRepositories: parseCsv(env['EXCLUDE_REPO']) ?? [],
      fetchMultiPageStars: parseFetchMultiPageStars(env['FETCH_MULTI_PAGE_STARS']),
      // the name GitHub Actions sets, an Enterprise Server's runner included
      githubApiUrl: env['GITHUB_API_URL'] || undefined,
      wakatimeHosts: parseCsv(env['WAKATIME_HOSTS']),
    });
  }

  /**
   * Matched case-insensitively, as a GitHub login is; an absent list serves anyone.
   *
   * @returns Whether this deployment serves the id.
   */
  isAllowed(id: string, kind: AllowlistKind): boolean {
    const list = kind === 'gist' ? this.gistAllowlist : this.usernameAllowlist;
    const wanted = id.toLowerCase();
    return list === undefined || list.some((allowed) => allowed.toLowerCase() === wanted);
  }

  /** @returns Whether this deployment fetches WakaTime stats from the host. */
  allowsWakatimeHost(host: string): boolean {
    const wanted = host.toLowerCase();
    return this.wakatimeHosts.some((allowed) => allowed.toLowerCase() === wanted);
  }

  /** @returns A copy with `overrides` applied — how a host swaps in a user's PAT per request. */
  with(overrides: CardConfigInit): CardConfig {
    return new CardConfig({ ...this.init, ...overrides });
  }
}

export type { AllowlistKind, PersonalAccessToken, CardConfigInit };
export type { Logger } from '@stats-forge/card-kit';
