/**
 * @file What the organization fetchers check of a login and of GitHub's answer.
 */

import type { Logger } from '@stats-forge/card-kit';

import type { CardConfig } from './config.ts';
import { GITHUB_USERNAME_PATTERN } from './constants.ts';
import { CardError, fromGraphQL } from './error.ts';
import type { GraphQLResponse } from './http.ts';

/** Throws unless `org` is a well-formed login. */
function assertOrgLogin(
  org: string | undefined,
  /** The endpoint's example URL, for the missing-param hint. */
  urlExample: string,
): asserts org is string {
  if (!org) {
    throw CardError.because('missing_param', { params: ['org'], hint: urlExample });
  }
  // `./fetchers` is a public export, so the login is checked here as well as at the api boundary.
  if (!GITHUB_USERNAME_PATTERN.test(org)) {
    throw CardError.because('org_invalid');
  }
}

/** @returns The qualifiers keeping a search to the organization, its public repositories alone unless the host says. */
const orgScope = (
  org: string,
  { includePrivateRepositories }: Pick<CardConfig, 'includePrivateRepositories'>,
): string => (includePrivateRepositories ? `org:${org}` : `org:${org} is:public`);

/**
 * The failure an organization query answered with.
 *
 * @returns `org_not_found` for a login that is a user or nothing, which `fromGraphQL` would word
 * for a user query; otherwise what `fromGraphQL` makes of it.
 */
const fromOrgGraphQL = (
  errors: NonNullable<GraphQLResponse<unknown>['data']['errors']>,
  statusText: string,
  subject: string,
  logger: Logger,
): CardError => {
  if (errors[0]?.type === 'NOT_FOUND') {
    return CardError.because('org_not_found');
  }
  return fromGraphQL(errors, statusText, subject, logger);
};

/** An issue search, asked for its first node so it says what it matched. */
type IssueSearch =
  | { issueCount: number; nodes?: ReadonlyArray<{ __typename: string } | null> | null }
  | null
  | undefined;

/**
 * Whether the issue searches were answered with something other than issues.
 *
 * This is the one refusal GitHub does not report: a token that may not read issues — an app
 * installation token without the `Issues` permission — is answered with the pull requests the
 * same window holds, so the counts arrive looking exactly like pull request counts rather
 * than erroring. Asking each search for one node is what tells the two apart, and costs nothing:
 * the request is still a single rate-limit point.
 *
 * @returns Whether any count is a pull request count wearing an issue's label.
 */
const issuesRefused = (searches: ReadonlyArray<IssueSearch>): boolean =>
  searches.some(
    (search) => (search?.issueCount ?? 0) > 0 && search?.nodes?.[0]?.__typename !== 'Issue',
  );

export { assertOrgLogin, fromOrgGraphQL, issuesRefused, orgScope };
