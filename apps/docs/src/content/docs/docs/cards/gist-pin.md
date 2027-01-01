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

[GitHub tokens](../../usage/tokens/) says how to create one and where to keep it.

| Token                      | What it draws                    |
| -------------------------- | -------------------------------- |
| Fine-grained (recommended) | the whole card                   |
| Classic, no scopes         | the whole card                   |
| Actions `GITHUB_TOKEN`     | nothing: GitHub refuses it gists |

A secret gist is not private: anyone who has its id can open it, and a card's URL carries the id.
