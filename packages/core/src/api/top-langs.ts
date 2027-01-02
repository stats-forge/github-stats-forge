import {
  booleanParam,
  commonParams,
  enumListParam,
  enumParam,
  intParam,
  listParam,
  numberParam,
  safeListParam,
  titleParams,
} from '@stats-forge/card-kit';
import * as z from 'zod/mini';

import { renderTopLanguages } from '../cards/top-languages/index.ts';
import { OWNER_AFFILIATIONS } from '../common/constants.ts';
import { fetchTopLanguages } from '../fetchers/top-languages/index.ts';
import { NOTEBOOK_COUNTS } from '../fetchers/top-languages/jupyter.ts';

import { cardHandler } from './handler.ts';
import { fromParam, ORDERED_PUSHED_RANGE, toParam, usernameParam } from './params.ts';

/** What the top-languages endpoint accepts, on top of the shared color params. */
const topLangsQuerySchema = z
  .object({
    username: usernameParam,
    ...commonParams,
    ...titleParams,
    hide_langs: listParam,
    card_width: intParam({ px: true }),
    layout: enumParam(renderTopLanguages.OPTIONS.layout),
    langs_count: intParam(),
    exclude_repo: safeListParam,
    size_weight: numberParam(),
    count_weight: numberParam(),
    affiliation: enumListParam(OWNER_AFFILIATIONS),
    notebooks: enumParam(NOTEBOOK_COUNTS),
    pushed_from: fromParam,
    pushed_to: toParam,
    hide_progress: booleanParam,
    hide_values: booleanParam,
    value_format: enumParam(renderTopLanguages.OPTIONS.value_format),
  })
  .check(ORDERED_PUSHED_RANGE);

/**
 * Render the top languages card for a set of query params.
 *
 * @returns The rendered card, or a rendered error.
 */
const renderTopLangs = cardHandler(
  topLangsQuerySchema,
  { username: 'username' },
  async (params, theme, config) => {
    const {
      username,
      exclude_repo,
      size_weight,
      count_weight,
      affiliation,
      notebooks,
      pushed_from,
      pushed_to,
    } = params;
    const topLangs = await fetchTopLanguages(
      {
        username,
        exclude_repo,
        size_weight,
        count_weight,
        ownerAffiliations: affiliation,
        notebooks,
        pushed_from,
        pushed_to,
      },
      config,
    );
    return renderTopLanguages(topLangs, { ...params, ...theme });
  },
);

/**
 * The card, and the values each of its options accepts, keyed by the option's own name.
 * A UI reads them off the function it calls: `topLangs.OPTIONS.layout`.
 */
export const topLangs = Object.assign(renderTopLangs, {
  OPTIONS: {
    ...renderTopLanguages.OPTIONS,
    affiliation: OWNER_AFFILIATIONS,
    notebooks: NOTEBOOK_COUNTS,
  },
});
