---
title: Stats
description: Commits, pull requests, issues, reviews, stars and a rank, for one GitHub user.
---

The card counts five things by default — stars earned, commits, pull requests, issues and the
repositories contributed to — and grades the account into a [rank](#how-the-rank-is-calculated)
from `C` to `S`.
Anything else it can show is opt-in through [`show`](#showing-more-stats).

![The stats card for a GitHub user](/cards/stats.svg)

```text
?username=octocat&show_icons=true
```

:::note[Private repositories]
**The totals count yours if the token can read them**, without naming any. See [Token
security](#token-security).
:::

## Required

| Option     | What it is                         |
| ---------- | ---------------------------------- |
| `username` | The GitHub login to draw stats for |

## Showing more stats

`show` takes a comma-separated list. Each value adds a line to the card:

![The stats card with extra stats and a percentile rank](/cards/stats-show.svg)

```text
?username=octocat&show_icons=true&show=reviews,prs_merged,contributions&rank_icon=percentile
```

| Value                     | The line it adds                                              |
| ------------------------- | ------------------------------------------------------------- |
| `reviews`                 | Pull requests reviewed in the counted range                   |
| `prs_merged`              | Pull requests merged                                          |
| `prs_merged_percentage`   | What share of your PRs were merged                            |
| `discussions_started`     | Discussions started                                           |
| `discussions_answered`    | Discussions answered                                          |
| `prs_opened`              | Pull requests opened, counted by search                       |
| `prs_commented`           | Pull requests commented on                                    |
| `prs_reviewed`            | Pull requests reviewed, counted by search                     |
| `issues_opened`           | Issues opened, counted by search                              |
| `issues_commented`        | Issues commented on                                           |
| `contributions`           | Contributions in the counted range                            |
| `contributed_to_all_time` | Repositories contributed to, across every year of the account |

Each extra stat costs another request, so ask only for what you draw.

## Two columns

A card showing many extra stats grows tall beside a short one. `layout=columns` lays the rows out
side by side, the first column taking the odd row, and widens the card to fit them:

![The stats card with its stats in two columns](/cards/stats-columns.svg)

```text
?username=octocat&show_icons=true&show=reviews,prs_merged,prs_opened,issues_opened,contributions,discussions_started&layout=columns
```

## Hiding the default stats

`hide` takes the same shape, and removes a line the card would otherwise draw:
`stars`, `commits`, `prs`, `issues`, `contributed_to`.

Either list takes any stat the card draws. A stat named in both is left out, and so is not fetched.

## Options

| Option                | Values                                            | What it does                                                |
| --------------------- | ------------------------------------------------- | ----------------------------------------------------------- |
| `show`                | the list above                                    | Extra stats to draw                                         |
| `hide`                | `stars` `commits` `prs` `issues` `contributed_to` | Default stats to leave out                                  |
| `show_icons`          | `true` `false`                                    | Draw an icon beside each stat                               |
| `hide_rank`           | `true` `false`                                    | Leave out the rank circle                                   |
| `rank_icon`           | `default` `github` `percentile`                   | What the rank circle shows                                  |
| `layout`              | `normal` `columns`                                | One column of rows, or two side by side                     |
| `include_all_commits` | `true` `false`                                    | Count commits of all time rather than the counted range     |
| `from` / `to`         | `2024`, `2024-03`, `2024-03-15`                   | The range commits, reviews and contributions are counted in |
| `exclude_repo`        | `owner/name` or `name`                            | Repositories to leave out of the totals                     |
| `scope`               | `owner/name` `owner/*`                            | Where the search-based stats count                          |
| `affiliation`         | `OWNER` `COLLABORATOR` `ORGANIZATION_MEMBER`      | Which repositories count towards the stars and the rank     |
| `include_own_repos`   | `true` `false`                                    | Count contributions to your own repositories                |

Plus the [common options](../../customization/common-options/).

## Scoping the search stats

`prs_opened`, `prs_commented`, `prs_reviewed`, `issues_opened` and `issues_commented` are counted
by GitHub's search, and so are commits under `include_all_commits`. `scope` narrows that search: `owner/name` for one repository, `owner/*` for
everything an owner holds, up to ten entries.

```text
?username=octocat&show=prs_opened&scope=vitest-dev/*,octocat/dotfiles
```

Each scoped line names its scope, `PRs Created (vitest-dev/*)` or `PRs Created (2 scopes)`. A bare
name is an error, being a repository or an owner with nothing to say which, and so is a `scope`
when nothing on the card is counted by search. A scoped count covers public
repositories alone, unless the CLI is given [`--include-private`](../../usage/cli/#private-repositories).

## What `affiliation` covers

`affiliation` filters the repository list GitHub answers with, and that list is used for the stars
total alone. Commits, pull requests, reviews, issues, discussions and repositories
contributed to are counted across the whole of GitHub whatever `affiliation` says. The default is
`OWNER` — the repositories you own.

```text
?username=octocat&affiliation=OWNER,ORGANIZATION_MEMBER
```

Widening it moves the stars and the rank they feed into: `ORGANIZATION_MEMBER` counts the stars of
every repository in every organization you belong to. `hide=stars` takes the line off the card,
but the stars still count towards the rank.

## The range

`from` and `to` bound what "commits", "reviews" and "contributions" mean, and both ends are inclusive.
Either may be left out: an open end is filled with the widest range GitHub will answer for.

```text
?username=octocat&from=2020&to=2024
```

`include_all_commits=true` overrides the range for the commit count alone —
it asks for every commit the account has ever made. An account GitHub's search will not look up has
the commit contributions of every year it has been active summed instead, and draws 0 within a `scope`.

## How the rank is calculated

The rank weighs these numbers, whatever the card shows, its commits and reviews those of the range:

| Number        | Median                                  | Weight |
| ------------- | --------------------------------------- | ------ |
| Commits       | 250, or 1000 with `include_all_commits` | 2      |
| Pull requests | 50                                      | 3      |
| Issues        | 25                                      | 1      |
| Reviews       | 2                                       | 1      |
| Stars         | 50                                      | 4      |
| Followers     | 10                                      | 1      |

Each number scores 0.5 at its median and nears 1 above it. The weighted average gives the
percentile, and the percentile the level: `S` is the top 1%, then `A+` 12.5%, `A` 25%, `A-` 37.5%,
`B+` 50%, `B` 62.5%, `B-` 75%, `C+` 87.5%, and `C` the rest.

## Token security

- **Private repositories**: never named, save in a `scope` you typed, but **the totals count them if
  the token can read them**. A [`scope`](#scoping-the-search-stats) leaves them out, unless the CLI
  is given [`--include-private`](../../usage/cli/#private-repositories).
- **Private contributions**: `show=contributions` includes them when your GitHub profile shows them,
  whatever the token.
- **Token to use**: a [fine-grained token](https://github.com/settings/personal-access-tokens/new)
  with access to **Public repositories** alone. It draws the whole card and cannot read a private
  repository.
- **Where it goes**: a secret or an env file, never a URL, a README or a command you type. See
  [Where it goes](../../usage/tokens/#where-it-goes).

### What each token gets

| Token                                        | What it draws  | Private repositories              |
| -------------------------------------------- | -------------- | --------------------------------- |
| Fine-grained, **Public repositories** access | the whole card | cannot be read                    |
| Fine-grained, private repositories selected  | the whole card | the ones you select are counted   |
| Classic, no scopes                           | the whole card | cannot be read                    |
| Classic, `repo` scope                        | the whole card | every one you can read is counted |
