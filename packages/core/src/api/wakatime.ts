import {
  booleanParam,
  commonParams,
  enumListParam,
  enumParam,
  intParam,
  listParam,
  titleParams,
} from '@stats-forge/card-kit';
import * as z from 'zod/mini';

import { renderWakatimeCard } from '../cards/wakatime/index.ts';
import { WAKATIME_RANGES } from '../common/constants.ts';
import { fetchWakatimeStats } from '../fetchers/wakatime/index.ts';

import { cardHandler } from './handler.ts';
import { hostnameParam, wakatimeUsernameParam } from './params.ts';

/** What the wakatime endpoint accepts, on top of the shared color params. */
const wakatimeQuerySchema = z.object({
  username: wakatimeUsernameParam,
  ...commonParams,
  ...titleParams,
  card_width: intParam({ px: true }),
  hide_progress: booleanParam,
  layout: enumParam(renderWakatimeCard.OPTIONS.layout),
  breakdown: enumListParam(renderWakatimeCard.OPTIONS.breakdown),
  langs_count: intParam(),
  hide_langs: listParam,
  wakatime_host: hostnameParam,
  value_format: enumParam(renderWakatimeCard.OPTIONS.value_format),
  range: enumParam(WAKATIME_RANGES),
});

/**
 * Render the WakaTime card for a set of query params.
 *
 * WakaTime needs no GitHub token, so the config is read only for its transport and WakaTime hosts.
 *
 * @returns The rendered card, or a rendered error.
 */
const renderWakatime = cardHandler(
  wakatimeQuerySchema,
  // no allowlist: `username` is a WakaTime profile, not a GitHub login (see `apps/server/README.md`)
  {},
  async (params, theme, config) => {
    const { username, wakatime_host, range } = params;
    const stats = await fetchWakatimeStats({ username, wakatime_host, range }, config);
    return renderWakatimeCard(stats, { ...params, ...theme });
  },
);

/**
 * The card, and the values each of its options accepts, keyed by the option's own name.
 * A UI reads them off the function it calls: `wakatime.OPTIONS.layout`.
 */
export const wakatime = Object.assign(renderWakatime, {
  OPTIONS: { ...renderWakatimeCard.OPTIONS, range: WAKATIME_RANGES },
});
