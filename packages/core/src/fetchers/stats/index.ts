import { httpRequest } from '@stats-forge/card-kit';

import { calculateRank } from '../../calculateRank.ts';
import type { CardConfig } from '../../common/config.ts';
import { affiliationsOrOwner, GITHUB_USERNAME_PATTERN } from '../../common/constants.ts';
import type { GitHubDateRange } from '../../common/date.ts';
import {
  getWidestRange,
  toContributionRanges,
  toGitHubDateTime,
  toRange,
  toYearRanges,
} from '../../common/date.ts';
import { CardError, fromGraphQL } from '../../common/error.ts';
import { createGraphQLFetcher } from '../../common/http.ts';
import type { FetcherContext, GraphQLResponse } from '../../common/http.ts';
import { buildSearchFilter, excludes } from '../../common/ops.ts';
import { retryer } from '../../common/retryer.ts';
import type { FetcherResponse } from '../../common/retryer.ts';
import { buildContributionsDocument } from '../../graphql/contributionsDocument.ts';
import type { RepositoryAffiliation } from '../../graphql/generated/common.ts';
import { UserInfoDocument, UserReposDocument } from '../../graphql/generated/stats.ts';
import type {
  RangeContributionsFragment,
  RepoNodeFragment,
  UserInfoQuery,
  UserInfoQueryVariables,
} from '../../graphql/generated/stats.ts';
import { fetchReposContributedTo } from '../contributed-to/index.ts';

import type { RepoUserStats, StatsData } from './types.ts';

/** The subset of the stats response `statsFetcher` returns and threads on. */
type StatsFetcherResponse = Pick<GraphQLResponse<UserInfoQuery>, 'data' | 'statusText'>;

/** The counts `userInfo` takes over GitHub's year or one calendar year. */
type RangeCounts = NonNullable<UserInfoQuery['user']>['range'];

const fetcher = createGraphQLFetcher(UserInfoDocument);
/** Fetcher for the pages after the first, which only need `repositories`. */
const reposFetcher = createGraphQLFetcher(UserReposDocument);

/**
 * Fetch stats information for a given username.
 *
 * @description Supports multi-page fetching when the `FETCH_MULTI_PAGE_STARS`
 * env variable is `true` or a fetch limit.
 *
 * @returns The stats response, with every fetched page's repos merged in.
 */
const statsFetcher = async (
  {
    username,
    includeMergedPullRequests,
    includeDiscussions,
    includeDiscussionsAnswers,
    commitsRange,
    ownerAffiliations,
    includeUserRepositories,
  }: {
    username: string;
    includeMergedPullRequests: boolean;
    includeDiscussions: boolean;
    includeDiscussionsAnswers: boolean;
    /** The range the commit and review counts cover; the last year, as GitHub reckons it, when absent. */
    commitsRange: GitHubDateRange | undefined;
    ownerAffiliations: UserInfoQueryVariables['ownerAffiliations'];
    includeUserRepositories: boolean;
  },
  config: CardConfig,
): Promise<StatsFetcherResponse> => {
  // only the first request carries the stats themselves
  let stats: StatsFetcherResponse = await retryer(
    fetcher,
    {
      login: username,
      after: null,
      includeMergedPullRequests,
      includeDiscussions,
      includeDiscussionsAnswers,
      // both ends together: an open `to` would run the range into the next 1st of January
      startTime: commitsRange && toGitHubDateTime(commitsRange.from),
      endTime: commitsRange && toGitHubDateTime(commitsRange.to),
      ownerAffiliations,
      includeUserRepositories,
    },
    config,
  );
  if (stats.data.errors) {
    return stats;
  }

  const pageLimit = config.fetchMultiPageStars;

  const extraRepoNodes: Array<RepoNodeFragment | null> = [];
  let pageRepositories = stats.data.data.user?.repositories;
  let previousCursor: string | null = null;
  let fetchedPages = 1;
  while (
    fetchedPages < pageLimit &&
    // an unstarred repo on the page means the starred ones are exhausted
    !pageRepositories?.nodes?.some((node) => node?.stargazerCount === 0) &&
    pageRepositories?.pageInfo.hasNextPage
  ) {
    const after = pageRepositories.pageInfo.endCursor;
    // a null or non-advancing cursor would refetch the same page forever
    if (after === null || after === previousCursor) {
      break;
    }
    previousCursor = after;

    const page = await retryer(reposFetcher, { login: username, after, ownerAffiliations }, config);
    if (page.data.errors) {
      return {
        data: { ...stats.data, errors: page.data.errors },
        statusText: page.statusText,
      };
    }

    pageRepositories = page.data.data.user?.repositories;
    extraRepoNodes.push(...(pageRepositories?.nodes ?? []));
    fetchedPages += 1;
  }

  if (extraRepoNodes.length > 0) {
    // defensive: the merge below is the only place a parsed response is mutated
    stats = structuredClone({
      data: stats.data,
      statusText: stats.statusText,
    });
    stats.data.data.user?.repositories.nodes?.push(...extraRepoNodes);
  }

  return stats;
};

