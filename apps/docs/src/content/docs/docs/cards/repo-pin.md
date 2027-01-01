---
title: Repository pin
description: One repository, drawn as a card, so a profile can pin more than six.
---

GitHub lets a profile pin six repositories. This card is one repository as an image,
so a README can show as many as it likes, in whatever order it likes.

![The repository pin card](/cards/pin.svg)

```text
?username=octocat&repo=hello-world&show_owner=true&show=topics
```

:::note[Private repositories]
The card never draws one, even when the token can read it. See [Token security](#token-security).
:::

## Required

| Option     | What it is                             |
| ---------- | -------------------------------------- |
| `username` | The owner's GitHub login               |
| `repo`     | The repository name, without the owner |

## Showing more than stars and forks

`show` takes a comma-separated list. `topics` draws the repository's topics in a row under the
description, as many as fit. `prs_opened`, `prs_commented`, `prs_reviewed`, `issues_opened` and
`issues_commented` each add a count, for the repository rather than for the user.

## Options

| Option                    | Values         | What it does                                    |
| ------------------------- | -------------- | ----------------------------------------------- |
| `show_owner`              | `true` `false` | Put the owner's login above the repository name |
| `show`                    | the list above | Topics and extra counts to draw                 |
| `show_icons`              | `true` `false` | Draw an icon beside each count                  |
| `description_lines_count` | a number       | Lines the description wraps to, then is cut     |

Plus the [common options](../../customization/common-options/).

## Token security

- **Private repositories**: never drawn, even when the token can read them, and no setting changes
  that. The card reports one as not found.
- **Token to use**: a [fine-grained token](https://github.com/settings/personal-access-tokens/new)
  with access to **Public repositories** alone. It draws the whole card and cannot read a private
  repository.
- **Where it goes**: a secret or an env file, never a URL, a README or a command you type. See
  [Where it goes](../../usage/tokens/#where-it-goes).

### What each token gets

| Token                                        | What it draws  | Private repositories |
| -------------------------------------------- | -------------- | -------------------- |
| Fine-grained, **Public repositories** access | the whole card | cannot be read       |
| Fine-grained, private repositories selected  | the whole card | never drawn          |
| Classic, no scopes                           | the whole card | cannot be read       |
| Classic, `repo` scope                        | the whole card | never drawn          |
