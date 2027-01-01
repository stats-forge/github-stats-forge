---
title: Organization
description: An organization, and the totals of its public repositories.
---

An organization's own description, and what its public repositories add up to:
how many there are, the stars, forks and watchers they hold between them,
and how much is open across them.
Releases, commits, public members, the most common language and the founding year are there for
the asking.

![The organization card](/cards/organization.svg)

```text
?org=forge-guild&show=releases,commits,top_language
```

:::note[Private repositories]
The card never counts the organization's, even when the token can read them. See [Token
security](#token-security).
:::

## Required

| Option | What it is                                                |
| ------ | --------------------------------------------------------- |
| `org`  | The organization's login — the name in `github.com/<org>` |

## Options

| Option             | Values                                                      | What it does                                  |
| ------------------ | ----------------------------------------------------------- | --------------------------------------------- |
| `show`             | `releases` `commits` `members` `top_language` `created`     | Draw these stats as well                      |
| `hide`             | `repos` `stars` `forks` `watchers` `open_issues` `open_prs` | Leave these stats out                         |
| `show_icons`       | `true` `false`                                              | Show an icon beside each stat (on by default) |
| `hide_description` | `true` `false`                                              | Leave the organization's description out      |

`show` and `hide` each take any stat the card draws; a stat named in both is left out.

Plus the [common options](../../customization/common-options/).

## The token it needs

Any token draws the public totals. `show=members` can need the organization **Members** permission,
and draws an error without it: see [What each token gets](#what-each-token-gets).

## What the totals count

Every total but the repository count is summed over the organization's **public, non-fork
repositories**, and the repository count is those same repositories —
a private repository is invisible to the card whether or not the token can see it.

Only the first 500 of them are read, most-starred first — or the first 50 when the card shows
releases or commits, which GitHub takes long enough to count that more would time out.
An organization with more gets its summed totals written as `18.7k+`:
a lower bound, since the repositories past the cap are the least-starred ones.
The repository count is GitHub's own, so it is never short.

Three of them need spelling out:

- **Commits** counts the default branch of each repository — every author, merges included, and
  whatever history a repository was imported with. It is a measure of how much code has moved
  through the organization, not of who wrote it.
- **Open issues** and **open PRs** are what is open right now, so they move on their own.
- **Members** counts the people whose membership the organization shows publicly.
  Membership is private by default, so it is usually fewer people than the organization has —
  and `0` for an organization whose members are all private.

## Token security

- **Private repositories**: never counted, even when the token can read them, and no setting changes
  that.
- **Token to use**: a [fine-grained token](https://github.com/settings/personal-access-tokens/new)
  with access to **Public repositories** alone. It draws the whole card and cannot read a private
  repository.
- **Where it goes**: a secret or an env file, never a URL, a README or a command you type. See
  [Where it goes](../../usage/tokens/#where-it-goes).

### What each token gets

| Token                                   | What it draws                                                 | Private repositories |
| --------------------------------------- | ------------------------------------------------------------- | -------------------- |
| Fine-grained, owned by you              | the whole card                                                | never counted        |
| Fine-grained, owned by the organization | the whole card; `show=members` needs `Members: Read`          | never counted        |
| Classic, no scopes                      | everything but `show=members`, which needs `read:org`         | never counted        |
| GitHub App installation                 | the whole card; `show=members` needs the `Members` permission | never counted        |
| Actions `GITHUB_TOKEN`                  | everything but `show=members`                                 | never counted        |
