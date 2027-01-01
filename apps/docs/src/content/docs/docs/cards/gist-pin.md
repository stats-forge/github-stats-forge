---
title: Gist pin
description: One gist, drawn as a card.
---

The same idea as the [repository pin](../repo-pin/), for a gist:
its first file's name, its description, its language, and its stars and forks.

![The gist pin card](/cards/gist.svg)

```text
?id=0a5c3e9f7d2b4e6a8c1f0b9d7e5a3c21&show_owner=true
```

## Required

| Option | What it is                                          |
| ------ | --------------------------------------------------- |
| `id`   | The gist id — the hash at the end of the gist's URL |

## Options

| Option       | Values         | What it does                              |
| ------------ | -------------- | ----------------------------------------- |
| `show_owner` | `true` `false` | Put the owner's login above the gist name |

Plus the [common options](../../customization/common-options/).

## Token security

- **Private repositories**: none is read, a gist being no repository. A secret gist is not private:
  anyone who has its id can open it, and a card's URL carries the id.
- **Token to use**: a [fine-grained token](https://github.com/settings/personal-access-tokens/new)
  with access to **Public repositories** alone.
- **Where it goes**: a secret or an env file, never a URL, a README or a command you type. See
  [Where it goes](../../usage/tokens/#where-it-goes).

### What each token gets

| Token                  | What it draws                    |
| ---------------------- | -------------------------------- |
| Fine-grained           | the whole card                   |
| Classic, no scopes     | the whole card                   |
| Actions `GITHUB_TOKEN` | nothing: GitHub refuses it gists |
