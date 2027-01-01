import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { stats as statsApi } from '../src/api/stats.ts';
import { calculateRank } from '../src/calculateRank.ts';
import type { CardConfig } from '../src/common/config.ts';
import type { GitHubDateRange } from '../src/common/date.ts';
import { fetchStats } from '../src/fetchers/stats/index.ts';
import type { StatsData } from '../src/fetchers/stats/types.ts';
import type { ContributionsQuery } from '../src/graphql/contributionsDocument.ts';
import type {
  RangeContributionsByRepoFragment,
  RepoStarsFragment,
  UserInfoQuery,
  UserReposQuery,
} from '../src/graphql/generated/stats.ts';
import type { ReposContributedToQuery } from '../src/graphql/reposContributedToDocument.ts';

import { testConfig, testLogger } from './_config.ts';
import { FetchMock, GRAPHQL, graphqlBody } from './_fetch-mock.ts';
import type { GraphQLBody, GraphQLErrorBody, SearchBody } from './_fetch-mock.ts';

/** A query's `user`, when the lookup succeeded. */
type QueryUser<TResult extends { user: unknown }> = NonNullable<TResult['user']>;

// Test parameters.
const user_stats: QueryUser<UserInfoQuery> = {
  name: 'Anurag Hazra',
  login: 'anuraghazra',
  repositoriesContributedTo: { totalCount: 61 },
  contributionsCollection: {
    contributionYears: [2022, 2024],
  },
  range: {
    totalCommitContributions: 100,
    totalPullRequestReviewContributions: 50,
  },
  pullRequests: { totalCount: 300 },
  mergedPullRequests: { totalCount: 240 },
  openIssues: { totalCount: 100 },
  closedIssues: { totalCount: 100 },
  followers: { totalCount: 100 },
  repositoryDiscussions: { totalCount: 10 },
  repositoryDiscussionComments: { totalCount: 40 },
  repositories: {
    nodes: [
      { nameWithOwner: 'anuraghazra/test-repo-1', stargazerCount: 100 },
      { nameWithOwner: 'anuraghazra/test-repo-2', stargazerCount: 100 },
      { nameWithOwner: 'anuraghazra/test-repo-3', stargazerCount: 100 },
    ],
    pageInfo: {
      hasNextPage: true,
      endCursor: 'cursor',
    },
  },
};

const data_stats: GraphQLBody<UserInfoQuery> = { data: { user: user_stats } };

const data_year2003: GraphQLBody<UserInfoQuery> = {
  data: {
    user: {
      ...user_stats,
      range: { totalCommitContributions: 428, totalPullRequestReviewContributions: 9 },
    },
  },
};

const data_stats_with_own_repos: GraphQLBody<UserInfoQuery> = {
  data: {
    user: { ...user_stats, repositoriesContributedTo: { totalCount: 75 } },
  },
};

const data_without_pull_requests: GraphQLBody<UserInfoQuery> = {
  data: {
    user: {
      ...user_stats,
      pullRequests: { totalCount: 0 },
      mergedPullRequests: { totalCount: 0 },
    },
  },
};

const repo_page: RepoStarsFragment['repositories'] = {
  nodes: [
    { nameWithOwner: 'anuraghazra/test-repo-4', stargazerCount: 50 },
    { nameWithOwner: 'anuraghazra/test-repo-5', stargazerCount: 50 },
  ],
  pageInfo: {
    hasNextPage: false,
    endCursor: 'cursor',
  },
};

const data_repo: GraphQLBody<UserReposQuery> = {
  data: { user: { repositories: repo_page } },
};

// cursors distinct from data_stats' so the chaining assertion can see advancement
const data_repo_page2: GraphQLBody<UserReposQuery> = {
  data: {
    user: {
      repositories: {
        ...repo_page,
        pageInfo: { hasNextPage: true, endCursor: 'cursor-2' },
      },
    },
  },
};
const data_repo_page3: GraphQLBody<UserReposQuery> = {
  data: {
    user: {
      repositories: {
        ...repo_page,
        pageInfo: { hasNextPage: true, endCursor: 'cursor-3' },
      },
    },
  },
};

