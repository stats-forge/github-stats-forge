import { afterEach, describe, expect, it, vi } from 'vitest';

import { org as orgApi } from '../src/api/organization.ts';
import { CardError } from '../src/common/error.ts';
import { fetchOrganization } from '../src/fetchers/organization/index.ts';
import type {
  GetOrganizationQuery,
  OrgRepoInfoFragment,
} from '../src/graphql/generated/organization.ts';

import { testConfig, testLogger } from './_config.ts';
import { FetchMock, GRAPHQL, graphqlBody } from './_fetch-mock.ts';
import type { GraphQLBody, SearchBody } from './_fetch-mock.ts';

/**
 * One page of the repository walk, as GitHub answers it.
 *
 * @returns The response body.
 */
const page = ({
  repos,
  hasNextPage = false,
  endCursor = null,
  totalCount = repos.length,
  name = 'Vitest',
}: {
  repos: Array<OrgRepoInfoFragment>;
  hasNextPage?: boolean;
  endCursor?: string | null;
  totalCount?: number;
  name?: string | null;
}): GraphQLBody<GetOrganizationQuery> => ({
  data: {
    organization: {
      login: 'vitest-dev',
      name,
      description: 'A blazing fast unit test framework',
      createdAt: '2021-12-08T09:47:15Z',
      repositories: {
        totalCount,
        pageInfo: { hasNextPage, endCursor },
        nodes: repos,
      },
    },
  },
});

type Language = NonNullable<OrgRepoInfoFragment['primaryLanguage']>;

const PUBLIC_MEMBERS = 'https://api.github.com/orgs/vitest-dev/public_members?per_page=1';

/** @returns The `Link` header of a first page, naming the relations given. */
const linkTo = (relations: Record<string, number>): { link: string } => ({
  link: Object.entries(relations)
    .map(([rel, number]) => `<${PUBLIC_MEMBERS}&page=${String(number)}>; rel="${rel}"`)
    .join(', '),
});

const typescript: Language = { name: 'TypeScript', color: '#3178c6' };
const rust: Language = { name: 'Rust', color: '#dea584' };

/**
 * One repository of a page, with every count the fragment asks for.
 *
 * @returns The repository node.
 */
const repo = ({
  stars = 0,
  forks = 0,
  watchers = 0,
  issues = 0,
  prs = 0,
  releases = 0,
  commits = 0,
  language = typescript,
}: {
  stars?: number;
  forks?: number;
  watchers?: number;
  issues?: number;
  prs?: number;
  releases?: number;
  /** `null` for a repository with no history: an empty one, or a branch pointing at a tag. */
  commits?: number | null;
  language?: { name: string; color: string | null } | null;
} = {}): OrgRepoInfoFragment => ({
  stargazerCount: stars,
  forkCount: forks,
  primaryLanguage: language,
  watchers: { totalCount: watchers },
  issues: { totalCount: issues },
  pullRequests: { totalCount: prs },
  releases: { totalCount: releases },
  defaultBranchRef: commits === null ? null : { target: { history: { totalCount: commits } } },
});

const mock = new FetchMock();
const config = testConfig.with({ fetch: mock.fetch });

afterEach(() => {
  mock.reset();
  vi.restoreAllMocks();
});