/** One REST search: which index, the qualifiers scoping it, and the ones naming what to count. */
interface SearchVariables {
  /** `issues` covers pull requests too. */
  type: 'commits' | 'issues';
  /** Qualifiers appended after the scope, already `+`-joined. */
  filter: string;
  /** `owner/name` and `owner/*` entries the search is narrowed to. */
  scope: ReadonlyArray<string>;
}

/**
 * Fetch total items count using the REST search API.
 *
 * @see https://developer.github.com/v3/search/#search-commits
 *
 * @returns The search response, carrying `total_count`.
 */
const fetchTotalItems = async (
  { type, filter, scope }: SearchVariables,
  token: string,
  { fetch, apiUrl }: FetcherContext,
): Promise<FetcherResponse<{ total_count?: number }>> =>
  httpRequest(
    fetch,
    `${apiUrl}/search/${type}?per_page=1&q=${buildSearchFilter(scope).replaceAll(
      ' ',
      '+',
    )}${filter}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/vnd.github.cloak-preview',
        Authorization: `token ${token}`,
      },
    },
  );

/** What a 422 says when GitHub will not search the user; the commit search calls it a qualifiers-only query. */
const USER_REFUSALS = ['cannot be searched', 'Search text is required'];

/** @returns True on a 422 whose errors say GitHub will not search the user. */
const isUnsearchableUser = ({ status, data }: FetcherResponse): boolean => {
  if (status !== 422) {
    return false;
  }
  return (data.errors ?? []).some(({ message }) =>
    USER_REFUSALS.some((refusal) => message?.includes(refusal)),
  );
};

/**
 * Fetch a total count for a given username via the REST search API.
 *
 * The GraphQL API can't return this.
 * @see https://github.com/anuraghazra/github-readme-stats/issues/92#issuecomment-661026467
 * @see https://github.com/anuraghazra/github-readme-stats/pull/211
 *
 * @returns Total count, or `undefined` when GitHub will not search the user.
 */
const totalItemsFetcher = async (
  { username, ...search }: SearchVariables & { username: string },
  config: CardConfig,
): Promise<number | undefined> => {
  if (!GITHUB_USERNAME_PATTERN.test(username)) {
    config.logger.log('Invalid username provided.');
    throw CardError.because('invalid_username');
  }

  let res: FetcherResponse<{ total_count?: number }>;
  try {
    res = await retryer(fetchTotalItems, search, config);
  } catch (error) {
    config.logger.log(error);
    throw error;
  }

  // a user GraphQL resolved can still be one search refuses, and one count should not fail the card
  if (isUnsearchableUser(res)) {
    config.logger.log(`GitHub search refused '${username}' for ${search.filter}.`);
    return undefined;
  }

  const totalCount = res.data.total_count;
  if (typeof totalCount !== 'number' || Number.isNaN(totalCount)) {
    config.logger.error(`GitHub error: ${JSON.stringify(res.data)}`);
    throw CardError.because('stats_search_count_unavailable');
  }
  return totalCount;
};

/** The counts the REST search API answers, named as the cards draw them, in the order they are fetched. */
const REPO_USER_SEARCHES = [
  'prs_opened',
  'prs_commented',
  'prs_reviewed',
  'issues_opened',
  'issues_commented',
] as const;

type RepoUserSearch = (typeof REPO_USER_SEARCHES)[number];

/** Each search's count, and the qualifiers that find it. */
const SEARCHED: Record<
  RepoUserSearch,
  [stat: keyof RepoUserStats, filter: (username: string) => string]
> = {
  prs_opened: ['totalPRsAuthored', (username): string => `author:${username}+type:pr`],
  prs_commented: [
    'totalPRsCommented',
    (username): string => `commenter:${username}+-author:${username}+type:pr`,
  ],
  prs_reviewed: [
    'totalPRsReviewed',
    (username): string => `reviewed-by:${username}+-author:${username}+type:pr`,
  ],
  issues_opened: ['totalIssuesAuthored', (username): string => `author:${username}+type:issue`],
  issues_commented: [
    'totalIssuesCommented',
    (username): string => `commenter:${username}+-author:${username}+type:issue`,
  ],
};

/**
 * Fetch the per-repository counts the REST search API answers, one request each.
 *
 * @returns Only the counts that were asked for.
 */
const fetchRepoUserStats = async (
  {
    username,
    scope = [],
    searches = [],
  }: {
    username: string;
    /** `owner/name` and `owner/*` entries the searches are narrowed to. */
    scope?: ReadonlyArray<string>;
    /** The counts to fetch, one search each; the rest are left out. */
    searches?: ReadonlyArray<RepoUserSearch>;
  },
  config: CardConfig,
): Promise<RepoUserStats> => {
  const stats: RepoUserStats = {};
  for (const search of REPO_USER_SEARCHES) {
    if (searches.includes(search)) {
      const [stat, filter] = SEARCHED[search];
      stats[stat] =
        (await totalItemsFetcher(
          { username, scope, type: 'issues', filter: filter(username) },
          config,
        )) ?? 0;
    }
  }
  return stats;
};

