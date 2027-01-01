import type { GitHubDateRange } from '../common/date.ts';

import { aliasedRanges } from './contributionsCollection.ts';
import type { RangeContributionsByRepoFragment } from './generated/stats.ts';
import type { GraphQLDocument } from './graphqlDocument.ts';
import { graphqlDocument } from './graphqlDocument.ts';

/** max value GitHub allows for `first/maxRepositories` */
const MAX_REPOSITORIES_LIMIT = 100;

interface ReposContributedToQueryVariables {
  login: string;
  maxRepositories: number;
}

interface ReposContributedToQuery {
  user: Record<`range_${number}`, RangeContributionsByRepoFragment> | null;
}

/**
 * Build a query for the repositories a user contributed to within multiple time
 * ranges. One aliased `contributionsCollection` field per range, so all ranges
 * are fetched in a single request. The shape is only known at runtime.
 *
 * Mirrors the `contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, REPOSITORY]`
 * filter used by `repositoriesContributedTo` in `stats.graphql`.
 *
 * @returns Document for `createGraphQLFetcher`.
 */
const buildReposContributedToDocument = (
  ranges: Array<GitHubDateRange>,
  includeOwnRepos: boolean,
): GraphQLDocument<ReposContributedToQuery, ReposContributedToQueryVariables> => {
  // `repositoryContributions` only ever returns repos the user owns,
  // so it is left out rather than gated with @include: an excluded field still counts toward the query's node cost.
  // stats.graphql carries the directive so the generated type marks the field optional.
  const ownRepoField = includeOwnRepos
    ? `repositoryContributions(first: $maxRepositories) {
    nodes {
      repository {
        nameWithOwner
        isPrivate
      }
    }
  }`
    : '';

  // fragment must match queries/stats.graphql, which generates its type
  return graphqlDocument<ReposContributedToQuery, ReposContributedToQueryVariables>(`
query userReposContributedTo($login: String!, $maxRepositories: Int!) {
  user(login: $login) {
    ${aliasedRanges(ranges, 'RangeContributionsByRepo')}
  }
}
fragment RangeContributionsByRepo on ContributionsCollection {
  commitContributionsByRepository(maxRepositories: $maxRepositories) {
    repository {
      nameWithOwner
      isPrivate
    }
    contributions {
      totalCount
    }
  }
  issueContributionsByRepository(maxRepositories: $maxRepositories) {
    repository {
      nameWithOwner
      isPrivate
    }
    contributions {
      totalCount
    }
  }
  pullRequestContributionsByRepository(maxRepositories: $maxRepositories) {
    repository {
      nameWithOwner
      isPrivate
    }
    contributions {
      totalCount
    }
  }
  ${ownRepoField}
}`);
};

export { buildReposContributedToDocument, MAX_REPOSITORIES_LIMIT };
export type { ReposContributedToQuery };