describe(fetchOrganization, () => {
  it('sums every count over the repositories it saw', async () => {
    mock.onPost(GRAPHQL).reply(
      200,
      page({
        repos: [
          {
            stars: 17_069,
            forks: 1966,
            watchers: 80,
            issues: 300,
            prs: 70,
            releases: 800,
            commits: 12_000,
          },
          { stars: 923, forks: 121, watchers: 12, issues: 70, prs: 13, releases: 50, commits: 400 },
          {
            stars: 24,
            forks: 6,
            watchers: 3,
            issues: 6,
            prs: 1,
            releases: 6,
            commits: 10,
            language: rust,
          },
        ].map((fields) => repo(fields)),
        totalCount: 9,
      }),
    );

    await expect(
      fetchOrganization(
        { org: 'vitest-dev', include_releases: true, include_commits: true },
        config,
      ),
    ).resolves.toStrictEqual({
      login: 'vitest-dev',
      name: 'Vitest',
      description: 'A blazing fast unit test framework',
      createdAt: '2021-12-08T09:47:15Z',
      publicRepos: 9,
      totalStars: 18_016,
      totalForks: 2093,
      totalWatchers: 95,
      openIssues: 376,
      openPRs: 84,
      totalReleases: 856,
      totalCommits: 12_410,
      publicMembers: null,
      topLanguage: typescript,
      truncated: false,
    });
  });

  it('counts a repository with no default branch as no commits', async () => {
    mock
      .onPost(GRAPHQL)
      .reply(200, page({ repos: [repo({ commits: null }), repo({ commits: 12 })] }));

    await expect(
      fetchOrganization({ org: 'vitest-dev', include_commits: true }, config),
    ).resolves.toMatchObject({ totalCommits: 12 });
  });

  it('asks for neither releases nor commits unless told to count them', async () => {
    mock.onPost(GRAPHQL).reply(200, page({ repos: [repo({ stars: 3 })] }));

    const data = await fetchOrganization({ org: 'vitest-dev' }, config);

    expect(data.totalReleases).toBeNull();
    expect(data.totalCommits).toBeNull();
    expect(graphqlBody(mock.history.post[0]).variables).toMatchObject({
      first: 50,
      withReleases: false,
      withCommits: false,
    });
  });

  it('asks for smaller pages when it counts releases or commits', async () => {
    mock.onPost(GRAPHQL).reply(200, page({ repos: [repo({ releases: 2 })] }));

    await expect(
      fetchOrganization({ org: 'vitest-dev', include_releases: true }, config),
    ).resolves.toMatchObject({ totalReleases: 2, totalCommits: null });
    expect(graphqlBody(mock.history.post[0]).variables).toMatchObject({
      first: 10,
      withReleases: true,
      withCommits: false,
    });
  });

  it('follows the cursor while there are more repositories', async () => {
    mock
      .onPost(GRAPHQL)
      .replyOnce(
        200,
        page({
          repos: [repo({ stars: 100, forks: 10 })],
          hasNextPage: true,
          endCursor: 'cursor-1',
          totalCount: 2,
        }),
      )
      .onPost(GRAPHQL)
      .replyOnce(
        200,
        page({ repos: [repo({ stars: 5, forks: 1, language: rust })], totalCount: 2 }),
      );

    const data = await fetchOrganization({ org: 'vitest-dev' }, config);

    expect(data.totalStars).toBe(105);
    expect(data.totalForks).toBe(11);
    expect(data.truncated).toBe(false);
    expect(mock.history.post).toHaveLength(2);
    expect(mock.history.post[1]?.data).toContain('cursor-1');
  });

  it.each([
    ['500 repositories', {}, 50, 10],
    ['50 repositories when it counts commits', { include_commits: true }, 10, 5],
  ])(
    'reports totals as truncated when the walk stops at %s',
    async (_cap, flags, pageSize, requests) => {
      mock.onPost(GRAPHQL).reply(
        200,
        page({
          repos: Array.from({ length: pageSize }, () => repo({ stars: 10 })),
          hasNextPage: true,
          endCursor: 'cursor-n',
          totalCount: 900,
        }),
      );

      const data = await fetchOrganization({ org: 'vitest-dev', ...flags }, config);

      expect(data.truncated).toBe(true);
      expect(data.totalStars).toBe(10 * pageSize * requests);
      expect(mock.history.post).toHaveLength(requests);
    },
  );

  it('has no top language when no repository names one', async () => {
    mock.onPost(GRAPHQL).reply(200, page({ repos: [repo({ stars: 1, language: null })] }));

    await expect(fetchOrganization({ org: 'vitest-dev' }, config)).resolves.toMatchObject({
      topLanguage: null,
    });
  });

  it('falls back to the login when the organization has no display name', async () => {
    mock.onPost(GRAPHQL).reply(200, page({ repos: [], name: null }));

    await expect(fetchOrganization({ org: 'vitest-dev' }, config)).resolves.toMatchObject({
      name: 'vitest-dev',
    });
  });

  it.each<[string, Array<{ login: string }>, Record<string, string>, number]>([
    ['none', [], {}, 0],
    ['one', [{ login: 'a' }], {}, 1],
    ['thousands', [{ login: 'a' }], linkTo({ next: 2, last: 4321 }), 4321],
  ])('counts %s of the members anyone can see in one request', async (_, body, headers, count) => {
    mock.onPost(GRAPHQL).reply(200, page({ repos: [] }));
    mock.onGet(PUBLIC_MEMBERS).reply(200, body, headers);

    await expect(
      fetchOrganization({ org: 'Vitest-Dev', include_members: true }, config),
    ).resolves.toMatchObject({ publicMembers: count });
    expect(mock.history.get).toHaveLength(1);
  });

  it('fails rather than count one member when more follow and no last page is named', async () => {
    mock.onPost(GRAPHQL).reply(200, page({ repos: [] }));
    mock.onGet(PUBLIC_MEMBERS).reply(200, [{ login: 'a' }], linkTo({ next: 2 }));

    await expect(
      fetchOrganization({ org: 'vitest-dev', include_members: true }, config),
    ).rejects.toMatchObject({ reason: 'org_members_unavailable' });
  });

  it('fails rather than draw a member count GitHub did not give', async () => {
    mock.onPost(GRAPHQL).reply(200, page({ repos: [] }));
    mock.onGet(PUBLIC_MEMBERS).reply(404, { message: 'Not Found' } satisfies SearchBody);

    await expect(
      fetchOrganization({ org: 'vitest-dev', include_members: true }, config),
    ).rejects.toMatchObject({ code: 'upstream', reason: 'org_members_unavailable' });
    expect(testLogger.error).toHaveBeenCalledWith(expect.stringContaining('Not Found'));
  });

  it('rejects an organization the token is refused', async () => {
    mock.onPost(GRAPHQL).reply(200, {
      data: { organization: null },
      errors: [
        {
          type: 'FORBIDDEN',
          message: 'Resource not accessible by integration',
        },
      ],
    } satisfies GraphQLBody<GetOrganizationQuery>);

    await expect(fetchOrganization({ org: 'vitest-dev' }, config)).rejects.toMatchObject({
      code: 'upstream',
    });
  });

  it('rejects a login that resolves to a user rather than an organization', async () => {
    mock.onPost(GRAPHQL).reply(200, {
      data: { organization: null },
      errors: [
        {
          type: 'NOT_FOUND',
          message: "Could not resolve to an Organization with the login of 'marcalexiei'.",
        },
      ],
    } satisfies GraphQLBody<GetOrganizationQuery>);

    await expect(fetchOrganization({ org: 'marcalexiei' }, config)).rejects.toMatchObject({
      code: 'not_found',
      reason: 'org_not_found',
    });
  });

  it('rejects a malformed login before sending anything', async () => {
    await expect(fetchOrganization({ org: 'no_pe' }, config)).rejects.toBeInstanceOf(CardError);
    expect(mock.history.post).toHaveLength(0);
  });

  it('rejects a missing login', async () => {
    await expect(fetchOrganization({ org: undefined }, config)).rejects.toMatchObject({
      code: 'missing_param',
      param: 'org',
    });
  });
});

