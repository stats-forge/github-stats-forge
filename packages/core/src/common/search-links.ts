/**
 * @file The GitHub search a repo-user stat row links to, which the stats and repo cards share.
 */

/** A stat counting one user's pull requests or issues within some repositories. */
type RepoUserStat =
  | 'prs_opened'
  | 'prs_commented'
  | 'prs_reviewed'
  | 'issues_opened'
  | 'issues_commented';

/** The qualifier naming the user, by stat, and the search index it reads. */
const SEARCHES: Readonly<
  Record<RepoUserStat, { by: string; others: boolean; type: 'pullrequests' | 'issues' }>
> = {
  prs_opened: { by: 'author', others: false, type: 'pullrequests' },
  prs_commented: { by: 'commenter', others: true, type: 'pullrequests' },
  prs_reviewed: { by: 'reviewed-by', others: true, type: 'pullrequests' },
  issues_opened: { by: 'author', others: false, type: 'issues' },
  issues_commented: { by: 'commenter', others: true, type: 'issues' },
};

/**
 * A stat that counts what the user did on others' work leaves their own out.
 *
 * @returns The search URL.
 */
const repoUserSearchLink = (
  stat: RepoUserStat,
  /** The repository qualifiers, already URI-encoded. */
  repoFilter: string,
  username: string,
): string => {
  const { by, others, type } = SEARCHES[stat];
  const user = encodeURIComponent(username);
  const notOwn = others ? `+-author%3A${user}` : '';
  return `https://github.com/search?q=${repoFilter}${by}%3A${user}${notOwn}&type=${type}`;
};

export { repoUserSearchLink };
