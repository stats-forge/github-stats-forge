import { screen } from '@testing-library/dom';
import { beforeEach, describe, expect, it } from 'vitest';

import { contributedTo } from '../src/api/contributed-to.ts';
import { CardConfig } from '../src/common/config.ts';
import { fetchContributedTo } from '../src/fetchers/contributed-to/index.ts';
import type { UserContributionYearsQuery } from '../src/graphql/generated/contributed-to.ts';
import type { ReposContributedToQuery } from '../src/graphql/reposContributedToDocument.ts';

import { draw, exactly } from './_card.ts';
import { testLogger } from './_config.ts';
import { FetchMock, GRAPHQL, graphqlBody } from './_fetch-mock.ts';
import type { GraphQLBody, GraphQLErrorBody } from './_fetch-mock.ts';

const years: GraphQLBody<UserContributionYearsQuery> = {
  data: {
    user: {
      login: 'AnuragHazra',
      contributionsCollection: { contributionYears: [2024, 2022] },
    },
  },
};

/**
 * `range_0` is 2022 and `range_1` is 2024, in the order the years are sorted into.
 * `org/repo1` appears in both, so it exercises the merge; `AnuragHazra/own` is the user's own.
 */
const repos: GraphQLBody<ReposContributedToQuery> = {
  data: {
    user: {
      range_0: {
        commitContributionsByRepository: [
          {
            repository: { nameWithOwner: 'org/repo1', isPrivate: false },
            contributions: { totalCount: 10 },
          },
        ],
        issueContributionsByRepository: [
          {
            repository: { nameWithOwner: 'other/repo2', isPrivate: false },
            contributions: { totalCount: 40 },
          },
        ],
        pullRequestContributionsByRepository: [],
      },
      range_1: {
        commitContributionsByRepository: [
          {
            repository: { nameWithOwner: 'org/repo1', isPrivate: false },
            contributions: { totalCount: 25 },
          },
          {
            repository: { nameWithOwner: 'AnuragHazra/own', isPrivate: false },
            contributions: { totalCount: 99 },
          },
        ],
        issueContributionsByRepository: [],
        pullRequestContributionsByRepository: [],
      },
    },
  },
};

const mock = new FetchMock();
const config = new CardConfig({
  pats: [{ name: 'PAT_1', value: 'dummyPAT1' }],
  fetch: mock.fetch,
  logger: testLogger,
});

/** Answers the years query first, then every range query. */
const mockGraphQL = (): void => {
  mock.onPost(GRAPHQL).reply((request) => {
    const { query } = graphqlBody(request);
    return [200, query.includes('userContributionYears') ? years : repos];
  });
};

/**
 * Answers the years query, then every range query with one contribution per range —
 * so the total is the same however the ranges were chunked — after `failures` have been served.
 *
 * @returns How many range queries were sent.
 */
const mockRangesAfter = (failures: Array<[number, GraphQLErrorBody?]>): (() => number) => {
  let rangeQueries = 0;
  mock.reset();
  mock.onPost(GRAPHQL).reply((request) => {
    const { query } = graphqlBody(request);
    if (!query.includes('userReposContributedTo')) {
      return [200, years];
    }

    const failure = failures[rangeQueries];
    rangeQueries += 1;
    if (failure) {
      return failure;
    }

    const ranges: NonNullable<ReposContributedToQuery['user']> = {};
    for (let i = 0; i < (query.match(/range_\d+:/g) ?? []).length; i += 1) {
      ranges[`range_${i}`] = {
        commitContributionsByRepository: [
          {
            repository: { nameWithOwner: 'org/repo1', isPrivate: false },
            contributions: { totalCount: 1 },
          },
        ],
        issueContributionsByRepository: [],
        pullRequestContributionsByRepository: [],
      };
    }
    return [200, { data: { user: ranges } } satisfies GraphQLBody<ReposContributedToQuery>];
  });
  return () => rangeQueries;
};

