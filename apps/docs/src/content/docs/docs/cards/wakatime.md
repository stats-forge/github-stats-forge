---
title: WakaTime
description: Coding time per language, editor, operating system or category, read from a WakaTime profile.
---

The one card that has nothing to do with GitHub: it reads a public
[WakaTime](https://wakatime.com) profile, so it needs no GitHub token.

![The WakaTime card](/cards/wakatime.svg)

```text
?username=ember-smith&layout=compact&langs_count=6
```

## Required

| Option     | What it is            |
| ---------- | --------------------- |
| `username` | The WakaTime username |

The profile has to be public: switch on "Display coding activity publicly" in your WakaTime
settings first.

It leads with the range's total and its daily average, then splits that time by language, or by
whatever `breakdown` names.

## Options

| Option          | Values                                                              | What it does                                                                                                                 |
| --------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `layout`        | `normal` `compact`                                                  | The shape of the card                                                                                                        |
| `value_format`  | `time` `percent`                                                    | Whether an entry reads as hours or as a share                                                                                |
| `breakdown`     | any of `languages` `editors` `operating_systems` `categories`       | What the time is split by, one section each; `languages` when unset                                                          |
| `range`         | `last_7_days` `last_30_days` `last_6_months` `last_year` `all_time` | The window counted, named in the title                                                                                       |
| `langs_count`   | a number                                                            | How many languages, or entries of each `breakdown`, to show                                                                  |
| `hide_langs`    | names                                                               | Languages, or entries of the `breakdown`, to leave out                                                                       |
| `hide_progress` | `true` `false`                                                      | Drop the bars and keep the names                                                                                             |
| `wakatime_host` | a hostname                                                          | A self-hosted WakaTime, e.g. Wakapi or Hakatime, that the instance [lists](../../usage/self-hosting/#pinning-it-to-yourself) |

Plus the [common options](../../customization/common-options/).

## The range

Without `range` the card counts the window the profile itself defaults to. WakaTime shares only
the ranges a profile makes public, so a range it keeps private draws the "not public" card.

## The breakdown

WakaTime splits a range's time by language, by editor, by operating system and by
category, such as coding, debugging or writing docs. `breakdown` picks which the card draws, and
names several to draw each as its own section, in the order given, under one total.

![The WakaTime card split by language and by editor](/cards/wakatime-breakdown.svg)

```text
?username=ember-smith&layout=compact&breakdown=languages,editors&langs_count=4
```

One breakdown other than languages names itself in the title, as in "WakaTime Editors"; languages,
or several, keep the card's own title, and several label each section. A section left with nothing
to draw is dropped, so a card left with one is titled as that breakdown alone. `langs_count` cuts
each section on its own, and `hide_langs` leaves a name out of whichever section holds it.

Languages keep GitHub's colors on the compact layout. An editor, a system or a category has no
color of its own, so the compact bar paints them in the theme's heat, in order of time spent.

## Token security

- **Private repositories**: none is read, the card never asking GitHub for anything.
- **Token to use**: none. The card sends no token, and reads only what the WakaTime profile makes
  public.
