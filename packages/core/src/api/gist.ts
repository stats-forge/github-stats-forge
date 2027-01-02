import { booleanParam, commonParams, safeParam } from '@stats-forge/card-kit';
import * as z from 'zod/mini';

import { renderGistCard } from '../cards/gist/index.ts';
import { fetchGist } from '../fetchers/gist/index.ts';

import { cardHandler } from './handler.ts';

/** What the gist endpoint accepts, on top of the shared color params. */
const gistQuerySchema = z.object({
  id: safeParam,
  ...commonParams,
  show_owner: booleanParam,
});

/**
 * Render the gist card for a set of query params.
 *
 * @returns The rendered card, or a rendered error.
 */
export const gist = cardHandler(gistQuerySchema, { id: 'gist' }, async (params, theme, config) =>
  renderGistCard(await fetchGist({ id: params.id }, config), { ...params, ...theme }),
);
