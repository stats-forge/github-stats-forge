import { afterEach, describe, expect, it } from 'vitest';

import { topLangs } from '../src/api/top-langs.ts';
import { fetchTopLanguages } from '../src/fetchers/top-languages/index.ts';
import type { TopLanguagesQuery } from '../src/graphql/generated/top-languages.ts';

import { testConfig, testLogger } from './_config.ts';
import { FetchMock, GRAPHQL, graphqlBody } from './_fetch-mock.ts';
import type { GraphQLBody, GraphQLErrorBody } from './_fetch-mock.ts';
import { approxNumber } from './utils.ts';

const mock = new FetchMock();
const config = testConfig.with({ fetch: mock.fetch });

afterEach(() => {
  mock.reset();
});

// The languages interleave, so a count taken from anything but the language's own entry is wrong.
const data_langs: GraphQLBody<TopLanguagesQuery> = {
  data: {
    user: {
      repositories: {
        pageInfo: { hasNextPage: false, endCursor: null },
        nodes: [
          {
            nameWithOwner: 'anuraghazra/test-repo-1',
            pushedAt: '2026-01-01T00:00:00Z',
            languages: {
              edges: [{ size: 100, node: { color: '#0f0', name: 'HTML' } }],
            },
          },
          {
            nameWithOwner: 'anuraghazra/test-repo-2',
            pushedAt: '2026-01-01T00:00:00Z',
            languages: {
              edges: [{ size: 100, node: { color: '#0ff', name: 'javascript' } }],
            },
          },
          {
            nameWithOwner: 'anuraghazra/test-repo-3',
            pushedAt: '2026-01-01T00:00:00Z',
            languages: {
              edges: [{ size: 100, node: { color: '#0f0', name: 'HTML' } }],
            },
          },
          {
            nameWithOwner: 'anuraghazra/test-repo-4',
            pushedAt: '2026-01-01T00:00:00Z',
            languages: {
              edges: [{ size: 100, node: { color: '#0ff', name: 'javascript' } }],
            },
          },
        ],
      },
    },
  },
};

const error: GraphQLErrorBody = {
  errors: [
    {
      type: 'NOT_FOUND',
      path: ['user'],
      message: "Could not resolve to a User with the login of 'noname'.",
    },
  ],
};

/** One page of one repository written in `lang`, the last when `endCursor` is `null`. */
const repoPage = (
  lang: string,
  endCursor: string | null,
  pushedAt: string | null = '2026-01-01T00:00:00Z',
): GraphQLBody<TopLanguagesQuery> => ({
  data: {
    user: {
      repositories: {
        pageInfo: { hasNextPage: endCursor !== null, endCursor },
        nodes: [
          {
            nameWithOwner: `anuraghazra/${lang}`,
            pushedAt,
            languages: { edges: [{ size: 100, node: { color: '#000', name: lang } }] },
          },
        ],
      },
    },
  },
});

/** Three pages, the most recently pushed first. */
const replyInThreePages = (): void => {
  mock.onPost(GRAPHQL).replyOnce(200, repoPage('Rust', 'c1', '2025-06-01T00:00:00Z'));
  mock.onPost(GRAPHQL).replyOnce(200, repoPage('Go', 'c2', '2024-12-31T23:59:59Z'));
  mock.onPost(GRAPHQL).replyOnce(200, repoPage('PHP', null, '2015-01-01T00:00:00Z'));
};