/**
 * What a set of ranges holds, fetched as aliased fields of a single query.
 *
 * Whether private contributions are included depends on the user's profile settings:
 * https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/manage-visibility-settings-for-private-contributions-and-achievements#changing-the-visibility-of-your-private-contributions
 *
 * @returns One block per range, and none when there are no ranges or no such user.
 */
const fetchRangeBlocks = async (
  username: string,
  ranges: Array<GitHubDateRange>,
  config: CardConfig,
): Promise<Array<RangeContributionsFragment>> => {
  if (ranges.length === 0) {
    return [];
  }

  const contributionsFetcher = createGraphQLFetcher(buildContributionsDocument(ranges));

  const contribRes = await retryer(contributionsFetcher, { login: username }, config);

  if (contribRes.data.errors) {
    throw fromGraphQL(
      contribRes.data.errors,
      contribRes.statusText,
      'contributions data',
      config.logger,
    );
  }

  return Object.values(contribRes.data.data.user ?? {});
};

/** @returns One figure summed over every block. */
const sumOf = (
  blocks: Array<RangeContributionsFragment>,
  /** What one range contributes to the total. */
  pick: (block: RangeContributionsFragment) => number,
): number => blocks.reduce((total, block) => total + pick(block), 0);

/**
 * Fetch stats for a given username.
 *
 * @returns Stats data.
 */