describe('test fetchContributedTo', () => {
  beforeEach(() => {
    mock.reset();
    mockGraphQL();
  });

  it('should rank repositories by their contributions, most first', async () => {
    const data = await fetchContributedTo({ username: 'anuraghazra' }, config);

    expect(data.repos.map((repo) => repo.nameWithOwner)).toStrictEqual([
      'other/repo2',
      'org/repo1',
    ]);
    // 10 in 2022 plus 25 in 2024
    expect(data.repos[1]?.contributions).toBe(35);
  });

  it('should collect the years a repository was contributed to, ascending', async () => {
    const data = await fetchContributedTo({ username: 'anuraghazra' }, config);

    expect(data.repos[1]?.years).toStrictEqual([2022, 2024]);
    expect(data.years).toStrictEqual([2022, 2024]);
  });

  it('should leave the user their own repositories out by default', async () => {
    const data = await fetchContributedTo({ username: 'anuraghazra' }, config);

    expect(data.repos.map((repo) => repo.nameWithOwner)).not.toContain('AnuragHazra/own');
    expect(data.totalRepos).toBe(2);
  });

  it('should keep them when asked, matching GitHub casing rather than the query param', async () => {
    const data = await fetchContributedTo(
      { username: 'anuraghazra', include_own_repos: true },
      config,
    );

    expect(data.repos[0]?.nameWithOwner).toBe('AnuragHazra/own');
    expect(data.totalRepos).toBe(3);
  });

  it('should count every repository found, not just the ranked slice', async () => {
    const data = await fetchContributedTo({ username: 'anuraghazra', repos_count: 1 }, config);

    expect(data.repos).toHaveLength(1);
    expect(data.totalRepos).toBe(2);
  });

  it('should fall back to the default count when the param did not parse', async () => {
    const data = await fetchContributedTo(
      { username: 'anuraghazra', repos_count: Number.NaN },
      config,
    );

    expect(data.repos).toHaveLength(2);
  });

  it('should walk only the contribution years the range covers', async () => {
    const data = await fetchContributedTo(
      {
        username: 'anuraghazra',
        from: new Date(Date.UTC(2022, 0, 1)),
        to: new Date(Date.UTC(2022, 11, 31)),
      },
      config,
    );

    expect(data.years).toStrictEqual([2022]);
    // 2024's 25 commits are outside the range, so only 2022's 10 are counted
    expect(data.repos.map((repo) => repo.nameWithOwner)).toStrictEqual([
      'other/repo2',
      'org/repo1',
    ]);
    expect(data.repos[1]).toMatchObject({ contributions: 10, years: [2022] });
  });

  it('should draw nothing, and ask for no range, when the range covers no contribution year', async () => {
    const data = await fetchContributedTo(
      {
        username: 'anuraghazra',
        from: new Date(Date.UTC(2024, 0, 1)),
        to: new Date(Date.UTC(2022, 11, 31)),
      },
      config,
    );

    expect(data.years).toStrictEqual([]);
    expect(data.repos).toStrictEqual([]);
    expect(data.totalRepos).toBe(0);
    // only the contribution years query was sent
    expect(mock.history.post).toHaveLength(1);
  });

  it.each([
    ['leave out a private repository the token can read', false, ['org/repo1']],
    ['list a private repository when the host includes them', true, ['org/secret', 'org/repo1']],
  ])('should %s', async (_case, includePrivateRepositories, names) => {
    mock.reset();
    mock.onPost(GRAPHQL).reply((request) => {
      if (graphqlBody(request).query.includes('userContributionYears')) {
        return [200, years];
      }
      const body: GraphQLBody<ReposContributedToQuery> = {
        data: {
          user: {
            range_0: {
              commitContributionsByRepository: [
                {
                  repository: { nameWithOwner: 'org/secret', isPrivate: true },
                  contributions: { totalCount: 90 },
                },
                {
                  repository: { nameWithOwner: 'org/repo1', isPrivate: false },
                  contributions: { totalCount: 10 },
                },
              ],
              issueContributionsByRepository: [],
              pullRequestContributionsByRepository: [],
            },
          },
        },
      };
      return [200, body];
    });

    const data = await fetchContributedTo(
      { username: 'anuraghazra', to: new Date(Date.UTC(2022, 11, 31)) },
      config.with({ includePrivateRepositories }),
    );

    expect(data.repos.map((repo) => repo.nameWithOwner)).toStrictEqual(names);
    expect(data.totalRepos).toBe(names.length);
  });

  it('should exclude a repository named in full, and stop counting it in the total', async () => {
    const data = await fetchContributedTo(
      { username: 'anuraghazra', exclude_repo: ['other/repo2'] },
      config,
    );

    expect(data.repos.map((repo) => repo.nameWithOwner)).toStrictEqual(['org/repo1']);
    expect(data.totalRepos).toBe(1);
  });

  it('should exclude one named without its owner, whatever the casing', async () => {
    const data = await fetchContributedTo(
      { username: 'anuraghazra', exclude_repo: ['REPO2'] },
      config,
    );

    expect(data.repos.map((repo) => repo.nameWithOwner)).toStrictEqual(['org/repo1']);
  });

  it("should honour the deployment's own exclusions alongside the query's", async () => {
    const excludingConfig = new CardConfig({
      pats: [{ name: 'PAT_1', value: 'dummyPAT1' }],
      excludeRepositories: ['repo1'],
      fetch: mock.fetch,
    });

    const data = await fetchContributedTo(
      { username: 'anuraghazra', exclude_repo: ['other/repo2'] },
      excludingConfig,
    );

    expect(data.repos).toStrictEqual([]);
    expect(data.totalRepos).toBe(0);
  });

  it('should halve the request after GitHub refuses it for its size', async () => {
    const rangeQueries = mockRangesAfter([
      [200, { errors: [{ type: 'RESOURCE_LIMITS_EXCEEDED', message: 'Query is too complex.' }] }],
    ]);

    const data = await fetchContributedTo({ username: 'anuraghazra' }, config);

    // both years answered one at a time after the refusal, so neither is lost nor counted twice
    expect(rangeQueries()).toBe(3);
    expect(data.repos[0]).toMatchObject({ nameWithOwner: 'org/repo1', contributions: 2 });
  });

  it('should halve the request after a gateway timeout', async () => {
    const rangeQueries = mockRangesAfter([[504]]);

    const data = await fetchContributedTo({ username: 'anuraghazra' }, config);

    expect(rangeQueries()).toBe(3);
    expect(data.repos[0]).toMatchObject({ contributions: 2 });
  });

  it('should retry an empty response rather than reading through it', async () => {
    // an empty body parses as text, so the envelope is a string the walk must not index into
    const rangeQueries = mockRangesAfter([[200], [200]]);

    const data = await fetchContributedTo({ username: 'anuraghazra' }, config);

    // the two empty bodies, then the request that answered both ranges at once
    expect(rangeQueries()).toBe(3);
    expect(data.repos[0]).toMatchObject({ contributions: 2 });
  });

  it('should give up after four empty responses', async () => {
    const rangeQueries = mockRangesAfter([[200], [200], [200], [200]]);

    await expect(fetchContributedTo({ username: 'anuraghazra' }, config)).rejects.toThrow(
      'repository contributions data',
    );
    expect(rangeQueries()).toBe(4);
  });

  it('should report a refusal it cannot shrink any further', async () => {
    const rangeQueries = mockRangesAfter(
      Array.from({ length: 4 }, () => [
        200,
        { errors: [{ type: 'RESOURCE_LIMITS_EXCEEDED', message: 'Query is too complex.' }] },
      ]),
    );

    await expect(fetchContributedTo({ username: 'anuraghazra' }, config)).rejects.toThrow(
      'Query is too complex.',
    );
    // the pair, then a single range it cannot halve
    expect(rangeQueries()).toBe(2);
  });

  it('should report a missing username as a missing param', async () => {
    await expect(fetchContributedTo({ username: undefined }, config)).rejects.toThrow(
      'Missing params',
    );
  });

  it('should report an unknown user as not found', async () => {
    mock.reset();
    mock.onPost(GRAPHQL).reply(200, {
      data: { user: null },
      errors: [
        { type: 'NOT_FOUND', message: "Could not resolve to a User with the login of 'x'." },
      ],
    } satisfies GraphQLBody<UserContributionYearsQuery>);

    await expect(fetchContributedTo({ username: 'x' }, config)).rejects.toThrow(
      'Could not resolve to a User',
    );
  });
});

describe('the contributed-to endpoint', () => {
  beforeEach(() => {
    mock.reset();
    mockGraphQL();
  });

  it('hands the fetcher and the card their own params', async () => {
    const result = await contributedTo(
      { username: 'anuraghazra', exclude_repo: 'other/repo2', hide_years: 'true', title: 'Mine' },
      config,
    );

    expect(result.status).toBe('success');
    draw(result.content);
    // exclude_repo reaches the fetcher; hide_years and title reach the card
    const names = screen.getAllByTestId('repo-name');
    expect(names).toHaveLength(1);
    expect(names[0]).toHaveTextContent(exactly('org/repo1'));
    expect(screen.queryByTestId('year-strip')).not.toBeInTheDocument();
    expect(document.querySelector('.header')).toHaveTextContent(exactly('Mine'));
  });
});
