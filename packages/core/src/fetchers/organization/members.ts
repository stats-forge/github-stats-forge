/**
 * @file How many people an organization shows as its members. GraphQL's total is not it: a token that
 * belongs to a member may have the hidden ones counted too, for anyone who sees the card.
 */

import { httpRequest } from '@stats-forge/card-kit';
import type { HttpResponse } from '@stats-forge/card-kit';

import type { CardConfig } from '../../common/config.ts';
import { CardError } from '../../common/error.ts';
import type { FetcherContext } from '../../common/http.ts';
import { retryer } from '../../common/retryer.ts';

/** What GitHub answered, and the `Link` header that pages it. */
interface MembersAnswer {
  body: unknown;
  link: string | null;
  /** Where GitHub says what went wrong, for the retryer. */
  message?: string;
}

/** @returns The first public member, on a page of one. */
const fetchFirstMember = async (
  { org }: { org: string },
  token: string,
  { fetch, apiUrl }: FetcherContext,
): Promise<HttpResponse<MembersAnswer>> => {
  let link: string | null = null;
  const response = await httpRequest<unknown>(
    async (input, init) => {
      const answer = await fetch(input, init);
      link = answer.headers.get('link');
      return answer;
    },
    `${apiUrl}/orgs/${org}/public_members?per_page=1`,
    {
      method: 'GET',
      headers: { Accept: 'application/vnd.github+json', Authorization: `token ${token}` },
    },
  );

  const { data: body } = response;
  const refused =
    typeof body === 'object' &&
    body !== null &&
    'message' in body &&
    typeof body.message === 'string';
  return { ...response, data: { body, link, ...(refused && { message: String(body.message) }) } };
};

/**
 * @returns How many members there are, `undefined` when the answer does not say.
 */
const countOf = ({ body, link }: MembersAnswer): number | undefined => {
  if (!Array.isArray(body)) {
    return undefined;
  }
  // a list that fits on its one page has no other to link to
  if (link === null) {
    return body.length;
  }
  const last = /[?&]page=(?<last>\d+)[^>]*>; rel="last"/.exec(link)?.groups?.['last'];
  return last === undefined ? undefined : Number(last);
};

/**
 * Counts the members an organization shows publicly, from one request: on pages of one member,
 * the last page's number is the count.
 *
 * @see https://docs.github.com/en/rest/orgs/members#list-public-organization-members
 *
 * @returns The count.
 */
const fetchPublicMembers = async (org: string, config: CardConfig): Promise<number> => {
  const { data } = await retryer(fetchFirstMember, { org }, config);
  const count = countOf(data);
  if (count === undefined) {
    config.logger.error(`GitHub error: ${data.message ?? 'no member count'}`);
    throw CardError.because('org_members_unavailable');
  }
  return count;
};

export { fetchPublicMembers };