const fetchStats = async (
  {
    username,
    include_all_commits = false,
    exclude_repo = [],
    include_merged_pull_requests = false,
    include_discussions = false,
    include_discussions_answers = false,
    from,
    to,
    scope = [],
    searches = [],
    ownerAffiliations = [],
    include_contributions = false,
    include_all_time_contribs = false,
    include_own_repos = false,
  }: {
    username: string | undefined;
    include_all_commits?: boolean | undefined;
    exclude_repo?: Array<string>;
    include_merged_pull_requests?: boolean;
    include_discussions?: boolean;
    include_discussions_answers?: boolean;
    /** Start of the range the commit and review counts cover; GitHub's own last year when neither end is given. */
    from?: Date | undefined;
    /** End of that range. */
    to?: Date | undefined;
    /** `owner/name` and `owner/*` entries the search-based counts are narrowed to. */
    scope?: ReadonlyArray<string>;
    /** The search-based counts to fetch; the rest stay 0. */
    searches?: ReadonlyArray<RepoUserSearch>;
    /** Empty counts the user's own repositories alone. */
    ownerAffiliations?: Array<RepositoryAffiliation>;
    include_contributions?: boolean;
    include_all_time_contribs?: boolean;
    include_own_repos?: boolean | undefined;
  },
  config: CardConfig,
): Promise<StatsData> => {
  if (!username) {
    throw CardError.because('missing_param', { params: ['username'] });
  }

  const stats: StatsData = {
    login: '',
    name: '',
    totalPRs: 0,
    totalPRsMerged: 0,
    mergedPRsPercentage: 0,
    totalReviews: 0,
    reviewsRange: undefined,
    totalCommits: 0,
    commitsRange: undefined,
    contributionsRange: undefined,
    totalIssues: 0,
    totalStars: 0,
    totalDiscussionsStarted: 0,
    totalDiscussionsAnswered: 0,
    contributedTo: 0,
    allTimeContributedTo: 0,
    totalPRsAuthored: 0,
    totalPRsCommented: 0,
    totalPRsReviewed: 0,
    totalIssuesAuthored: 0,
    totalIssuesCommented: 0,
    totalContributions: 0,
    rank: { level: 'C', percentile: 100 },
  };
  const affiliations = affiliationsOrOwner(ownerAffiliations);

  // neither end given leaves GitHub's trailing year in place, which `userInfo` already carries
  const commitsRange = from === undefined && to === undefined ? undefined : toRange(from, to);
  const commitsYearRanges = commitsRange ? toYearRanges(commitsRange) : [];
  // one calendar year is a range `userInfo` can ask for itself; anything else is summed separately
  const inlineRange = commitsYearRanges.length === 1 ? commitsYearRanges[0] : undefined;

  const res = await statsFetcher(
    {
      username,
      includeMergedPullRequests: include_merged_pull_requests,
      includeDiscussions: include_discussions,
      includeDiscussionsAnswers: include_discussions_answers,
      commitsRange: inlineRange,
      ownerAffiliations: affiliations,
      includeUserRepositories: include_own_repos,
    },
    config,
  );

  if (res.data.errors) {
    throw fromGraphQL(res.data.errors, res.statusText, 'stats data', config.logger);
  }

  const { user } = res.data.data;
  if (!user) {
    throw CardError.because('user_not_found');
  }

  // the commits, reviews and contributions of a named range come off one request
  let pendingYearBlocks: Promise<Array<RangeContributionsFragment>> | undefined;
  const yearBlocks = async (): Promise<Array<RangeContributionsFragment>> => {
    pendingYearBlocks ??= fetchRangeBlocks(username, commitsYearRanges, config);
    return pendingYearBlocks;
  };

  const contributionRanges = toContributionRanges(
    user.contributionsCollection.contributionYears,
    getWidestRange(),
  );
  // every year of the account, which the all-time commits and contributions may both need
  let pendingAllYearBlocks: Promise<Array<RangeContributionsFragment>> | undefined;
  const allYearBlocks = async (): Promise<Array<RangeContributionsFragment>> => {
    pendingAllYearBlocks ??= fetchRangeBlocks(username, contributionRanges, config);
    return pendingAllYearBlocks;
  };

  /** @returns One count over the range: off `userInfo` for GitHub's year or one calendar year, else summed by year. */
  const countInRange = async (pick: (counts: RangeCounts) => number): Promise<number> => {
    // an inverted range sums no years, which is nothing rather than GitHub's default year
    if (commitsRange && !inlineRange) {
      return sumOf(await yearBlocks(), pick);
    }
    return pick(user.range);
  };

  stats.login = user.login;
  stats.name = user.name || user.login;

  // if include_all_commits, fetch all commits using the REST API.
  if (include_all_commits) {
    const searchedCommits = await totalItemsFetcher(
      {
        username,
        scope,
        type: 'commits',
        filter: `author:${username}`,
      },
      config,
    );
    if (searchedCommits !== undefined) {
      stats.totalCommits = searchedCommits;
    } else if (scope.length === 0) {
      // GraphQL cannot narrow to a scope, so only an unscoped count falls back to it
      config.logger.log(`Counting the commits of '${username}' from their contributions instead.`);
      stats.totalCommits = sumOf(await allYearBlocks(), (block) => block.totalCommitContributions);
    }
  } else {
    stats.commitsRange = commitsRange;
    stats.totalCommits = await countInRange((counts) => counts.totalCommitContributions);
  }
  const repoUserStats = await fetchRepoUserStats({ username, scope, searches }, config);
  Object.assign(stats, repoUserStats);

  stats.totalPRs = user.pullRequests.totalCount;
  if (include_merged_pull_requests) {
    const mergedCount = user.mergedPullRequests?.totalCount ?? 0;
    stats.totalPRsMerged = mergedCount;
    stats.mergedPRsPercentage = (mergedCount / user.pullRequests.totalCount) * 100 || 0;
  }
  stats.reviewsRange = commitsRange;
  stats.totalReviews = await countInRange((counts) => counts.totalPullRequestReviewContributions);
  stats.totalIssues = user.openIssues.totalCount + user.closedIssues.totalCount;
  if (include_discussions) {
    stats.totalDiscussionsStarted = user.repositoryDiscussions?.totalCount ?? 0;
  }
  if (include_discussions_answers) {
    stats.totalDiscussionsAnswered = user.repositoryDiscussionComments?.totalCount ?? 0;
  }
  stats.contributedTo = user.repositoriesContributedTo.totalCount;

  const isExcluded = excludes([...exclude_repo, ...config.excludeRepositories]);

  if (include_contributions) {
    stats.contributionsRange = commitsRange;
    // no range named is every year of the account
    const blocks = commitsRange ? await yearBlocks() : await allYearBlocks();
    stats.totalContributions = sumOf(
      blocks,
      (block) => block.contributionCalendar.totalContributions,
    );
  }

  if (include_all_time_contribs) {
    const reposContributedTo = await fetchReposContributedTo(
      user.login,
      contributionRanges,
      include_own_repos,
      config,
    );
    stats.allTimeContributedTo = [...reposContributedTo.keys()].filter(
      (nameWithOwner) => !isExcluded(nameWithOwner),
    ).length;
  }

  stats.totalStars = (user.repositories.nodes ?? [])
    .filter((data) => !!data && !isExcluded(data.nameWithOwner))
    .reduce((prev, curr) => prev + (curr?.stargazerCount ?? 0), 0);

  stats.rank = calculateRank({
    all_commits: include_all_commits,
    commits: stats.totalCommits,
    prs: stats.totalPRs,
    reviews: stats.totalReviews,
    issues: stats.totalIssues,
    repos: user.repositories.totalCount,
    stars: stats.totalStars,
    followers: user.followers.totalCount,
  });

  return stats;
};

export { fetchStats, fetchRepoUserStats, REPO_USER_SEARCHES };
export type { RepoUserSearch };
