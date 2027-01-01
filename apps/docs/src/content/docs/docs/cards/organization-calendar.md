---
title: Organization calendar
description: An organization's last two months, week by week.
---

A row of an organization's weeks, each as hot as it was busy, under the total they add up to.
It counts merged pull requests unless told otherwise.
![The organization calendar card](/cards/org-calendar.svg)

```text
?org=forge-guild
```

:::note[Private repositories]
**The card counts what happened in the organization's if the token can read them**, without naming
any. See [Token security](#token-security).
:::

## Required

| Option | What it is                                                |
| ------ | --------------------------------------------------------- |
| `org`  | The organization's login — the name in `github.com/<org>` |

## Options

| Option  | Values                                                    | What it does                        |
| ------- | --------------------------------------------------------- | ----------------------------------- |
| `count` | `prs_merged` `prs_opened` `issues_opened` `issues_closed` | What each week counts               |
| `weeks` | `1` to `9`                                                | Weeks the row covers (9 by default) |

Plus the [common options](../../customization/common-options/), `number_format` and
`number_precision`.

## The weeks

Each cell is seven days, the newest ending today, all in UTC. The dates under the row are the first
day of the oldest week and the last day of the newest.

## How hot a week is

A week's heat is its count against the busiest week's, in four steps: a week with half the busiest
week's count is two steps up. An empty week shows the track. The steps are relative, so one card's
hottest week says nothing about another's.

## Why weekly

GitHub keeps a contribution calendar for people, not for organizations, so this one is a search per
week. Every week rides on one request and one rate-limit point, and each search adds to the time
GitHub takes to answer it: past about four months, a busy organization's request outlasts GitHub's
own ten-second limit and fails, so the card stops at two months to keep well clear of it. A calendar of days would need several requests for the same span.

## The token it needs

The issue counts need a token that can read **issues**; see
[What each token gets](#what-each-token-gets). Without it, GitHub answers
with pull requests, and the card draws an error rather than counting them as issues.

## Token security

- **Private repositories**: never named, but **what happened in them is counted if the token can
  read them**.
- **Token to use**: a [fine-grained token](https://github.com/settings/personal-access-tokens/new)
  owned by the organization, with `Issues: Read` on its public repositories alone.
- **Where it goes**: a secret or an env file, never a URL, a README or a command you type. See
  [Where it goes](../../usage/tokens/#where-it-goes).

### What each token gets

| Token                                                   | What it draws                               | Private repositories                      |
| ------------------------------------------------------- | ------------------------------------------- | ----------------------------------------- |
| Fine-grained, `Issues: Read` on public repositories     | the whole card                              | cannot be read                            |
| Fine-grained, `Issues: Read`, private ones selected too | the whole card                              | the ones you select are counted           |
| Classic, no scopes                                      | the pull request counts, not the issue ones | cannot be read                            |
| Classic, `repo` scope                                   | the whole card                              | every one you can read is counted         |
| GitHub App installation, `Issues` permission            | the whole card                              | the ones it is installed on are counted   |
| Actions `GITHUB_TOKEN`, `issues: read`                  | the whole card                              | only the workflow's own repository can be |