const data_repo_zero_stars: GraphQLBody<UserReposQuery> = {
  data: {
    user: {
      repositories: {
        nodes: [
          { nameWithOwner: 'anuraghazra/test-repo-1', stargazerCount: 100 },
          { nameWithOwner: 'anuraghazra/test-repo-2', stargazerCount: 100 },
          { nameWithOwner: 'anuraghazra/test-repo-3', stargazerCount: 100 },
          { nameWithOwner: 'anuraghazra/test-repo-4', stargazerCount: 0 },
          { nameWithOwner: 'anuraghazra/test-repo-5', stargazerCount: 0 },
        ],
        pageInfo: {
          hasNextPage: true,
          endCursor: 'cursor',
        },
      },
    },
  },
};

const data_contributions: GraphQLBody<ContributionsQuery> = {
  data: {
    user: {
      range_0: {
        totalCommitContributions: 60,
        totalPullRequestReviewContributions: 7,
        contributionCalendar: { totalContributions: 150 },
      },
      range_1: {
        totalCommitContributions: 90,
        totalPullRequestReviewContributions: 11,
        contributionCalendar: { totalContributions: 200 },
      },
    },
  },
};

// `repositoryContributions` only ever returns repos the user owns,
// so every entry under it is `anuraghazra/*`.
// It repeats across ranges to exercise de-duplication.
const data_repos_contributed_to: GraphQLBody<ReposContributedToQuery> = {
  data: {
    user: {
      range_0: {
        commitContributionsByRepository: [
          {
            repository: { nameWithOwner: 'org/repo1', isPrivate: false },
            contributions: { totalCount: 12 },
          },
        ],
        issueContributionsByRepository: [
          {
            repository: { nameWithOwner: 'org/repo2', isPrivate: false },
            contributions: { totalCount: 3 },
          },
        ],
        pullRequestContributionsByRepository: [],
        repositoryContributions: {
          nodes: [{ repository: { nameWithOwner: 'anuraghazra/created-repo', isPrivate: false } }],
        },
      },
      range_1: {
        commitContributionsByRepository: [
          {
            repository: { nameWithOwner: 'anuraghazra/own-repo', isPrivate: false },
            contributions: { totalCount: 8 },
          },
        ],
        issueContributionsByRepository: [],
        pullRequestContributionsByRepository: [
          {
            repository: { nameWithOwner: 'org/repo4', isPrivate: false },
            contributions: { totalCount: 5 },
          },
        ],
        repositoryContributions: {
          nodes: [{ repository: { nameWithOwner: 'anuraghazra/created-repo', isPrivate: false } }],
        },
      },
    },
  },
};

const error: GraphQLBody<UserInfoQuery> = {
  data: { user: null },
  errors: [
    {
      type: 'NOT_FOUND',
      message: "Could not resolve to a User with the login of 'noname'.",
    },
  ],
};

/** The commit search's answer: a thousand commits. */
const commits_1000: SearchBody = { total_count: 1000 };

/** What a search answers for a user it will not search, though GraphQL found them. */
const unsearchable_user: SearchBody = {
  message: 'Validation Failed',
  errors: [
    {
      message:
        'The listed users cannot be searched either because the users do not exist or you do not have permission to view the users.',
      resource: 'Search',
      field: 'q',
      code: 'invalid',
    },
  ],
};

/** What the commit search answers for a user it hides: their `author:` dropped, nothing but qualifiers left. */
const hidden_committer: SearchBody = {
  message: 'Validation Failed',
  errors: [
    {
      message:
        'Search text is required when searching commits. Searches that use qualifiers only are not allowed. Were you searching for something else?',
      resource: 'Search',
      field: 'q',
      code: 'invalid',
    },
  ],
};

/** One day of commits to a repository. */
const contributed = (
  nameWithOwner: string,
  isPrivate: boolean,
): RangeContributionsByRepoFragment['commitContributionsByRepository'][number] => ({
  repository: { nameWithOwner, isPrivate },
  contributions: { totalCount: 1 },
});

const mock = new FetchMock();
const baseConfig = testConfig.with({ fetch: mock.fetch });

let config: CardConfig;

/** `fetchStats` for the mocked user, with only the options a test changes spelled out. */
const fetchStatsWith = async (
  options: Omit<Parameters<typeof fetchStats>[0], 'username'>,
): ReturnType<typeof fetchStats> => fetchStats({ username: 'anuraghazra', ...options }, config);

