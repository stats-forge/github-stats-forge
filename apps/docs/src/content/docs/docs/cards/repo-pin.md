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

<!-- generated required: pin -->

## Showing more than stars and forks

`show` takes a comma-separated list. `topics` draws the repository's topics in a row under the
description, as many as fit. `prs_opened`, `prs_commented`, `prs_reviewed`, `issues_opened` and
`issues_commented` each add a count, for the repository rather than for the user.

## Options

<!-- generated options: pin -->

Plus the [common options](../../customization/common-options/).

## Token security

[GitHub tokens](../../usage/tokens/) says how to create one and where to keep it.

| Token                                                      | What it draws  | Private repositories |
| ---------------------------------------------------------- | -------------- | -------------------- |
| Fine-grained, **Public repositories** access (recommended) | the whole card | cannot be read       |
| Fine-grained, private repositories selected                | the whole card | never drawn          |
| Classic, no scopes                                         | the whole card | cannot be read       |
| Classic, `repo` scope                                      | the whole card | never drawn          |
