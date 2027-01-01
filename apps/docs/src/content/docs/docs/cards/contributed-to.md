---
title: Contributed to
description: The repositories you contribute to, ranked, and the years you contributed in.
---

The card lists the repositories you have contributed to, most contributions first,
with one mark per year in the range — filled for the years that repository got a contribution.
It is the card for showing work that lives in someone else's repository.

![The contributed-to card](/cards/contributed-to.svg)

```text
?username=octocat&repos_count=5&from=2016
```

:::note[Private repositories]
The card never lists yours, even when the token can read them. See [Token
security](#token-security).
:::

## Required

| Option     | What it is                                 |
| ---------- | ------------------------------------------ |
| `username` | The GitHub login to read contributions for |

## The range

`from` and `to` bound the years counted, and both ends are inclusive.
Either can be left out; an open end is filled with the widest range GitHub will answer for.
Each end is written as a year, a month or a day:

```text
?username=octocat&from=2016&to=2024
?username=octocat&from=2024-03-15
```

The year marks along each row come from this range, so narrowing it narrows them.
`hide_years=true` drops them.

## Options

| Option              | Values                          | What it does                                             |
| ------------------- | ------------------------------- | -------------------------------------------------------- |
| `repos_count`       | a number                        | How many repositories to list                            |
| `include_own_repos` | `true` `false`                  | Count your own repositories too, not only other people's |
| `exclude_repo`      | `owner/name` or `name`          | Repositories to leave out                                |
| `from` / `to`       | `2024`, `2024-03`, `2024-03-15` | The range contributions are counted in                   |
| `hide_years`        | `true` `false`                  | Drop the per-year marks                                  |

Plus the [common options](../../customization/common-options/).

## Token security

- **Private repositories**: never listed nor counted, even when the token can read them, and no
  setting changes that. Their names would be there for anyone who opens the card.
- **Token to use**: a [fine-grained token](https://github.com/settings/personal-access-tokens/new)
  with access to **Public repositories** alone. It draws the whole card and cannot read a private
  repository.
- **Where it goes**: a secret or an env file, never a URL, a README or a command you type. See
  [Where it goes](../../usage/tokens/#where-it-goes).

### What each token gets

| Token                                        | What it draws  | Private repositories |
| -------------------------------------------- | -------------- | -------------------- |
| Fine-grained, **Public repositories** access | the whole card | cannot be read       |
| Fine-grained, private repositories selected  | the whole card | never listed         |
| Classic, no scopes                           | the whole card | cannot be read       |
| Classic, `repo` scope                        | the whole card | never listed         |
