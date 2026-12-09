/**
 * @file What every organization fetcher checks of its login, and how it words GitHub's refusal.
 */

import type { Logger } from '@stats-forge/card-kit';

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

export { assertOrgLogin, fromOrgGraphQL };