type RankInput = Parameters<typeof calculateRank>[0];

/** The stats `data_stats` yields, with overrides for the fields and rank inputs a test changes. */
const expectedStats = (
  overrides: Partial<StatsData> = {},
  rankOverrides: Partial<RankInput> = {},
): StatsData => ({
  login: 'anuraghazra',
  contributedTo: 61,
  allTimeContributedTo: 0,
  name: 'Anurag Hazra',
  totalCommits: 100,
  commitsRange: undefined,
  contributionsRange: undefined,
  totalIssues: 200,
  totalPRs: 300,
  totalPRsMerged: 0,
  mergedPRsPercentage: 0,
  totalReviews: 50,
  reviewsRange: undefined,
  totalStars: 300,
  totalDiscussionsStarted: 0,
  totalDiscussionsAnswered: 0,
  totalPRsAuthored: 0,
  totalPRsCommented: 0,
  totalPRsReviewed: 0,
  totalIssuesAuthored: 0,
  totalIssuesCommented: 0,
  totalContributions: 0,
  rank: calculateRank({
    all_commits: false,
    commits: 100,
    prs: 300,
    reviews: 50,
    issues: 200,
    stars: 300,
    followers: 100,
    ...rankOverrides,
  }),
  ...overrides,
});

/** @returns The answer for whichever of the card's queries was sent. */
const answerStatsQuery = (cfg: Parameters<typeof graphqlBody>[0]): [number, unknown] => {
  const req = graphqlBody(cfg);

  if (String(req.variables['startTime']).startsWith('2003')) {
    return [200, data_year2003];
  }
  if (req.query.includes('userReposContributedTo')) {
    return [200, data_repos_contributed_to];
  }
  if (req.query.includes('contributionCalendar')) {
    return [200, data_contributions];
  }
  if (req.query.includes('totalCommitContributions')) {
    return [200, req.variables['includeUserRepositories'] ? data_stats_with_own_repos : data_stats];
  }
  return [200, data_repo];
};

beforeEach(() => {
  config = baseConfig; // The default fetches only one page of stars.
  mock.onPost(GRAPHQL).reply(answerStatsQuery);
});

afterEach(() => {
  mock.reset();
});