describe('FetchTopLanguages', () => {
  it('follows the cursor to count every page of repositories', async () => {
    mock.onPost(GRAPHQL).replyOnce(200, repoPage('Rust', 'c1'));
    mock.onPost(GRAPHQL).replyOnce(200, repoPage('Go', null));

    const langs = await fetchTopLanguages({ username: 'anuraghazra' }, config);

    expect(Object.keys(langs).toSorted()).toStrictEqual(['Go', 'Rust']);
    expect(
      mock.history.post.map((request) => graphqlBody(request).variables['after']),
    ).toStrictEqual([null, 'c1']);
  });

  it.each([
    [false, 'PUBLIC'],
    [true, null],
  ])(
    'lists private repositories only for a host that includes them (%s)',
    async (includePrivateRepositories, privacy) => {
      mock.onPost(GRAPHQL).replyOnce(200, repoPage('Rust', 'c1'));
      mock.onPost(GRAPHQL).replyOnce(200, repoPage('Go', null));

      await fetchTopLanguages(
        { username: 'anuraghazra' },
        config.with({ includePrivateRepositories }),
      );

      const asked = mock.history.post.map((request) => graphqlBody(request));
      expect(asked.map(({ variables }) => variables['privacy'])).toStrictEqual([privacy, privacy]);
      expect(asked[0]?.query).toContain('privacy: $privacy');
    },
  );

  it('stops after ten pages, the 1000 most recently pushed', async () => {
    mock.onPost(GRAPHQL).reply(200, repoPage('Rust', 'more'));

    await fetchTopLanguages({ username: 'anuraghazra' }, config);

    expect(mock.history.post).toHaveLength(10);
  });

  it('asks for the most recently pushed repositories, not the oldest', async () => {
    mock.onPost(GRAPHQL).reply(200, data_langs);

    await fetchTopLanguages({ username: 'anuraghazra' }, config);

    expect(graphqlBody(mock.history.post[0]).query).toMatch(
      /repositories\([^)]*orderBy: \{ field: PUSHED_AT, direction: DESC \}/,
    );
  });

  describe('given a range of last pushes', () => {
    const start = new Date('2024-12-31T23:59:59Z');

    it.each([
      [{ pushed_from: start }, ['Go', 'Rust']],
      [{ pushed_to: start }, ['Go', 'PHP']],
      [{ pushed_from: start, pushed_to: start }, ['Go']],
    ])('counts only the repositories in %j, both ends included', async (range, expected) => {
      replyInThreePages();

      const langs = await fetchTopLanguages({ username: 'anuraghazra', ...range }, config);

      expect(Object.keys(langs).toSorted()).toStrictEqual(expected);
    });

    it('is asked for through the api, a year covering the whole of it', async () => {
      replyInThreePages();

      const { content } = await topLangs(
        { username: 'anuraghazra', pushed_from: '2024', pushed_to: '2024' },
        config,
      );

      expect(content).toContain('>Go<');
      expect(content).not.toContain('>Rust<');
      expect(content).not.toContain('>PHP<');
    });

    it('asks for no page past the range', async () => {
      mock.onPost(GRAPHQL).replyOnce(200, repoPage('Rust', 'c1', '2025-06-01T00:00:00Z'));
      mock.onPost(GRAPHQL).reply(200, repoPage('PHP', 'more', '2015-01-01T00:00:00Z'));

      await fetchTopLanguages({ username: 'anuraghazra', pushed_from: start }, config);

      expect(mock.history.post).toHaveLength(2);
    });

    it('keeps paging past an excluded repository and one never pushed to', async () => {
      mock.onPost(GRAPHQL).replyOnce(200, repoPage('Never', 'c1', null));
      mock.onPost(GRAPHQL).replyOnce(200, repoPage('Hidden', 'c2', '2025-06-01T00:00:00Z'));
      mock.onPost(GRAPHQL).replyOnce(200, repoPage('Go', null, '2025-05-01T00:00:00Z'));

      const langs = await fetchTopLanguages(
        { username: 'anuraghazra', pushed_from: start, exclude_repo: ['Hidden'] },
        config,
      );

      expect(Object.keys(langs)).toStrictEqual(['Go']);
    });

    it('asks for no page past an excluded repository older than the range', async () => {
      mock.onPost(GRAPHQL).reply(200, repoPage('Old', 'more', '2015-01-01T00:00:00Z'));

      await fetchTopLanguages(
        { username: 'anuraghazra', pushed_from: start, exclude_repo: ['Old'] },
        config,
      );

      expect(mock.history.post).toHaveLength(1);
    });
  });

  it('counts a repository never pushed to when given no range', async () => {
    mock.onPost(GRAPHQL).reply(200, repoPage('Rust', null, null));

    const langs = await fetchTopLanguages({ username: 'anuraghazra' }, config);

    expect(Object.keys(langs)).toStrictEqual(['Rust']);
  });

  it('should fetch correct language data while using the new calculation', async () => {
    mock.onPost(GRAPHQL).reply(200, data_langs);

    const repo = await fetchTopLanguages(
      { username: 'anuraghazra', size_weight: 0.5, count_weight: 0.5 },
      config,
    );
    expect(repo).toStrictEqual({
      HTML: {
        color: '#0f0',
        bytes: 200,
        count: 2,
        name: 'HTML',
        size: approxNumber(20),
      },
      javascript: {
        color: '#0ff',
        bytes: 200,
        count: 2,
        name: 'javascript',
        size: approxNumber(20),
      },
    });
  });

  it.each(['test-repo-1', 'Anuraghazra/TEST-repo-1'])(
    'should fetch correct language data while excluding the repository named %j',
    async (entry) => {
      mock.onPost(GRAPHQL).reply(200, data_langs);

      const repo = await fetchTopLanguages(
        { username: 'anuraghazra', exclude_repo: [entry] },
        config,
      );
      expect(repo).toStrictEqual({
        HTML: {
          color: '#0f0',
          bytes: 100,
          count: 1,
          name: 'HTML',
          size: 100,
        },
        javascript: {
          color: '#0ff',
          bytes: 200,
          count: 2,
          name: 'javascript',
          size: 200,
        },
      });
    },
  );

  it('should fetch correct language data while using the old calculation', async () => {
    mock.onPost(GRAPHQL).reply(200, data_langs);

    const repo = await fetchTopLanguages(
      { username: 'anuraghazra', size_weight: 1, count_weight: 0 },
      config,
    );
    expect(repo).toStrictEqual({
      HTML: {
        color: '#0f0',
        bytes: 200,
        count: 2,
        name: 'HTML',
        size: 200,
      },
      javascript: {
        color: '#0ff',
        bytes: 200,
        count: 2,
        name: 'javascript',
        size: 200,
      },
    });
  });

  it('should rank languages by the number of repositories they appear in', async () => {
    mock.onPost(GRAPHQL).reply(200, data_langs);

    const repo = await fetchTopLanguages(
      { username: 'anuraghazra', size_weight: 0, count_weight: 1 },
      config,
    );
    expect(repo).toStrictEqual({
      HTML: {
        color: '#0f0',
        bytes: 200,
        count: 2,
        name: 'HTML',
        size: 2,
      },
      javascript: {
        color: '#0ff',
        bytes: 200,
        count: 2,
        name: 'javascript',
        size: 2,
      },
    });
  });

  it('should throw specific error when user not found', async () => {
    mock.onPost(GRAPHQL).reply(200, error);

    await expect(fetchTopLanguages({ username: 'anuraghazra' }, config)).rejects.toThrow(
      "Could not resolve to a User with the login of 'noname'.",
    );

    expect(testLogger.error).toHaveBeenCalledTimes(1);
  });

  it('should throw other errors with their message', async () => {
    mock.onPost(GRAPHQL).reply(200, {
      errors: [{ message: 'Some test GraphQL error' }],
    } satisfies GraphQLErrorBody);

    await expect(fetchTopLanguages({ username: 'anuraghazra' }, config)).rejects.toThrow(
      'Some test GraphQL error',
    );

    expect(testLogger.error).toHaveBeenCalledTimes(1);
  });

  it('should throw error with specific message when error does not contain message property', async () => {
    mock.onPost(GRAPHQL).reply(200, {
      errors: [{ type: 'TEST' }],
    } satisfies GraphQLErrorBody);

    await expect(fetchTopLanguages({ username: 'anuraghazra' }, config)).rejects.toMatchObject({
      reason: 'graphql_failed',
      message:
        'Something went wrong while trying to retrieve the language data using the GraphQL API.',
    });

    expect(testLogger.error).toHaveBeenCalledTimes(1);
  });
});
