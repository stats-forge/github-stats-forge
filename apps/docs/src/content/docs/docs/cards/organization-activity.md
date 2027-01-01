---
title: Organization activity
description: What an organization did over a window.
---

What moved in an organization lately: pull requests opened and merged, issues opened and closed,
and — for the asking — discussions opened and commits authored.
The window is an option and the title says what it is, so the card reads as a rolling report
rather than a total that only ever grows.
![The organization activity card](/cards/org-activity.svg)

```text
?org=forge-guild&days=30&show=commits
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

| Option       | Values                                                    | What it does                                  |
| ------------ | --------------------------------------------------------- | --------------------------------------------- |
| `days`       | `1` to `365`                                              | Days the window covers (30 by default)        |
| `from`       | a year, a month or a day                                  | The start of the window, instead of `days`    |
| `to`         | a year, a month or a day                                  | The end of the window, instead of `days`      |
| `show`       | `discussions_started` `commits`                           | Draw these stats as well                      |
| `hide`       | `prs_opened` `prs_merged` `issues_opened` `issues_closed` | Leave these stats out                         |
| `show_icons` | `true` `false`                                            | Show an icon beside each stat (on by default) |

`show` and `hide` each take any stat the card draws; a stat named in both is left out.

Plus the [common options](../../customization/common-options/).

## The window

`days` counts back from today, both ends inclusive — so the default 30 is today and the 29 days
before it, and `days=1` is today alone. It rolls: the card drawn tomorrow covers tomorrow.

`from` and `to` name a fixed window instead — `?from=2024&to=2024` is the whole of 2024, and the
title says so. Either end may be left open: `to` then means today, and `from` the 30 days before
`to`. A query naming `days` as well as either is an error.

Every end is a UTC date, which is all GitHub's search qualifiers read. A card rendered just after
midnight UTC therefore counts a today that has barely started.

## What each stat counts

Each one is a search over the window, and each asks a different question of it —
so they do not add up, and none of them is a subset of another:

- **PRs opened** were _created_ in the window, whether or not they are still open.
- **PRs merged** were _merged_ in the window, whenever they were opened.
- **Issues opened** were created in the window; **issues closed** were closed in it.
- **Discussions opened** counts discussions created across the organization's repositories.
- **Commits** are commits _authored_ in the window, by author date rather than push date.

A pull request opened in March and merged in April is counted by neither figure of a window
covering only May, and by both figures of one covering both months.

## The bars

Pull requests and issues each take one row, with both counts on it and a bar under them: how far
what was merged, or closed, goes toward what was opened in the same window. Since neither figure is
a subset of the other, it is a measure of keeping up, not a merge rate — a window that merged more
than it opened fills its bar.

Hide either half of a pair and the other is drawn as a row of its own, with no bar.

## The token it needs

The issue rows need a token that can read **issues**: see
[What each token gets](#what-each-token-gets). GitHub
answers a token refused issues with pull requests, so the card checks what the search matched and
draws an error rather than two rows of pull request counts. Hide both rows to draw the rest of the
card from such a token:

```text
?org=ORG_NAME&hide=issues_opened,issues_closed
```

## Commits cost an extra request

GitHub's GraphQL search cannot search commits, so `show=commits` adds a REST commit search:
a second request, against a much smaller allowance than the rest of the card uses.
Everything else rides on one GraphQL request and one rate-limit point, whatever `show` and `hide`
leave on the card.

Where that search is refused, the commits row is left out and the rest of the card still renders.

## What the numbers can see

A search answers what its token can find: a token that reads the organization's private
repositories counts those too, so two deployments can draw different numbers for one organization.

## Token security

- **Private repositories**: never named, but **what happened in them is counted if the token can
  read them**.
- **Token to use**: a [fine-grained token](https://github.com/settings/personal-access-tokens/new)
  owned by the organization, with `Issues: Read` on its public repositories alone.
- **Where it goes**: a secret or an env file, never a URL, a README or a command you type. See
  [Where it goes](../../usage/tokens/#where-it-goes).

### What each token gets

| Token                                                   | What it draws                                              | Private repositories                      |
| ------------------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------- |
| Fine-grained, `Issues: Read` on public repositories     | the whole card                                             | cannot be read                            |
| Fine-grained, `Issues: Read`, private ones selected too | the whole card                                             | the ones you select are counted           |
| Classic, no scopes                                      | all but the issue rows: `hide=issues_opened,issues_closed` | cannot be read                            |
| Classic, `repo` scope                                   | the whole card                                             | every one you can read is counted         |
| GitHub App installation, `Issues` permission            | the whole card                                             | the ones it is installed on are counted   |
| Actions `GITHUB_TOKEN`, `issues: read`                  | the whole card                                             | only the workflow's own repository can be |