describe('Test fetchStats', () => {
  it('should fetch correct stats', async () => {
    const stats = await fetchStats({ username: 'anuraghazra' }, config);
    expect(stats).toStrictEqual(expectedStats());
  });

  it('should stop fetching when there are repos with zero stars', async () => {
    mock.reset();
    mock
      .onPost(GRAPHQL)
      .replyOnce(200, data_stats)
      .onPost(GRAPHQL)
      .replyOnce(200, data_repo_zero_stars);

    const stats = await fetchStats({ username: 'anuraghazra' }, config);
    expect(stats).toStrictEqual(expectedStats());
  });

  it('should throw error', async () => {
    mock.reset();
    mock.onPost(GRAPHQL).reply(200, error);

    await expect(fetchStats({ username: 'anuraghazra' }, config)).rejects.toThrow(
      "Could not resolve to a User with the login of 'noname'.",
    );
  });

  it('should fetch total commits', async () => {
    mock
      .onGet('https://api.github.com/search/commits?per_page=1&q=author:anuraghazra')
      .reply(200, commits_1000);

    const stats = await fetchStatsWith({ include_all_commits: true });
    expect(stats).toStrictEqual(
      expectedStats({ totalCommits: 1000 }, { all_commits: true, commits: 1000 }),
    );
  });

  it('asks a GitHub Enterprise Server for everything, its GraphQL API and its REST API alike', async () => {
    config = baseConfig.with({ githubApiUrl: 'https://ghe.example.com/api/v3/' });
    mock.onPost('https://ghe.example.com/api/graphql').reply(answerStatsQuery);
    mock
      .onGet('https://ghe.example.com/api/v3/search/commits?per_page=1&q=author:anuraghazra')
      .reply(200, commits_1000);

    const stats = await fetchStatsWith({ include_all_commits: true });

    expect(stats.totalCommits).toBe(1000);
    const hosts = [...mock.history.post, ...mock.history.get].map(({ url }) => new URL(url).host);
    expect(new Set(hosts)).toStrictEqual(new Set(['ghe.example.com']));
  });

  it('should throw specific error when include_all_commits true and invalid username', async () => {
    await expect(
      fetchStats({ username: 'asdf///---', include_all_commits: true }, config),
    ).rejects.toMatchObject({ reason: 'invalid_username' });
  });

  it('should throw specific error when include_all_commits true and API returns error', async () => {
    mock
      .onGet('https://api.github.com/search/commits?per_page=1&q=author:anuraghazra')
      .reply(200, { error: 'Some test error message' } satisfies SearchBody);

    await expect(fetchStatsWith({ include_all_commits: true })).rejects.toMatchObject({
      reason: 'stats_search_count_unavailable',
    });
  });

  it('should count 0 for every issue search GitHub will not run for the user, and commits from their contributions', async () => {
    mock.onGet(/^https:\/\/api\.github\.com\/search\//).reply(422, unsearchable_user);

    const stats = await fetchStatsWith({
      include_all_commits: true,
      searches: [
        'prs_opened',
        'prs_commented',
        'prs_reviewed',
        'issues_opened',
        'issues_commented',
      ],
    });
    expect(stats).toStrictEqual(
      expectedStats({ totalCommits: 150 }, { all_commits: true, commits: 150 }),
    );
    expect(mock.history.get).toHaveLength(6);
  });

  it('should count the commits of a user the commit search hides from every year of their contributions', async () => {
    mock
      .onGet('https://api.github.com/search/commits?per_page=1&q=author:anuraghazra')
      .reply(422, hidden_committer);

    const stats = await fetchStatsWith({ include_all_commits: true, include_contributions: true });

    expect(stats).toStrictEqual(
      expectedStats(
        { totalCommits: 150, totalContributions: 350 },
        { all_commits: true, commits: 150 },
      ),
    );
    const contributions = mock.history.post
      .map((request) => graphqlBody(request).query)
      .filter((query) => query.includes('userContributions'));
    expect(contributions).toHaveLength(1);
    expect(testLogger.log).toHaveBeenCalledWith(
      "Counting the commits of 'anuraghazra' from their contributions instead.",
    );
  });

  it('should count 0 commits for a hidden user within a scope, which their contributions cannot narrow to', async () => {
    mock.onGet(/^https:\/\/api\.github\.com\/search\/commits/).reply(422, hidden_committer);

    const stats = await fetchStatsWith({ include_all_commits: true, scope: ['vitest-dev/*'] });

    expect(stats.totalCommits).toBe(0);
    expect(mock.history.post.map((request) => graphqlBody(request).query)).not.toContainEqual(
      expect.stringContaining('userContributions'),
    );
  });

  it('should search public repositories alone within a scope, which could name a private one', async () => {
    mock.onGet(/^https:\/\/api\.github\.com\/search\//).reply(200, { total_count: 7 });

    await fetchStatsWith({
      include_all_commits: true,
      searches: ['prs_opened'],
      scope: ['org/secret'],
    });

    expect(mock.history.get.map(({ url }) => url)).toStrictEqual([
      'https://api.github.com/search/commits?per_page=1&q=repo:org/secret+is:public+author:anuraghazra',
      'https://api.github.com/search/issues?per_page=1&q=repo:org/secret+is:public+author:anuraghazra+type:pr',
    ]);
  });

  it('should answer a private scope as it does a missing one, so neither can be told apart', async () => {
    const asked = {
      include_all_commits: true,
      searches: ['prs_opened', 'issues_opened'],
    } satisfies Parameters<typeof fetchStatsWith>[0];
    const refused: SearchBody = {
      message: 'Validation Failed',
      errors: [
        {
          message:
            'The listed users and repositories cannot be searched either because the resources do not exist or you do not have permission to view them.',
        },
      ],
    };
    // with `is:public`, GitHub finds nothing in a private repository and refuses a missing one
    mock
      .onGet(/^https:\/\/api\.github\.com\/search\//)
      .reply(({ url }) =>
        url.includes('org/secret') ? [200, { total_count: 0 }] : [422, refused],
      );

    const hidden = await fetchStatsWith({ ...asked, scope: ['org/secret'] });
    const missing = await fetchStatsWith({ ...asked, scope: ['org/missing'] });

    expect(hidden).toStrictEqual(missing);
    expect(hidden).toMatchObject({ totalCommits: 0, totalPRsAuthored: 0, totalIssuesAuthored: 0 });
  });

  it('should search private repositories within a scope when the host includes them', async () => {
    config = baseConfig.with({ includePrivateRepositories: true });
    mock.onGet(/^https:\/\/api\.github\.com\/search\//).reply(200, { total_count: 7 });

    await fetchStatsWith({ searches: ['prs_opened'], scope: ['org/secret'] });

    expect(mock.history.get.map(({ url }) => url)).toStrictEqual([
      'https://api.github.com/search/issues?per_page=1&q=repo:org/secret+author:anuraghazra+type:pr',
    ]);
  });

  it('should still throw on a validation failure that is not about the user', async () => {
    mock.onGet('https://api.github.com/search/commits?per_page=1&q=author:anuraghazra').reply(422, {
      message: 'Validation Failed',
      errors: [{ message: 'The search is longer than 256 characters.' }],
    } satisfies SearchBody);

    await expect(fetchStatsWith({ include_all_commits: true })).rejects.toMatchObject({
      reason: 'stats_search_count_unavailable',
    });
  });

  it.each(['test-repo-1', 'Anuraghazra/TEST-repo-1'])(
    'should exclude stars of the repository named %j',
    async (entry) => {
      mock
        .onGet('https://api.github.com/search/commits?per_page=1&q=author:anuraghazra')
        .reply(200, commits_1000);

      const stats = await fetchStatsWith({
        include_all_commits: true,
        exclude_repo: [entry],
      });
      expect(stats).toStrictEqual(
        expectedStats(
          { totalCommits: 1000, totalStars: 200 },
          { all_commits: true, commits: 1000, stars: 200 },
        ),
      );
    },
  );

  it("should fetch two pages of stars if 'FETCH_MULTI_PAGE_STARS' env variable is set to `true`", async () => {
    config = baseConfig.with({ fetchMultiPageStars: Infinity });

    const stats = await fetchStats({ username: 'anuraghazra' }, config);
    expect(stats).toStrictEqual(expectedStats({ totalStars: 400 }, { stars: 400 }));
  });

  it("should fetch one page of stars if 'FETCH_MULTI_PAGE_STARS' env variable is set to `false`", async () => {
    config = baseConfig.with({ fetchMultiPageStars: 1 });

    const stats = await fetchStats({ username: 'anuraghazra' }, config);
    expect(stats).toStrictEqual(expectedStats());
  });

  it("should fetch one page of stars if 'FETCH_MULTI_PAGE_STARS' env variable is not set", async () => {
    // `beforeEach` leaves the default config in place, which is what this one is about
    const stats = await fetchStats({ username: 'anuraghazra' }, config);
    expect(stats).toStrictEqual(expectedStats());
  });

  it("should fetch at most 'FETCH_MULTI_PAGE_STARS' pages when it is a number", async () => {
    config = baseConfig.with({ fetchMultiPageStars: 3 });
    mock.reset();
    mock
      .onPost(GRAPHQL)
      .replyOnce(200, data_stats)
      .onPost(GRAPHQL)
      .replyOnce(200, data_repo_page2)
      .onPost(GRAPHQL)
      .replyOnce(200, data_repo_page3)
      // a fourth page is available but must not be requested
      .onPost(GRAPHQL)
      .replyOnce(200, data_repo);

    const stats = await fetchStats({ username: 'anuraghazra' }, config);

    // the stats page plus two repo pages, even though every page has a next one
    expect(mock.history.post).toHaveLength(3);
    expect(stats.totalStars).toBe(500);
    // each page is requested with the cursor the previous one returned
    const cursors = mock.history.post.map((req) => graphqlBody(req).variables['after']);
    expect(cursors).toStrictEqual([null, 'cursor', 'cursor-2']);
  });

  it('should throw when a page after the first returns an error', async () => {
    config = baseConfig.with({ fetchMultiPageStars: Infinity });
    mock.reset();
    mock.onPost(GRAPHQL).replyOnce(200, data_stats).onPost(GRAPHQL).replyOnce(200, error);

    await expect(fetchStats({ username: 'anuraghazra' }, config)).rejects.toThrow(
      "Could not resolve to a User with the login of 'noname'.",
    );
    expect(mock.history.post).toHaveLength(2);
  });

  it('should fetch additional stats when it requested', async () => {
    const stats = await fetchStatsWith({
      include_merged_pull_requests: true,
      include_discussions: true,
      include_discussions_answers: true,
    });
    expect(stats).toStrictEqual(
      expectedStats({
        totalPRsMerged: 240,
        mergedPRsPercentage: 80,
        totalDiscussionsStarted: 10,
        totalDiscussionsAnswered: 40,
      }),
    );
  });

  it('should count commits and reviews over the range alone, both ends named', async () => {
    const range: GitHubDateRange = {
      from: new Date(Date.UTC(2003, 0, 1)),
      to: new Date(Date.UTC(2003, 11, 31, 23, 59, 59)),
    };
    const stats = await fetchStatsWith({ from: range.from, to: range.to });

    expect(stats).toStrictEqual(
      expectedStats(
        { totalCommits: 428, commitsRange: range, totalReviews: 9, reviewsRange: range },
        { commits: 428, reviews: 9 },
      ),
    );
    expect(mock.history.post).toHaveLength(1);
    // an open `to` is a year after `from` to GitHub, which would count 2004-01-01 as 2003
    const { variables } = graphqlBody(mock.history.post[0]);
    expect(variables).toMatchObject({
      startTime: '2003-01-01T00:00:00Z',
      endTime: '2003-12-31T23:59:59Z',
    });
  });

  it('counts only the user’s own repositories when no affiliation is named', async () => {
    await fetchStatsWith({});

    expect(graphqlBody(mock.history.post[0]).variables).toMatchObject({
      ownerAffiliations: ['OWNER'],
    });
  });

  it('counts the affiliations named in place of the owner’s', async () => {
    await fetchStatsWith({ ownerAffiliations: ['COLLABORATOR'] });

    expect(graphqlBody(mock.history.post[0]).variables).toMatchObject({
      ownerAffiliations: ['COLLABORATOR'],
    });
  });

  it('should sum a range that crosses a year, one calendar year at a time', async () => {
    const stats = await fetchStatsWith({
      from: new Date(Date.UTC(2022, 0, 1)),
      to: new Date(Date.UTC(2023, 11, 31, 23, 59, 59)),
    });

    // the two aliased ranges of data_contributions
    expect(stats).toMatchObject({ totalCommits: 150, totalReviews: 18 });
    const ranged = mock.history.post
      .map((request) => graphqlBody(request).query)
      .filter((query) => query.includes('userContributions'));
    expect(ranged).toHaveLength(1);
  });

  it('should sum the reviews of a range by year when commits are counted by search', async () => {
    mock
      .onGet('https://api.github.com/search/commits?per_page=1&q=author:anuraghazra')
      .reply(200, commits_1000);
    const range: GitHubDateRange = {
      from: new Date(Date.UTC(2022, 0, 1)),
      to: new Date(Date.UTC(2023, 11, 31, 23, 59, 59)),
    };

    const stats = await fetchStatsWith({ ...range, include_all_commits: true });

    expect(stats).toStrictEqual(
      expectedStats(
        { totalCommits: 1000, totalReviews: 18, reviewsRange: range },
        { all_commits: true, commits: 1000, reviews: 18 },
      ),
    );
  });

  it('should count nothing for an inverted range, rather than the default year', async () => {
    const stats = await fetchStatsWith({
      from: new Date(Date.UTC(2024, 0, 1)),
      to: new Date(Date.UTC(2022, 11, 31)),
    });

    expect(stats).toMatchObject({ totalCommits: 0, totalReviews: 0 });
  });

  it('should fetch total contributions when include_contributions is true', async () => {
    const stats = await fetchStatsWith({ include_contributions: true });

    expect(stats.totalContributions).toBe(350);
  });

  it('should count the contributions of the range named, off the request that counts its commits', async () => {
    const range = {
      from: new Date(Date.UTC(2022, 0, 1)),
      to: new Date(Date.UTC(2023, 11, 31, 23, 59, 59)),
    };

    const stats = await fetchStatsWith({ ...range, include_contributions: true });

    expect(stats).toMatchObject({
      totalCommits: 150,
      totalContributions: 350,
      contributionsRange: range,
    });
    const ranged = mock.history.post
      .map((request) => graphqlBody(request).query)
      .filter((query) => query.includes('userContributions'));
    expect(ranged).toHaveLength(1);
    expect(ranged[0]?.match(/from: "\d{4}/g)).toStrictEqual(['from: "2022', 'from: "2023']);
  });

  it('should throw when the contributions query returns an error', async () => {
    mock.onPost(GRAPHQL).reply((cfg) => {
      const req = graphqlBody(cfg);
      if (req.query.includes('contributionCalendar')) {
        return [
          200,
          {
            data: null,
            errors: [{ message: 'Some test GraphQL error' }],
          } satisfies GraphQLErrorBody,
        ];
      }
      return [200, req.query.includes('totalCommitContributions') ? data_stats : data_repo];
    });

    await expect(fetchStatsWith({ include_contributions: true })).rejects.toThrow(
      'Some test GraphQL error',
    );
  });

  it('should throw a generic error when the contributions query returns an error without a message', async () => {
    mock.onPost(GRAPHQL).reply((cfg) => {
      const req = graphqlBody(cfg);
      if (req.query.includes('contributionCalendar')) {
        return [200, { data: null, errors: [{ type: 'SOME_ERROR' }] } satisfies GraphQLErrorBody];
      }
      return [200, req.query.includes('totalCommitContributions') ? data_stats : data_repo];
    });

    await expect(fetchStatsWith({ include_contributions: true })).rejects.toMatchObject({
      reason: 'graphql_failed',
      message:
        'Something went wrong while trying to retrieve the contributions data using the GraphQL API.',
    });
  });

  it("should return correct data when user don't have any pull requests", async () => {
    mock.onPost(GRAPHQL).reply(200, data_without_pull_requests);
    const stats = await fetchStatsWith({ include_merged_pull_requests: true });
    expect(stats).toStrictEqual(expectedStats({ totalPRs: 0 }, { prs: 0 }));
  });

  it('should include own repos in contributed-to count when include_own_repos is true', async () => {
    const statsWithout = await fetchStats({ username: 'anuraghazra' }, config);
    expect(statsWithout.contributedTo).toBe(61);

    const statsWith = await fetchStatsWith({
      include_own_repos: true,
    });
    expect(statsWith.contributedTo).toBe(75);
  });

  it('should leave the excluded repositories out of the all-time count, the host’s included', async () => {
    config = config.with({ excludeRepositories: ['org/repo2'] });

    const stats = await fetchStatsWith({
      include_all_time_contribs: true,
      exclude_repo: ['repo4'],
    });

    // org/repo1 alone is left of the three
    expect(stats.allTimeContributedTo).toBe(1);
  });

  it('should fetch all-time repos contributed to when include_all_time_contribs is true', async () => {
    const stats = await fetchStatsWith({ include_all_time_contribs: true });

    // org/repo1, org/repo2 and org/repo4; both anuraghazra/* repos are filtered out
    expect(stats.allTimeContributedTo).toBe(3);
  });

  it.each([
    [false, 2],
    [true, 3],
  ])(
    'should count a private repository in the all-time count only for a host that includes them (%s)',
    async (includePrivateRepositories, count) => {
      const body: GraphQLBody<ReposContributedToQuery> = {
        data: {
          user: {
            range_0: {
              commitContributionsByRepository: [
                contributed('org/repo1', false),
                contributed('org/repo2', false),
                contributed('org/secret', true),
              ],
              issueContributionsByRepository: [],
              pullRequestContributionsByRepository: [],
            },
            range_1: {
              commitContributionsByRepository: [],
              issueContributionsByRepository: [],
              pullRequestContributionsByRepository: [],
            },
          },
        },
      };
      mock.reset();
      mock
        .onPost(GRAPHQL)
        .reply((request) => [
          200,
          graphqlBody(request).query.includes('userReposContributedTo') ? body : data_stats,
        ]);
      config = baseConfig.with({ includePrivateRepositories });

      const stats = await fetchStatsWith({ include_all_time_contribs: true });

      expect(stats.allTimeContributedTo).toBe(count);
    },
  );

  it.each([
    [false, 'PUBLIC'],
    [true, null],
  ])(
    'should list private repositories on every page of stars only for a host that includes them (%s)',
    async (includePrivateRepositories, privacy) => {
      config = baseConfig.with({ fetchMultiPageStars: Infinity, includePrivateRepositories });

      await fetchStats({ username: 'anuraghazra' }, config);

      const asked = mock.history.post.map((request) => graphqlBody(request));
      expect(asked.length).toBeGreaterThan(1);
      expect(asked.map(({ variables }) => variables['privacy'])).toStrictEqual(
        asked.map(() => privacy),
      );
      expect(asked.every(({ query }) => query.includes('privacy: $privacy'))).toBe(true);
    },
  );

  it('should include own repos in all-time contributed-to count when include_own_repos is true', async () => {
    const stats = await fetchStatsWith({
      include_all_time_contribs: true,
      include_own_repos: true,
    });

    expect(stats.allTimeContributedTo).toBe(5);
  });

  it.each([
    { contribsIncludeOwnRepos: false, shouldSelect: false },
    { contribsIncludeOwnRepos: true, shouldSelect: true },
  ])(
    'should select repositoryContributions only when own repos are wanted (own repos: $contribsIncludeOwnRepos)',
    async ({ contribsIncludeOwnRepos, shouldSelect }) => {
      let contributedToQuery = '';

      mock.reset();
      mock.onPost(GRAPHQL).reply((cfg) => {
        const req = graphqlBody(cfg);
        if (req.query.includes('userReposContributedTo')) {
          contributedToQuery = req.query;
          return [200, data_repos_contributed_to];
        }
        return [200, data_stats];
      });

      await fetchStatsWith({
        include_all_time_contribs: true,
        include_own_repos: contribsIncludeOwnRepos,
      });

      // an @include(if: false) field would still count toward the node cost
      expect(contributedToQuery.includes('repositoryContributions')).toBe(shouldSelect);
    },
  );

  it('should split saturated ranges until 1-day', async () => {
    const saturatedRange: RangeContributionsByRepoFragment = {
      commitContributionsByRepository: Array.from({ length: 100 }, (_, i) => ({
        repository: { nameWithOwner: `org/repo${i}`, isPrivate: false },
        contributions: { totalCount: 1 },
      })),
      issueContributionsByRepository: [],
      pullRequestContributionsByRepository: [],
      repositoryContributions: { nodes: [] },
    };

    let requestCount = 0;

    mock.reset();
    mock.onPost(GRAPHQL).reply((cfg) => {
      requestCount += 1;
      const req = graphqlBody(cfg);

      if (req.query.includes('userReposContributedTo')) {
        const rangeCount = (req.query.match(/range_\d+:/g) ?? []).length;
        const ranges: QueryUser<ReposContributedToQuery> = {};
        for (let i = 0; i < rangeCount; i += 1) {
          ranges[`range_${i}`] = saturatedRange;
        }
        return [200, { data: { user: ranges } } satisfies GraphQLBody<ReposContributedToQuery>];
      }
      return [200, data_stats];
    });

    const stats = await fetchStatsWith({ include_all_time_contribs: true });

    expect(stats.allTimeContributedTo).toBe(100);
    // rounds past MAX_RANGES_PER_REQUEST ranges take more than one request each
    expect(requestCount).toBe(12);
  });
});

describe('the stats endpoint', () => {
  it.each([
    { show: 'prs_reviewed', searches: 1 },
    { show: undefined, searches: 0 },
  ])(
    'searches for reviewed PRs only when it draws them (show $show)',
    async ({ show, searches }) => {
      mock
        .onGet(/^https:\/\/api\.github\.com\/search\/issues/)
        .reply(200, { total_count: 3 } satisfies SearchBody);

      const result = await statsApi({ username: 'anuraghazra', show }, config);

      expect(result.status).toBe('success');
      expect(mock.history.get.filter(({ url }) => url.includes('reviewed-by:'))).toHaveLength(
        searches,
      );
    },
  );
});
