import type { HttpResponse } from '@stats-forge/card-kit';

import type { CardConfig } from '../../common/config.ts';
import type { GitHubDateRange } from '../../common/date.ts';
import { MS_PER_DAY, toSearchDate, utcToday } from '../../common/date.ts';
import { CardError } from '../../common/error.ts';
import { createGraphQLFetcher, searchTotal } from '../../common/http.ts';
import type { FetcherContext } from '../../common/http.ts';
import { clampOr } from '../../common/ops.ts';
import { assertOrgLogin, fromOrgGraphQL, issuesRefused, orgScope } from '../../common/org.ts';
import { retryer } from '../../common/retryer.ts';
import { GetOrganizationActivityDocument } from '../../graphql/generated/org-activity.ts';

import type { OrgActivityData } from './types.ts';

const fetcher = createGraphQLFetcher(GetOrganizationActivityDocument);

const urlExample = '/api/org-activity?org=ORG_NAME';

/** Days the window covers when the query names none, and the widest it may be asked for. */
const DEFAULT_DAYS = 30;
const MAX_DAYS = 365;

/**
 * The window the counts cover: the last `days` days, ending today.
 * Both ends are dates rather than instants, because that is all a search qualifier reads —
 * so `days` of `1` is today alone.
 *
 * @returns The range, in UTC.
 */
const lastDays = (days: number): GitHubDateRange => {
  const to = utcToday();
  return { from: new Date(to.getTime() - (days - 1) * MS_PER_DAY), to };
};

/**
 * The window a query asked for: `days` back from today, or the range `from` and `to` name.
 * An open end of a range falls back the way `days` does, to today or to the default span before it.
 *
 * @returns The range, and the days it spans when it was asked for as days.
 */
const windowOf = (
  days: number | undefined,
  from: Date | undefined,
  to: Date | undefined,
): { range: GitHubDateRange; days: number | undefined } => {
  if (from === undefined && to === undefined) {
    const span = clampOr(days, 1, MAX_DAYS, DEFAULT_DAYS);
    return { range: lastDays(span), days: span };
  }

  const end = to ?? lastDays(1).to;
  const start = from ?? new Date(end.getTime() - (DEFAULT_DAYS - 1) * MS_PER_DAY);
  return { range: { from: start, to: end }, days: undefined };
};

/**
 * Commits authored in the window, which the GraphQL API cannot search for.
 *
 * @returns The REST search response, carrying `total_count`.
 */
const fetchCommitCount = async (
  { scope, range }: { scope: string; range: GitHubDateRange },
  token: string,
  context: FetcherContext,
): Promise<HttpResponse<{ total_count?: number }>> =>
  searchTotal(
    context,
    token,
    'commits',
    `${scope.replaceAll(' ', '+')}+author-date:${toSearchDate(range.from)}..${toSearchDate(range.to)}`,
  );

/**
 * What an organization did over a window: pull requests, issues and discussions,
 * and the commits behind them when they are asked for.
 *
 * Every count but the commits rides on one GraphQL request — an aliased `search` per figure,
 * which costs a single rate-limit point however many of them the card ends up drawing.
 * The commits are a REST search of their own, so they are only fetched when asked for.
 *
 * A count covers the organization's public repositories, and the private ones its token can read
 * when `includePrivateRepositories` is set.
 *
 * @returns The counts, and the window they cover.
 */
const fetchOrgActivity = async (
  {
    org,
    days,
    from,
    to,
    include_commits = false,
    require_issues = true,
  }: {
    org: string | undefined;
    /** Days the window covers, ending today; out of range or unparsed, the default stands. */
    days?: number | undefined;
    /** The start of the window, instead of `days`. */
    from?: Date | undefined;
    /** The end of the window, instead of `days`. */
    to?: Date | undefined;
    include_commits?: boolean | undefined;
    /**
     * Whether refused issue counts fail the whole fetch rather than dropping the two stats.
     * The card draws both rows unless `hide` names them, so a caller that wants neither
     * turns this off and gets the rest of the card from a token that may not read issues.
     */
    require_issues?: boolean | undefined;
  },
  config: CardConfig,
): Promise<OrgActivityData> => {
  assertOrgLogin(org, urlExample);

  const { range, days: window } = windowOf(days, from, to);
  const within = `${toSearchDate(range.from)}..${toSearchDate(range.to)}`;
  const scope = orgScope(org, config);

  const res = await retryer(
    fetcher,
    {
      login: org,
      prsOpened: `${scope} is:pr created:${within}`,
      prsMerged: `${scope} is:pr merged:${within}`,
      issuesOpened: `${scope} is:issue created:${within}`,
      issuesClosed: `${scope} is:issue closed:${within}`,
      discussions: `${scope} created:${within}`,
    },
    config,
  );

  if (res.data.errors) {
    throw fromOrgGraphQL(res.data.errors, res.statusText, 'organization activity', config.logger);
  }

  const { data } = res.data;
  if (!data.organization) {
    throw CardError.because('org_not_found');
  }

  const issuesUnavailable = issuesRefused([data.issuesOpened, data.issuesClosed]);
  if (issuesUnavailable) {
    if (require_issues) {
      throw CardError.because('org_activity_issues_forbidden');
    }
    config.logger.error(
      `Issue counts dropped: this token may not read issues, so GitHub answered the issue searches for ${org} with pull requests. Grant the token read access to issues to draw those two rows.`,
    );
  }

  let commits: number | null = null;
  if (include_commits) {
    const commitRes = await retryer(fetchCommitCount, { scope, range }, config);
    const total = commitRes.data.total_count;
    if (typeof total === 'number') {
      commits = total;
    } else {
      // the rest of the card is already fetched, so a refused commit search drops the row
      config.logger.error(`GitHub error: ${JSON.stringify(commitRes.data)}`);
    }
  }

  return {
    login: data.organization.login,
    name: data.organization.name || data.organization.login,
    range,
    days: window,
    prsOpened: data.prsOpened.issueCount,
    prsMerged: data.prsMerged.issueCount,
    issuesOpened: issuesUnavailable ? null : data.issuesOpened.issueCount,
    issuesClosed: issuesUnavailable ? null : data.issuesClosed.issueCount,
    discussionsOpened: data.discussions.discussionCount,
    commits,
  };
};

export { fetchOrgActivity };
