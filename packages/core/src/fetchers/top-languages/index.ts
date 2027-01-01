import type { CardConfig } from '../../common/config.ts';
import { affiliationsOrOwner } from '../../common/constants.ts';
import { CardError, fromGraphQL } from '../../common/error.ts';
import { createGraphQLFetcher } from '../../common/http.ts';
import type { GraphQLResponse } from '../../common/http.ts';
import { excludes, listedPrivacy } from '../../common/ops.ts';
import { retryer } from '../../common/retryer.ts';
import type { RepositoryAffiliation } from '../../graphql/generated/common.ts';
import { TopLanguagesDocument } from '../../graphql/generated/top-languages.ts';
import type { TopLanguagesQuery } from '../../graphql/generated/top-languages.ts';

import { withNotebooksRecounted } from './jupyter.ts';
import type { NOTEBOOK_COUNTS, RepositoryLanguages } from './jupyter.ts';
import type { Lang, TopLangData } from './types.ts';

const fetcher = createGraphQLFetcher(TopLanguagesDocument);

/** Pages of 100, GitHub's most per request: the card counts the 1000 most recently pushed. */
const MAX_PAGES = 10;

/** @returns Whether a repository was last pushed to before `from`; one never pushed to was not. */
const isPushedBefore = (pushedAt: string | null | undefined, from: Date | undefined): boolean => {
  if (!pushedAt || from === undefined) {
    return false;
  }
  return new Date(pushedAt) < from;
};

/** @returns Whether a repository's last push is in the range, both ends inclusive. */
const isPushedWithin =
  (from: Date | undefined, to: Date | undefined) =>
  (pushedAt: string | null): boolean => {
    if (from === undefined && to === undefined) {
      return true;
    }
    // never pushed to, so in no range
    if (pushedAt === null) {
      return false;
    }
    return !isPushedBefore(pushedAt, from) && (to === undefined || new Date(pushedAt) <= to);
  };

/**
 * Fetch top languages for a given username.
 *
 * @returns Top languages data.
 */
const fetchTopLanguages = async (
  {
    username,
    exclude_repo = [],
    size_weight = 1,
    count_weight = 0,
    ownerAffiliations = [],
    notebooks,
    pushed_from,
    pushed_to,
  }: {
    username: string | undefined;
    exclude_repo?: Array<string>;
    size_weight?: number | undefined;
    count_weight?: number | undefined;
    /** Empty counts the user's own repositories alone. */
    ownerAffiliations?: Array<RepositoryAffiliation>;
    /** `code` recounts each repository's notebooks by the language of their code cells. */
    notebooks?: (typeof NOTEBOOK_COUNTS)[number] | undefined;
    /** Only repositories last pushed to at this instant or later. */
    pushed_from?: Date | undefined;
    /** Only repositories last pushed to at this instant or earlier. */
    pushed_to?: Date | undefined;
  },
  config: CardConfig,
): Promise<TopLangData> => {
  if (!username) {
    throw CardError.because('missing_param', { params: ['username'] });
  }
  const affiliations = affiliationsOrOwner(ownerAffiliations);

  const isExcluded = excludes([...exclude_repo, ...config.excludeRepositories]);
  const isInRange = isPushedWithin(pushed_from, pushed_to);
  const repoEdges: Array<RepositoryLanguages> = [];
  let after: string | null = null;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    // annotated: the cursor fed back in reads as circular
    const res: GraphQLResponse<TopLanguagesQuery> = await retryer(
      fetcher,
      {
        login: username,
        ownerAffiliations: affiliations,
        privacy: listedPrivacy(config),
        after,
      },
      config,
    );
    if (res.data.errors) {
      throw fromGraphQL(res.data.errors, res.statusText, 'language data', config.logger);
    }

    const repositories = res.data.data.user?.repositories;
    const nodes = repositories?.nodes ?? [];
    for (const node of nodes) {
      if (node && isInRange(node.pushedAt) && !isExcluded(node.nameWithOwner)) {
        repoEdges.push({
          nameWithOwner: node.nameWithOwner,
          edges: (node.languages?.edges ?? []).filter((edge) => edge !== null),
        });
      }
    }
    // the most recently pushed come first, so every later page is older still
    const isPastRange = nodes.some((node) => isPushedBefore(node?.pushedAt, pushed_from));
    if (!repositories?.pageInfo.hasNextPage || isPastRange) {
      break;
    }
    after = repositories.pageInfo.endCursor;
  }

  const repositories =
    notebooks === 'code' ? await withNotebooksRecounted(repoEdges, config) : repoEdges;

  const languageEdges = repositories.toReversed().flatMap(({ edges }) => edges);

  // accumulate bytes and repo count per language, each read back off the language's own entry
  const languageMap: Record<string, Omit<Lang, 'size'>> = {};
  for (const edge of languageEdges) {
    const existing = languageMap[edge.node.name];
    languageMap[edge.node.name] = {
      name: edge.node.name,
      color: edge.node.color,
      bytes: edge.size + (existing?.bytes ?? 0),
      count: (existing?.count ?? 0) + 1,
    };
  }

  const langs = Object.values(languageMap).map((lang) => ({
    ...lang,
    size: lang.bytes ** size_weight * lang.count ** count_weight,
  }));
  return Object.fromEntries(
    langs.toSorted((a, b) => b.size - a.size).map((lang) => [lang.name, lang]),
  );
};

export { fetchTopLanguages };