describe('the organization endpoint', () => {
  it.each([
    [undefined, undefined, 0],
    ['members', undefined, 1],
    ['members', 'members', 0],
  ])('counts members only when it draws them (show %s, hide %s)', async (show, hide, requests) => {
    mock.onPost(GRAPHQL).reply(200, page({ repos: [repo()] }));
    mock.onGet(PUBLIC_MEMBERS).reply(200, [{ login: 'a' }]);

    const result = await orgApi({ org: 'vitest-dev', show, hide }, config);

    expect(result.status).toBe('success');
    expect(mock.history.get).toHaveLength(requests);
  });

  it.each([
    { show: undefined, hide: undefined, withReleases: false, withCommits: false },
    { show: 'releases', hide: undefined, withReleases: true, withCommits: false },
    { show: 'commits', hide: undefined, withReleases: false, withCommits: true },
    { show: 'releases,commits', hide: 'releases', withReleases: false, withCommits: true },
  ])(
    'counts releases and commits only when it draws them (show $show, hide $hide)',
    async ({ show, hide, withReleases, withCommits }) => {
      mock.onPost(GRAPHQL).reply(200, page({ repos: [repo()] }));

      const result = await orgApi({ org: 'vitest-dev', show, hide }, config);

      expect(result.status).toBe('success');
      expect(graphqlBody(mock.history.post[0]).variables).toMatchObject({
        withReleases,
        withCommits,
      });
    },
  );
});
