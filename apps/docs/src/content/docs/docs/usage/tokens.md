---
title: GitHub tokens
description: Which token each card needs, where it goes, and how several share the rate limit.
---

Every card but [WakaTime](../../cards/wakatime/) reads the GitHub API, which needs a token. The cards
only read public data unless you let them read more, so the safest token is one that can do no more:

1. Open [a new fine-grained token](https://github.com/settings/personal-access-tokens/new).
2. Under **Repository access**, choose **Public repositories**.
3. Add no permissions, and give it an expiry date.

That draws every card about a user, a repository or a gist.

## Which kind of token

| Token                       | What it can read                                                                                     | Use it for                                                            |
| --------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **Fine-grained**            | public data, plus only the repositories and permissions you pick, from one owner                     | everything; GitHub recommends it too                                  |
| **Classic**                 | public data with no scopes; with `repo`, every repository you can open, **and it can write to them** | a service that takes no fine-grained token, or several owners at once |
| **GitHub App installation** | the repositories it is installed on, with the permissions it was given                               | an organization that would rather not use a person's token            |
| **Actions `GITHUB_TOKEN`**  | public data and the workflow's own repository                                                        | a workflow, for any card but the gist one                             |

Each card's page says what it gets from each, under **Token security**.

## The organization cards

Organization data is granted separately from personal data, so a token that draws your stats card
need not draw these.

| Token                                                                 | [Organization](../../cards/organization/)                 | Issue counts on [activity](../../cards/organization-activity/) and [calendar](../../cards/organization-calendar/) |
| --------------------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Fine-grained, owned by you                                            | everything                                                | `Issues: Read`                                                                                                    |
| Fine-grained, owned by the organization, which may have to approve it | everything; `show=members` needs `Members: Read`          | `Issues: Read`                                                                                                    |
| GitHub App installation                                               | everything; `show=members` needs the `Members` permission | the `Issues` permission                                                                                           |
| Actions `GITHUB_TOKEN`                                                | everything but `show=members`                             | `issues: read` in the workflow's `permissions:`                                                                   |
| Classic                                                               | everything; `show=members` needs `read:org`               | the `repo` scope                                                                                                  |

A stat the token cannot read draws an error naming the permission and the option that drops it,
rather than a card missing the row: drop `members` from the organization card's `show`, or
`hide=issues_opened,issues_closed` on the activity card.

## Private repositories

**A card can only show what its token can read.** To be sure nothing private reaches a card, use a
token that cannot read private repositories.

With a token that can, this is what each card does:

| Card                                                                                                                     | Your private repositories                                                                |
| ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| [Contributed to](../../cards/contributed-to/), [Repository pin](../../cards/repo-pin/)                                   | never shown, and no setting changes that                                                 |
| [Organization](../../cards/organization/)                                                                                | never counted                                                                            |
| [Stats](../../cards/stats/) with a `scope`                                                                               | not counted, unless the CLI is given [`--include-private`](../cli/#private-repositories) |
| [Stats](../../cards/stats/), every other total                                                                           | counted, never named                                                                     |
| [Top languages](../../cards/top-languages/)                                                                              | their languages are counted, the repositories never named                                |
| [Organization activity](../../cards/organization-activity/), [Organization calendar](../../cards/organization-calendar/) | counted, never named                                                                     |
| [Gist pin](../../cards/gist-pin/), [WakaTime](../../cards/wakatime/)                                                     | not read: neither card is about repositories                                             |

Which token to use:

- **For the user, repository and gist cards**, a fine-grained token with access to **Public
  repositories** alone.
- **For an organization's issue counts**, a fine-grained token with `Issues: Read` on its public
  repositories alone.
- **To count some private repositories on purpose**, a fine-grained token with just those selected.

A classic token with no scopes cannot read a private repository either. One with the `repo` scope
reads every private repository you can, and can write to them, so avoid it for cards.

Your GitHub profile has a setting of its own: when it shows private contributions, the stats
card's `show=contributions` includes them, whatever the token.

## Several tokens

`PAT_1`, `PAT_2`, … are used in rotation: when one is rate limited or rejected, the card moves to the
next, so a second token doubles what you can draw. It matters most for the stats card, whose extra
stats each cost a request. When GitHub rejects every one, the card reads `Every GitHub API token was rejected`.

## Where it goes

A token never belongs spelled out in a command you type: it lands in your shell history.

| Drawing with          | Where the token goes                                                                                 |
| --------------------- | ---------------------------------------------------------------------------------------------------- |
| The action            | a repository secret, as [its README](https://github.com/stats-forge/github-stats-forge-action) shows |
| The CLI in a workflow | a repository secret, as in [Keeping it current](../in-your-readme/#keeping-it-current)               |
| The CLI               | the environment, a `.env` file or the prompt: see [A token](../cli/#a-token)                         |
| Your own server       | an env file or a secret manager: see [Where the token lives](../self-hosting/#where-the-token-lives) |
| The library           | `CardConfig`'s `pats`: see [Configuring a deployment](../library/#configuring-a-deployment)          |

A token is never logged; the name of the variable it came from is, so a failing one can be found.
