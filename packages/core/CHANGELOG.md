# @stats-forge/github-stats-forge-core

## 0.22.2

### 🐛 Fixes

- Say "Invalid parameter" on an invalid option's error card, and ask for no issue on a refused account ([#685](https://github.com/stats-forge/github-stats-forge/pull/685) by [@marcalexiei](https://github.com/marcalexiei))

## 0.22.1

### 🐛 Fixes

- Ask for no issue on an invalid option's error card, and even out the space around its text ([#677](https://github.com/stats-forge/github-stats-forge/pull/677) by [@marcalexiei](https://github.com/marcalexiei))

### 🔨 Build

- Update @stats-forge/card-kit to ^0.4.0 ([#671](https://github.com/stats-forge/github-stats-forge/pull/671) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

## 0.22.0

### 💥 Breaking changes

- Count only public repositories on the org-activity and org-calendar cards ([#664](https://github.com/stats-forge/github-stats-forge/pull/664) by [@marcalexiei](https://github.com/marcalexiei))

  Set `includePrivateRepositories` on `CardConfig` to count private ones.

- Count only public members on the organization card, whatever the token can see ([#665](https://github.com/stats-forge/github-stats-forge/pull/665) by [@marcalexiei](https://github.com/marcalexiei))

  `fetchOrganization` takes `include_members` in place of `require_members`, and no token needs the organization's Members permission.

### 🐛 Fixes

- Name the wrong `show` value on a stats card that also sets `scope` ([#663](https://github.com/stats-forge/github-stats-forge/pull/663) by [@marcalexiei](https://github.com/marcalexiei))

### 👷 CI

- Release through npm staged publishing ([#667](https://github.com/stats-forge/github-stats-forge/pull/667) by [@marcalexiei](https://github.com/marcalexiei))

## 0.21.0

### 💥 Breaking changes

- Count only public repositories on the contributed-to card and in a stats `scope` ([#653](https://github.com/stats-forge/github-stats-forge/pull/653) by [@marcalexiei](https://github.com/marcalexiei))

  Set `includePrivateRepositories` on `CardConfig` to count private ones in a `scope`.

- Count only public repositories in top languages, stars and `contributed_to_all_time` ([#657](https://github.com/stats-forge/github-stats-forge/pull/657) by [@marcalexiei](https://github.com/marcalexiei))

  Set `includePrivateRepositories` on `CardConfig` to count private ones.

- `fetchRepo` no longer returns `primaryLanguage.id`, which no card reads ([#649](https://github.com/stats-forge/github-stats-forge/pull/649) by [@marcalexiei](https://github.com/marcalexiei))

## 0.20.0

### ✨ Features

- Add `breakdown` to the WakaTime card, splitting the time by language, editor, operating system or category, several at once as sections ([#599](https://github.com/stats-forge/github-stats-forge/pull/599) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Describe an empty WakaTime card with the message it draws, not always "No coding activity this week" ([#599](https://github.com/stats-forge/github-stats-forge/pull/599) by [@marcalexiei](https://github.com/marcalexiei))

- Move the WakaTime card's bars right of a name too long for their column, and widen a card too narrow for its rows rather than draw a negative bar or clip a value ([#599](https://github.com/stats-forge/github-stats-forge/pull/599) by [@marcalexiei](https://github.com/marcalexiei))

### 🔨 Build

- Update @stats-forge/card-kit to ^0.3.0 ([#600](https://github.com/stats-forge/github-stats-forge/pull/600) by [@marcalexiei](https://github.com/marcalexiei))

## 0.19.0

### 💥 Breaking changes

- Refuse an owner in the pin card's `repo`, which drew repositories an `ALLOWLIST` never named ([#523](https://github.com/stats-forge/github-stats-forge/pull/523) by [@marcalexiei](https://github.com/marcalexiei))

  `repo` is the repository's name alone; the owner is `username`.

- Drop THEME_PARAM_VALUES and isThemeName from ./themes ([#576](https://github.com/stats-forge/github-stats-forge/pull/576) by [@marcalexiei](https://github.com/marcalexiei))

  Import them from @stats-forge/card-kit instead.

### ✨ Features

- Count only the repositories last pushed to in a range on the top languages card, with `pushed_from` and `pushed_to` ([#518](https://github.com/stats-forge/github-stats-forge/pull/518) by [@marcalexiei](https://github.com/marcalexiei))

- Update language colors ([#519](https://github.com/stats-forge/github-stats-forge/pull/519) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

- Update language colors ([#517](https://github.com/stats-forge/github-stats-forge/pull/517) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

### 🐛 Fixes

- Reject an organization activity `from` after today when no `to` is given, which drew a window ending before it started ([#529](https://github.com/stats-forge/github-stats-forge/pull/529) by [@marcalexiei](https://github.com/marcalexiei))

- Leave `exclude_repo` and `EXCLUDE_REPO` repositories out of the stats card's `contributed_to_all_time` ([#528](https://github.com/stats-forge/github-stats-forge/pull/528) by [@marcalexiei](https://github.com/marcalexiei))

- Count the stats card's `contributions` within `from` and `to`, as its commits are, and name the range on the row ([#524](https://github.com/stats-forge/github-stats-forge/pull/524) by [@marcalexiei](https://github.com/marcalexiei))

- Draw the stats card under `include_all_commits` for an account GitHub's commit search will not look up, summing its yearly commit contributions instead ([#531](https://github.com/stats-forge/github-stats-forge/pull/531) by [@marcalexiei](https://github.com/marcalexiei))

- Count the stats card's `reviews` within `from` and `to`, as its commits are, and name the range on the row ([#532](https://github.com/stats-forge/github-stats-forge/pull/532) by [@marcalexiei](https://github.com/marcalexiei))

  A card with `from` or `to` ranks on the reviews of that range rather than of the last year, so its rank may move.

### ♻️ Refactors

- Let a failed search count propagate without logging it twice ([#569](https://github.com/stats-forge/github-stats-forge/pull/569) by [@marcalexiei](https://github.com/marcalexiei))

### 🔨 Build

- Update @stats-forge/card-kit to ^0.2.0 ([#595](https://github.com/stats-forge/github-stats-forge/pull/595) by [@marcalexiei](https://github.com/marcalexiei))

## 0.18.0

### 💥 Breaking changes

- Fetch WakaTime stats only from the hosts `CardConfig.wakatimeHosts` lists, `wakatime.com` alone by default ([#504](https://github.com/stats-forge/github-stats-forge/pull/504) by [@marcalexiei](https://github.com/marcalexiei))

  Pass `wakatimeHosts`, or set `WAKATIME_HOSTS` where `fromEnv` or the CLI reads it, to keep a self-hosted WakaTime.

### ✨ Features

- Update language colors ([#497](https://github.com/stats-forge/github-stats-forge/pull/497) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

### 🐛 Fixes

- Move to the next token when GitHub's REST API answers a rate limit ([#502](https://github.com/stats-forge/github-stats-forge/pull/502) by [@marcalexiei](https://github.com/marcalexiei))

- Keep the type in the search links of the stats and repo cards, which an escaped `&` dropped ([#506](https://github.com/stats-forge/github-stats-forge/pull/506) by [@marcalexiei](https://github.com/marcalexiei))

- Follow no redirect from a WakaTime host ([#504](https://github.com/stats-forge/github-stats-forge/pull/504) by [@marcalexiei](https://github.com/marcalexiei))

- Draw no NaN on the top languages and WakaTime cards when every language's share is zero ([#503](https://github.com/stats-forge/github-stats-forge/pull/503) by [@marcalexiei](https://github.com/marcalexiei))

### 🔨 Build

- Update @stats-forge/card-kit to ^0.1.2 ([#508](https://github.com/stats-forge/github-stats-forge/pull/508) by [@marcalexiei](https://github.com/marcalexiei))

## 0.17.0

### 💥 Breaking changes

- Draw the organization card for large organizations, which GitHub timed out on ([#474](https://github.com/stats-forge/github-stats-forge/pull/474) by [@marcalexiei](https://github.com/marcalexiei))

  `fetchOrganization` counts releases and commits only under `include_releases` and `include_commits`, and returns `null` for them otherwise.

- Show a language's bytes on the top languages card with `value_format=bytes`, not its weighted size ([#487](https://github.com/stats-forge/github-stats-forge/pull/487) by [@marcalexiei](https://github.com/marcalexiei))

  A `Lang` carries its raw `bytes` beside the weighted `size`.

### ✨ Features

- Count up to 1000 repositories on the top languages card, paging through 100 at a time ([#485](https://github.com/stats-forge/github-stats-forge/pull/485) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Draw the donut's ring when one language rounds to 100% of the top languages card ([#488](https://github.com/stats-forge/github-stats-forge/pull/488) by [@marcalexiei](https://github.com/marcalexiei))

- Treat `card_width=300` on the top languages card as asked for, like any other width ([#489](https://github.com/stats-forge/github-stats-forge/pull/489) by [@marcalexiei](https://github.com/marcalexiei))

- Count the most recently pushed repositories on the top languages card, not the oldest hundred ([#484](https://github.com/stats-forge/github-stats-forge/pull/484) by [@marcalexiei](https://github.com/marcalexiei))

## 0.16.0

### 💥 Breaking changes

- Draw the cards with `@stats-forge/card-kit`, which now holds the frame, themes and query-string boundary ([#457](https://github.com/stats-forge/github-stats-forge/pull/457) by [@marcalexiei](https://github.com/marcalexiei))

  `CardError.fromGraphQL` is gone, and `CardError` and the themes are the kit's, re-exported unchanged.

### ✨ Features

- Add `CardConfig`'s `logger`, taking the diagnostics core wrote to `console`; the server logs them as JSON lines and the CLI on stderr ([#450](https://github.com/stats-forge/github-stats-forge/pull/450) by [@marcalexiei](https://github.com/marcalexiei))

- Add `CardConfig`'s `githubApiUrl`, read from `GITHUB_API_URL`, to draw the cards from a GitHub Enterprise Server ([#454](https://github.com/stats-forge/github-stats-forge/pull/454) by [@marcalexiei](https://github.com/marcalexiei))

- Lay the stats card's rows out in two columns with `layout=columns` ([#440](https://github.com/stats-forge/github-stats-forge/pull/440) by [@marcalexiei](https://github.com/marcalexiei))

- Pick the WakaTime card's window with `range`, from the last 7 days to all time ([#441](https://github.com/stats-forge/github-stats-forge/pull/441) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Rename the source export condition to `@github-stats-forge/source`, so another workspace's `@stats/source` no longer loads TypeScript from `node_modules` ([#459](https://github.com/stats-forge/github-stats-forge/pull/459) by [@marcalexiei](https://github.com/marcalexiei))

## 0.15.0

### ✨ Features

- Accept `locale=ko`, the standard code for Korean, drawing the same text as `kr` ([#404](https://github.com/stats-forge/github-stats-forge/pull/404) by [@marcalexiei](https://github.com/marcalexiei))

- Offer `locale` as a list of the available codes, so the CLI and the anvil let you pick one ([#408](https://github.com/stats-forge/github-stats-forge/pull/408) by [@marcalexiei](https://github.com/marcalexiei))

- Write a figure's decimals with the locale's separator, as `1,2k` for `locale=de` ([#411](https://github.com/stats-forge/github-stats-forge/pull/411) by [@marcalexiei](https://github.com/marcalexiei))

- List Korean, Chinese, Nepali and Swedish under their standard codes `ko`, `zh-cn`, `ne` and `sv`; `kr`, `cn`, `np` and `se` still draw them, and `zh` and `uk` are accepted ([#407](https://github.com/stats-forge/github-stats-forge/pull/407) by [@marcalexiei](https://github.com/marcalexiei))

- Update language colors ([#415](https://github.com/stats-forge/github-stats-forge/pull/415) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

### 🐛 Fixes

- Draw the percentile ring's `Top` from the stats card's translations, so a locale can translate it ([#425](https://github.com/stats-forge/github-stats-forge/pull/425) by [@marcalexiei](https://github.com/marcalexiei))

- Title a rank-only stats card with its rank in every locale, falling back to English where the translation said "stats" ([#406](https://github.com/stats-forge/github-stats-forge/pull/406) by [@marcalexiei](https://github.com/marcalexiei))

### ♻️ Refactors

- Build each card's count formatter once from its options ([#416](https://github.com/stats-forge/github-stats-forge/pull/416) by [@marcalexiei](https://github.com/marcalexiei))

- Drop the stats card's long-locale spacing, which the measured value column already overrode ([#412](https://github.com/stats-forge/github-stats-forge/pull/412) by [@marcalexiei](https://github.com/marcalexiei))

- Build the top languages card's value formatter once from its options ([#417](https://github.com/stats-forge/github-stats-forge/pull/417) by [@marcalexiei](https://github.com/marcalexiei))

- Type a card's `locale` as a listed code, refusing a translation under any other at compile time ([#410](https://github.com/stats-forge/github-stats-forge/pull/410) by [@marcalexiei](https://github.com/marcalexiei))

- Group each card's translations by locale, refusing at compile time a key or placeholder English lacks ([#414](https://github.com/stats-forge/github-stats-forge/pull/414) by [@marcalexiei](https://github.com/marcalexiei))

- Resolve a locale's case and alias in the api, so a card only reads a listed code ([#409](https://github.com/stats-forge/github-stats-forge/pull/409) by [@marcalexiei](https://github.com/marcalexiei))

- Build the stats card's percent formatter once from its options ([#419](https://github.com/stats-forge/github-stats-forge/pull/419) by [@marcalexiei](https://github.com/marcalexiei))

- Build the WakaTime card's value formatter once from its options ([#418](https://github.com/stats-forge/github-stats-forge/pull/418) by [@marcalexiei](https://github.com/marcalexiei))

## 0.14.0

### 💥 Breaking changes

- Give `ApiError` a `reason` and a printable `text`, and let a host word its own advice through `CardConfig.hints` ([#401](https://github.com/stats-forge/github-stats-forge/pull/401) by [@marcalexiei](https://github.com/marcalexiei))

  The second lines of `tokens_missing`, `tokens_rejected` and `rate_limited` no longer assume the hosted server; pass `hints` to give your own.

### 🐛 Fixes

- Offer no issue link on the error card for a missing or rejected GitHub token, which is the host's to fix ([#401](https://github.com/stats-forge/github-stats-forge/pull/401) by [@marcalexiei](https://github.com/marcalexiei))

- Draw the organization card when the token may not read its members, rather than reporting the organization not found ([#402](https://github.com/stats-forge/github-stats-forge/pull/402) by [@marcalexiei](https://github.com/marcalexiei))

### ♻️ Refactors

- Have each failure say whether it is retryable, rather than reading it off its code ([#401](https://github.com/stats-forge/github-stats-forge/pull/401) by [@marcalexiei](https://github.com/marcalexiei))

## 0.13.3

### 🐛 Fixes

- Accept a GitHub login with a leading, trailing or doubled hyphen, as older accounts have ([#393](https://github.com/stats-forge/github-stats-forge/pull/393) by [@marcalexiei](https://github.com/marcalexiei))

- Write each top-languages slice's share as `data-size`, a valid attribute, rather than `size` ([#392](https://github.com/stats-forge/github-stats-forge/pull/392) by [@marcalexiei](https://github.com/marcalexiei))

## 0.13.2

### 🐛 Fixes

- Keep the stats card's rank ring and the bars' glowing tips sharp in Safari on a retina screen, over a fainter glow ([#390](https://github.com/stats-forge/github-stats-forge/pull/390) by [@marcalexiei](https://github.com/marcalexiei))

## 0.13.1

### 🐛 Fixes

- Calm the cards, with a fainter corner glow and title band and a tighter glow on the rank ring ([#386](https://github.com/stats-forge/github-stats-forge/pull/386) by [@marcalexiei](https://github.com/marcalexiei))

- Keep a card's title, rank and totals sharp in Safari on a retina screen, drawing them in one color ([#385](https://github.com/stats-forge/github-stats-forge/pull/385) by [@marcalexiei](https://github.com/marcalexiei))

## 0.13.0

### 💥 Breaking changes

- Give every card the forge look: a heat-gradient title and trail, a corner glow and a 14px radius ([#364](https://github.com/stats-forge/github-stats-forge/pull/364) by [@marcalexiei](https://github.com/marcalexiei))

  The themes are replaced by `ember`, `cobalt`, `verdigris`, `magma` and `brass`, each `_light` and `_dark`, plus `transparent`.

- Take one theme, or a `light,dark` pair, as the only color option ([#366](https://github.com/stats-forge/github-stats-forge/pull/366) by [@marcalexiei](https://github.com/marcalexiei))

  The color params and `theme_light`/`theme_dark` are gone: a pair such as `theme=ember_light,ember_dark`, the default, follows the viewer's color scheme. Adds `github_light`, `github_dark` and `github_dark_dimmed`.

### ✨ Features

- Draw the organization activity card's pull requests and issues as one row each, over a bar comparing what was done with what was opened ([#372](https://github.com/stats-forge/github-stats-forge/pull/372) by [@marcalexiei](https://github.com/marcalexiei))

- Add the organization calendar card, an organization's weeks as a row of heat, at `/api/org-calendar` ([#373](https://github.com/stats-forge/github-stats-forge/pull/373) by [@marcalexiei](https://github.com/marcalexiei))

- Bring back seven of the original palettes as quiet themes, with no corner glow and a fainter band ([#370](https://github.com/stats-forge/github-stats-forge/pull/370) by [@marcalexiei](https://github.com/marcalexiei))

  `default` returns as `classic`, and `solarized-light` and `solarized-dark` as `solarized_light` and `solarized_dark`; the other four keep their names.

- Narrow every card's side padding to 18px, and keep 12px above a card whose title is hidden ([#367](https://github.com/stats-forge/github-stats-forge/pull/367) by [@marcalexiei](https://github.com/marcalexiei))

- Draw a heat band behind every title, and keep the same air above the title as below the last row ([#367](https://github.com/stats-forge/github-stats-forge/pull/367) by [@marcalexiei](https://github.com/marcalexiei))

- Lead the WakaTime card with the range's total time and daily average, and draw its bar tracks in the theme's track color ([#370](https://github.com/stats-forge/github-stats-forge/pull/370) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Leave the "file an issue" line off a card for a user, organization, repository or gist that does not exist ([#376](https://github.com/stats-forge/github-stats-forge/pull/376) by [@marcalexiei](https://github.com/marcalexiei))

- Centre the stats card's rank ring on its rows ([#367](https://github.com/stats-forge/github-stats-forge/pull/367) by [@marcalexiei](https://github.com/marcalexiei))

- Draw an upstream error card, not a crash, when GitHub answers a GraphQL request with something other than JSON ([#378](https://github.com/stats-forge/github-stats-forge/pull/378) by [@marcalexiei](https://github.com/marcalexiei))

## 0.12.0

### 💥 Breaking changes

- Ask the fetchers for search counts with one `searches` list ([#351](https://github.com/stats-forge/github-stats-forge/pull/351) by [@marcalexiei](https://github.com/marcalexiei))
  `fetchStats`, `fetchRepo` and `fetchRepoUserStats` take `searches: ['prs_opened', …]` in place of the five `include_prs_*`/`include_issues_*` flags; `ownerAffiliations` takes `RepositoryAffiliation` values only.

### ✨ Features

- Accept `1`/`0` and `on`/`off` for boolean params, beside `true`/`false` ([#354](https://github.com/stats-forge/github-stats-forge/pull/354) by [@marcalexiei](https://github.com/marcalexiei))

- Add `CardConfig`'s `requestTimeoutMs`, failing a request still waiting after that many milliseconds ([#340](https://github.com/stats-forge/github-stats-forge/pull/340) by [@marcalexiei](https://github.com/marcalexiei))

- Update emoji map ([#334](https://github.com/stats-forge/github-stats-forge/pull/334) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

  Regenerated from the [GitHub shortcode preset in emojibase](https://github.com/milesj/emojibase/blob/master/packages/data/en/shortcodes/github.raw.json).

- Export `readBoolean` from `./api`, reading one boolean value as a card does ([#355](https://github.com/stats-forge/github-stats-forge/pull/355) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Refuse a gradient in any color but the background as `invalid_param`, rather than failing the whole request ([#346](https://github.com/stats-forge/github-stats-forge/pull/346) by [@marcalexiei](https://github.com/marcalexiei))

### ♻️ Refactors

- Write a card's dark color scheme as only the declarations that differ from its light one ([#348](https://github.com/stats-forge/github-stats-forge/pull/348) by [@marcalexiei](https://github.com/marcalexiei))

- Hand each card's renderer the parsed params whole ([#349](https://github.com/stats-forge/github-stats-forge/pull/349) by [@marcalexiei](https://github.com/marcalexiei))

- Check `scope` against the fetcher's own search list ([#356](https://github.com/stats-forge/github-stats-forge/pull/356) by [@marcalexiei](https://github.com/marcalexiei))

## 0.11.1

### 🐛 Fixes

- Draw every row, bar and rank ring where CSS animations do not run ([#311](https://github.com/stats-forge/github-stats-forge/pull/311) by [@marcalexiei](https://github.com/marcalexiei))

- Follow the background for a progress bar's empty track, so a dark card no longer gets a light one ([#312](https://github.com/stats-forge/github-stats-forge/pull/312) by [@marcalexiei](https://github.com/marcalexiei))

## 0.11.0

### ✨ Features

- Add `notebooks=code` to the top-languages card, counting notebooks' code cells as their kernel's language ([#295](https://github.com/stats-forge/github-stats-forge/pull/295) by [@marcalexiei](https://github.com/marcalexiei))

## 0.10.0

### 💥 Breaking changes

- Throw every failure by name, through `CardError.because` ([#270](https://github.com/stats-forge/github-stats-forge/pull/270) by [@marcalexiei](https://github.com/marcalexiei))

  `CardError.forbidden`, `notAllowed`, `invalidParam` and `missingParam` are gone; call `CardError.because(reason, data)`.
  A missing repository now always says "Repository not found".

### ✨ Features

- Draw a repository's topics on the pin card with `show=topics` ([#292](https://github.com/stats-forge/github-stats-forge/pull/292) by [@marcalexiei](https://github.com/marcalexiei))

  `fetchRepo` takes `include_topics` and returns them as `topics`.

- Fold the languages `langs_count` cuts into an Other row on the top-languages card ([#293](https://github.com/stats-forge/github-stats-forge/pull/293) by [@marcalexiei](https://github.com/marcalexiei))

  Shares stay a share of every language. `trimTopLanguages` now takes the Other row's name.

### 🐛 Fixes

- Widen the compact top-languages card to fit its longest label ([#280](https://github.com/stats-forge/github-stats-forge/pull/280) by [@marcalexiei](https://github.com/marcalexiei))

  A name such as "Jupyter Notebook" no longer runs past the card's edge.

- Point the error card's report line at https://tinyurl.com/github-stats-forge-bug ([#260](https://github.com/stats-forge/github-stats-forge/pull/260) by [@marcalexiei](https://github.com/marcalexiei))

- Shrink a card title too long for its card instead of cropping it ([#284](https://github.com/stats-forge/github-stats-forge/pull/284) by [@marcalexiei](https://github.com/marcalexiei))

- Widen the top-languages pie and vertical donut to fit their longest label ([#283](https://github.com/stats-forge/github-stats-forge/pull/283) by [@marcalexiei](https://github.com/marcalexiei))

  Both now centre on the card's width, so a `card_width` wider than 300 moves the chart to the middle.

- Report every token GitHub rejected as `no_tokens`, not a rate limit ([#269](https://github.com/stats-forge/github-stats-forge/pull/269) by [@marcalexiei](https://github.com/marcalexiei))

  An expired or revoked token now asks to be replaced instead of to be waited out.

- Count 0 for a search GitHub will not run for the user, instead of failing the stats card ([#294](https://github.com/stats-forge/github-stats-forge/pull/294) by [@marcalexiei](https://github.com/marcalexiei))

- Keep long language names in the compact WakaTime card from running into each other ([#285](https://github.com/stats-forge/github-stats-forge/pull/285) by [@marcalexiei](https://github.com/marcalexiei))

  A compact `card_width` too narrow for the labels is widened to fit them, and the card no longer rewrites the percentages of the data it is given.

## 0.9.0

### 💥 Breaking changes

- Stricter, more consistent card params ([#240](https://github.com/stats-forge/github-stats-forge/pull/240) by [@marcalexiei](https://github.com/marcalexiei))

  - A malformed or unknown value is an `invalid_param` instead of being ignored: booleans,
    `number_format`, theme names, whole numbers, and `show`, `hide` and `role` entries.
  - `show` and `hide` each take any stat the card draws; a stat in both is left out, and not
    fetched.
  - Fixed values match case-insensitively, and lists trim spaces and drop empty entries.
  - An empty boolean (`?hide_border`) is `true`; any other empty param is absent.
  - A param given twice is joined into one list, by the server and the anvil as by the CLI, through
    the new `queryOf` export.
  - A number is digits only, with an optional `px` on `card_width` and `border_radius`; widths,
    heights and counts must be at least 1.
  - WakaTime `api_domain` is a host and an optional port (1–65535); its `username` is one path segment.
  - `exclude_repo` takes `owner/name` or `name`, ignoring case, on every card.
  - Each api handler carries `PARAMS`, the kind and choices of every param it reads, and `COLOR_PARAM_KEYS`
    names the color params.
  - Renamed: `contribs_include_own_repos` → `include_own_repos`; `stats_format` and `display_format`
    → `value_format`, whose `percentages` is now `percent`.
  - Renamed stats: `contribs` → `contributed_to`, `all_time_contribs` → `contributed_to_all_time`,
    `prs_authored` → `prs_opened`, `issues_authored` → `issues_opened`, and org-activity's
    `discussions` → `discussions_started`.
  - Renamed: the top-languages and WakaTime cards' `hide` → `hide_langs`, so `hide` always names stats.
  - Renamed: `custom_title` → `title`, `role` → `affiliation`, `api_domain` → `wakatime_host`,
    `browser_rendering` → `wrap_description`.
  - `number_precision` reaches every card drawing stat rows, and the repo card's stars and forks follow
    `number_format`.
  - The org-activity card takes `from` and `to` like the other cards; `days` stays as the shorthand
    for the last N days, and naming both is an `invalid_param`.
  - Removed `wrap_description` (formerly `browser_rendering`): a description is always wrapped by the
    card, to `description_lines_count` lines.
  - Removed `line_height`: rows sit on each card's own spacing.
  - Removed `text_bold`: each card keeps its own value weight.
  - The stats card's `repo` and `owner` become one `scope` list of `owner/name` and `owner/*` entries;
    a bare name, more than ten entries, or a `scope` with nothing counted by search is an `invalid_param`,
    and each scoped line names its scope. `renderStatsCard` takes `scope` as an option, and reads the
    login off `StatsData`; `fetchStats` and `fetchRepoUserStats` take `scope` for `repo` and `owner`.

## 0.8.5

### 🐛 Fixes

- Keep the repo card's `show` stats clear of their values ([#222](https://github.com/stats-forge/github-stats-forge/pull/222) by [@marcalexiei](https://github.com/marcalexiei))

  Each column now places its values after its widest label, so a long label no longer runs into its
  number. A card drawing two columns defaults to the 500px width step instead of 430px.

## 0.8.4

### 🐛 Fixes

- Keep the top-languages donut inside the card and centred on its list ([#219](https://github.com/stats-forge/github-stats-forge/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  The ring no longer grows with `card_width`, and the card's height now fits whichever of the ring and the list is taller.

### 🔨 Build

- Regenerate the GraphQL documents with graphql 17 ([#210](https://github.com/stats-forge/github-stats-forge/pull/210) by [@marcalexiei](https://github.com/marcalexiei))

  Input objects in the query text gain inner spaces; what GitHub is asked is unchanged.

## 0.8.3

### ✨ Features

- Let the gist card's animation be turned off ([#191](https://github.com/stats-forge/github-stats-forge/pull/191) by [@marcalexiei](https://github.com/marcalexiei))

  `disable_animations=true` stops the fade-in, as it already does on the other cards.
  The card animates by default, which is what it did before.

- Animate the repository pin card, and let disable_animations stop it ([#189](https://github.com/stats-forge/github-stats-forge/pull/189) by [@marcalexiei](https://github.com/marcalexiei))

  The card was drawn without animation and nothing could change that. It now behaves like
  every other card: the fade-in plays by default, and `disable_animations=true` turns it off.

### 🔨 Build

- Update zod to 4.6.5 ([#202](https://github.com/stats-forge/github-stats-forge/pull/202) by [@marcalexiei](https://github.com/marcalexiei))

## 0.8.2

### ✨ Features

- **core:** Update language colors ([#157](https://github.com/stats-forge/github-stats-forge/pull/157) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

### 🐛 Fixes

- Resolve a language's color whatever its case ([#169](https://github.com/stats-forge/github-stats-forge/pull/169) by [@marcalexiei](https://github.com/marcalexiei))

  WakaTime and gist languages are not always spelled the way linguist spells them,
  and a casing difference drew the default gray instead of the language's brand color.

## 0.8.1

### 🐛 Fixes

- Retry a transport failure with the same token, after a backoff ([#149](https://github.com/stats-forge/github-stats-forge/pull/149) by [@marcalexiei](https://github.com/marcalexiei))

  A network error used to fail the card at once. The retryer now retries it with the same token
  after 100ms, 1s and 3s, and only then throws — as `upstream`, carrying the original as `cause`,
  rather than letting the runtime's own wording reach the card. A request the host's transport
  aborted is not retried, so a `fetch` timeout still means what it says.

- Center the stats card's rank ring in the space around it ([#146](https://github.com/stats-forge/github-stats-forge/pull/146) by [@marcalexiei](https://github.com/marcalexiei))

  The ring was centred in the gutter reserved for it,
  which left 20px between it and the stat values but 45px between it and the card's edge.
  It now sits halfway between the two.

- Center the wakatime compact layout's progress bar ([#145](https://github.com/stats-forge/github-stats-forge/pull/145) by [@marcalexiei](https://github.com/marcalexiei))

  The track was 5px narrower than the card's own padding allowed and the stacked
  segments were drawn from the card's edge rather than from the track's, so the bar
  sat off centre and its first language lost 25px to the mask.

### 📝 Docs

- Cut each README to a front door and link the documentation site ([#150](https://github.com/stats-forge/github-stats-forge/pull/150) by [@marcalexiei](https://github.com/marcalexiei))

## 0.8.0

### 💥 Breaking changes

- Hold the padding under a card's last row at 18px ([#123](https://github.com/stats-forge/github-stats-forge/pull/123) by [@marcalexiei](https://github.com/marcalexiei))

  Six cards sized themselves as `45 + (n + 1) * lheight`, so the spare row landed under the
  last one as bottom padding and grew with `line_height` — 24px on the stats, organization
  and activity cards, 22px on wakatime and 33px on top-languages, against a uniform 17px
  above the title. Height is now content plus `CARD_STYLE.padding.bottom`, and the measures
  `brand.ts` exports are one `CARD_STYLE` const read with dot notation.

### 🐛 Fixes

- Recover from the transient errors the all-time contributions walk provokes ([#121](https://github.com/stats-forge/github-stats-forge/pull/121) by [@marcalexiei](https://github.com/marcalexiei))

  A gateway timeout or `RESOURCE_LIMITS_EXCEEDED` now halves the request instead of failing the
  card, an empty body is retried rather than read through — which threw a `TypeError` — and a
  chunk leaves the queue only once it has resolved, so no range already counted is lost.

## 0.7.1

### 💥 Breaking changes

- Refuse a card asking for a stat the token may not read ([#113](https://github.com/stats-forge/github-stats-forge/pull/113) by [@marcalexiei](https://github.com/marcalexiei))

  GitHub answers a token refused issues with pull requests rather than an error, so the
  organization activity card drew the pull request count under both issue labels. It now checks
  what each search matched and fails with the new `forbidden` code, whose second line names the
  permission and the option that drops the stat instead — `hide=issues_opened,issues_closed`
  here, `show=members` on the organization card, which refuses the same way.

## 0.7.0

### ✨ Features

- Add the organization activity card ([#106](https://github.com/stats-forge/github-stats-forge/pull/106) by [@marcalexiei](https://github.com/marcalexiei))

  What an organization did over a window:
  pull requests opened and merged, issues opened and closed,
  and — behind `show` — discussions opened and commits authored.
  `days` sets the window, which ends today and defaults to 30.

### 🐛 Fixes

- Only read PAT_1, PAT_2, ... as tokens, in name order ([#108](https://github.com/stats-forge/github-stats-forge/pull/108) by [@marcalexiei](https://github.com/marcalexiei))

  The pattern was unanchored, so any variable ending in `PAT_` and digits (e.g., `AZURE_PAT_1`) in a shared env file or a compose stack was picked up and sent to GitHub as a bearer token.

## 0.6.0

### 💥 Breaking changes

- **core:** Enforce the allowlists, which were parsed and never checked ([#79](https://github.com/stats-forge/github-stats-forge/pull/79) by [@marcalexiei](https://github.com/marcalexiei))

  `ALLOWLIST` and `GIST_ALLOWLIST` are read into `CardConfig` and now enforced: the api handlers
  refuse an identity the deployment does not name, before anything is fetched,
  as a new `not_allowed` error code.
  Until now the lists were consulted nowhere, so a deployment configured with either served anyone
  who asked. **They are also renamed**, from the `WHITELIST` / `GIST_WHITELIST` the previous
  release read; a deployment still setting those is not pinned.

  It covers every GitHub login — `username`, and the organization card's `org` — and the gist
  card's `id`, matched case-insensitively because GitHub logins are, with the spaces around
  each entry ignored.
  It does not cover the wakatime card, whose `username` is a WakaTime profile rather than a
  GitHub login.

  Three smaller changes come with it:
  `ErrorCode` gains `not_allowed`, which a host branching on the union will want a case for;
  `no_tokens` is now `retryable`, the fix being a token on the next start rather than a query change;
  and a `PAT_` variable set to the empty string is now skipped rather than spending a retry.

## 0.5.0

### 💥 Breaking changes

- **core:** Keep the organization card when the token may not read members ([#68](https://github.com/stats-forge/github-stats-forge/pull/68) by [@marcalexiei](https://github.com/marcalexiei))

  `membersWithRole` needs the organization `Members` permission,
  which a GitHub App installation token does not carry by default.
  GitHub answers `FORBIDDEN` on that one field and still returns the organization,
  but the fetcher threw on any `errors` entry,
  so a token without the permission lost the whole card — including the stats it could read.
  That refusal is now tolerated: `publicMembers` comes back `null`
  and the card leaves the member row out, whether or not `show` asked for it.
  Any other GraphQL error still throws as before.

  `OrganizationData.publicMembers` is therefore `number | null`.

### ✨ Features

- **core:** Update language colors ([#75](https://github.com/stats-forge/github-stats-forge/pull/75) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

## 0.4.0

### ✨ Features

- **core:** Add an organization card ([#64](https://github.com/stats-forge/github-stats-forge/pull/64) by [@marcalexiei](https://github.com/marcalexiei))

  `org` draws an organization's description and what its public repositories add up to:
  how many there are, the stars, forks and watchers they hold between them,
  and how many issues and pull requests are open across them.
  `show` adds releases, commits, public members, the most common language and the founding year.

  `fetchOrganization` is the fetcher behind it, exported with its `OrganizationData`.
  It reads public, non-fork repositories most-starred first and walks at most five pages of 100,
  so `truncated` says when the totals it summed are a lower bound.

- **core:** Interpolate translations, and give each card its own locale table ([#61](https://github.com/stats-forge/github-stats-forge/pull/61) by [@marcalexiei](https://github.com/marcalexiei))

  A wording carries the values drawn into it as `{name}` placeholders,
  so word order and the possessive belong to the translation rather than to the card.
  Where the wording depends on a number it writes a form per plural category,
  picked by the locale's own rules — which is what makes a single contribution
  read `1 contribution` rather than `1 contributions`.

  `src/translations.ts` is gone: each card is now a folder holding its renderer and its
  `locales.ts`, and the tables are plain data instead of functions rebuilt on every render.

### ♻️ Refactors

- **core:** Draw a card's text through `localize` ([#65](https://github.com/stats-forge/github-stats-forge/pull/65) by [@marcalexiei](https://github.com/marcalexiei))

  A card binds its locale table to the requested locale once and then names each wording
  where it draws it — `t.title({ name, apostrophe })`, one function per key, taking exactly
  the values that key's wording declares. A key carries no card name in front of it any
  more, since the table it belongs to is named at the top of the card rather than at every
  call site. The `lastYear` wording, which two cards draw, moves to a table of its own in
  `common/`, so no card reads another card's translations. The rendered SVG is unchanged.

## 0.3.0

### 🐛 Fixes

- **core:** Point the error card's report link at this project ([#58](https://github.com/stats-forge/github-stats-forge/pull/58) by [@marcalexiei](https://github.com/marcalexiei))

  The inherited text pointed at a shortener that redirects to the upstream project,
  so every reported bug went to the wrong repository.
  It now reads `File an issue at https://tinyurl.com/stats-forge-bug`,
  on its own line under the message because it no longer fits beside the title.

## 0.2.0

### 💥 Breaking changes

- **core:** Draw every card from one type scale, with a title icon and a banded header ([#51](https://github.com/stats-forge/github-stats-forge/pull/51) by [@marcalexiei](https://github.com/marcalexiei))

  `common/brand.ts` owns the font stack, the type scale, the weights and the widths,
  so a card composes from it rather than writing a `font` shorthand of its own.
  Every card now has a banded header:

  - a tint behind the title that follows the card's own corners
  - a title icon distinct per card, and a short rule beneath that icon
  - both drawn in the theme's icon color so they read against the title

  Default widths snap to 300, 400 or 500:

  - `stats` moves from 287 to 300 and, with its rank, from 450 to 500,
  - `contributedTo` from 450 to 500, `wakatime` from 495 to 500,
  - `donut` layout from 350 to 400.
    Pass `card_width` to keep a card at the size it is.

- **core:** Count the `stats` and `contributedTo` cards within a date range ([#47](https://github.com/stats-forge/github-stats-forge/pull/47) by [@marcalexiei](https://github.com/marcalexiei))

  `from` and `to` replace `commits_year`, and give the `contributedTo` card the same pair.
  Each accepts `2024`, `2024-03` or `2024-03-15` and covers the whole of what it names,
  so `from=2024` starts on the 1st of January and `to=2024` ends on the 31st of December.
  Either end may be left open;
  a date outside 2008 through this year, or a `from` after its `to`, is rejected.

  `commits_year` also counted a day too many:
  GitHub reads an omitted `to` as a year after `from`,
  so `?commits_year=2024` included the 1st of January 2025.

- **core:** Gather each card's accepted option values into one `OPTIONS` object ([#46](https://github.com/stats-forge/github-stats-forge/pull/46) by [@marcalexiei](https://github.com/marcalexiei))

  Every handler now carries `OPTIONS`, keyed by the query param each set governs:
  `stats.OPTIONS.rank_icon`, `topLangs.OPTIONS.layout`, `wakatime.OPTIONS.display_format`.
  This replaces the flat properties, so `stats.RANK_ICONS` becomes `stats.OPTIONS.rank_icon`,
  `topLangs.LAYOUTS` becomes `topLangs.OPTIONS.layout`,
  and `wakatime.DISPLAY_FORMATS` becomes `wakatime.OPTIONS.display_format`.

  It also covers the comma-separated params, which had no published list at all:
  `show`, `hide` and `role`, so a UI can offer their values the way it offers an enum's.
  The values live on the render function that draws them and the handler forwards them,
  so what renders, what validates and what a UI offers cannot drift apart.

### ✨ Features

- **core:** Put every card's remaining English text through `I18n` ([#49](https://github.com/stats-forge/github-stats-forge/pull/49) by [@marcalexiei](https://github.com/marcalexiei))

  The `contributedTo` and gist cards read their words from a locale table now
  and accept `locale`, as do the stats card's `Rank` label
  and the repo card's missing description and unspecified language.

  `I18n#t` falls back to the English string when a locale has no entry for a key,
  so a key can be written in English and translated later —
  before, such a key threw and failed the whole card.

- **core:** Add the `contributedTo` card ([#44](https://github.com/stats-forge/github-stats-forge/pull/44) by [@marcalexiei](https://github.com/marcalexiei))

  The repositories a user has contributed to, all-time, ranked, with a mark per
  contribution year showing which ones each repository got. It reuses the walk `stats`
  already runs for `all_time_contributed_to`, so it costs no extra request.

  `contributions` counts commit-days, not commits: GitHub groups commit contributions by
  day.

### ♻️ Refactors

- **core:** Share one handler shape across the api endpoints ([#48](https://github.com/stats-forge/github-stats-forge/pull/48) by [@marcalexiei](https://github.com/marcalexiei))

  Every endpoint is now `cardHandler(schema, render)`,
  so the color pass, the query parse and the error card are written once rather than in each handler.
  The fetchers classify a GraphQL `NOT_FOUND` through the same helper,
  `clampValue` and `buildSearchFilter` take the typed values their callers already pass,
  and `measureText` no longer rebuilds its width table on every call.

## 0.1.0

### 💥 Breaking changes

- **core:** Build cards from a node model instead of template literals ([#30](https://github.com/stats-forge/github-stats-forge/pull/30) by [@marcalexiei](https://github.com/marcalexiei))

  A card is assembled as a tree, then serialized once at the end:
  `el(tag, attributes, ...children)` for elements, `rule` and `atRule` for the stylesheet.
  Nothing in the package concatenates markup any more.

  An attribute or child that resolves to `undefined` is simply not written.
  That removes what the template literals used to leave behind: blank lines, stray indentation,
  and gaps where an attribute was omitted. Cards come out one element per line,
  two spaces per nesting level.

  Three things a consumer may notice. A `<g>` carrying only `transform="translate(0, 0)"` is gone,
  as is the one `flexLayout` wrapped around a lone item:
  reaching into the SVG by structure rather than by `data-testid` may need adjusting.
  Text is escaped by the serializer,
  so a literal `&[#38](https://github.com/stats-forge/github-stats-forge/issues/38);` in a description now renders as `&[#38](https://github.com/stats-forge/github-stats-forge/issues/38);` rather than `&`.
  And rendering costs 1.5x to 2.6x what string concatenation did, 12-18us per card,
  which sits behind a GitHub API call either way.

- **core:** Generate the emoji map from GitHub's own shortcodes ([#32](https://github.com/stats-forge/github-stats-forge/pull/32) by [@marcalexiei](https://github.com/marcalexiei))

  `emoji-name-map` is gone,
  replaced by a table generated from `emojibase-data` that matches GitHub's own list exactly.
  649 more shortcodes resolve, every country flag among them,
  and 158 gain the presentation selector they were missing: `:coffee:` is `☕️`, not `☕`.
  `:+1:` and `:-1:` render for the first time.

- **core:** Remove the package root entry point ([#15](https://github.com/stats-forge/github-stats-forge/pull/15) by [@marcalexiei](https://github.com/marcalexiei))

  `@stats-forge/github-stats-forge-core` no longer resolves —
  every export it carried was already reachable from a subpath, so the subpath is now the only way in:

  - `stats`, `pin`, `topLangs`, `gist`, `wakatime`, `CardConfig`, `PersonalAccessToken`, `FetchLike`,
    `ApiResult`, `ApiError`, `themes`, `ThemeName` → `@stats-forge/github-stats-forge-core/api`
  - `fetchWakatimeStats`, `retryer` → `@stats-forge/github-stats-forge-core/fetchers`

- **core:** Remove the `/cards` entry point ([#15](https://github.com/stats-forge/github-stats-forge/pull/15) by [@marcalexiei](https://github.com/marcalexiei))

  `@stats-forge/github-stats-forge-core/cards` no longer resolves. Nothing consumed it —
  the api handlers render internally, and a host that wants a card asks the handler for one.

  The card data shapes it re-exported — `GistData`, `Lang`, `RepositoryData`, `StatsData`,
  `TopLangData`, `WakaTimeData` —
  are still available from `@stats-forge/github-stats-forge-core/fetchers`,
  and each card's accepted values still ride on its handler (`stats.RANK_ICONS`, `topLangs.LAYOUTS`,
  `wakatime.DISPLAY_FORMATS`). The render functions themselves, `renderError`,
  and the `CardOptions` / `CommonCardOptions` types are now internal.

- **core:** Modernize card style ([#29](https://github.com/stats-forge/github-stats-forge/pull/29) by [@marcalexiei](https://github.com/marcalexiei))

  - The default `border_radius` is `8`, up from `4.5`.
  - A theme that names no `border_color` derives one from its own background,
    so a dark card no longer gets the light `#e4e2e2` hairline.
    A color from the theme or the query wins.
  - Animations honour `prefers-reduced-motion: reduce`, and the stat rows arrive sooner.

  `border_radius=4.5` and `border_color=e4e2e2` bring the old style back.

- Narrow the supported Node range to `^24 || >=26` ([#17](https://github.com/stats-forge/github-stats-forge/pull/17) by [@marcalexiei](https://github.com/marcalexiei))

  `engines.node` was `>=24`, so Node 25 no longer qualifies.
  It is an odd-numbered line that never reaches LTS,
  and dropping it keeps the supported set to the two versions CI runs.

  Runtime dependencies move too: `zod` to `^4.5.4` in core,
  and `@inquirer/prompts` to `8.7.0` in the CLI.

### ✨ Features

- **core:** Update language colors ([#27](https://github.com/stats-forge/github-stats-forge/pull/27) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

### 🐛 Fixes

- **core:** Count the repositories a language appears in correctly ([#33](https://github.com/stats-forge/github-stats-forge/pull/33) by [@marcalexiei](https://github.com/marcalexiei))

  `fetchTopLanguages` accumulated `count` in one variable shared by every language,
  so a repeat only counted correctly while a language's repositories arrived together. Interleaved —
  HTML, javascript, HTML, javascript —
  the second HTML read the counter javascript had just left behind,
  and reported 3 repositories instead of 2.
  Each language's count and size now come off that language's own entry,
  which makes the result independent of the order the repositories are visited in.

  `count_weight` multiplies this figure into the size a card sorts and draws by,
  and it defaults to 0 — so a default card is unchanged,
  and only one passing `count_weight` can reorder.

  Ported from upstream `github-stats-extended` 92e0185d ([#546](https://github.com/stats-forge/github-stats-forge/issues/546)), which fixes [#544](https://github.com/stats-forge/github-stats-forge/issues/544).

- **core:** Reject malformed GitHub usernames at the api boundary ([#31](https://github.com/stats-forge/github-stats-forge/pull/31) by [@marcalexiei](https://github.com/marcalexiei))

  `username` was only checked against the safe character set,
  so a login GitHub could never issue still reached the fetchers: `-user`, `a--b`,
  anything longer than 39 characters.
  The stats, top-languages and pin endpoints now check its shape through `usernameParam`,
  which rejects it as `invalid_param` before any request is made.

  Drops the `github-username-regex` dependency and its `declare module` shim:
  the package's whole contents were the one regex literal now in `common/constants.ts`,
  shared with the guard in `totalItemsFetcher`.

### ♻️ Refactors

- Import relative modules with their real `.ts` extension ([#42](https://github.com/stats-forge/github-stats-forge/pull/42) by [@marcalexiei](https://github.com/marcalexiei))

  A relative specifier now names the file that exists, and `tsc` rewrites it to `.js` on emit,
  so the published JavaScript is unchanged. The declarations keep the `.ts` specifier,
  which TypeScript resolves to the sibling `.d.ts`; `attw` and `publint` check it on every CI run.

- **core:** Break the `fmt` ↔ `render` import cycle ([#34](https://github.com/stats-forge/github-stats-forge/pull/34) by [@marcalexiei](https://github.com/marcalexiei))

  `wrapTextMultiline` wraps text through `splitWrappedText`,
  so it belongs next to it in `common/render.ts` rather than in `common/fmt.ts`.
  `fmt.ts` now imports nothing and `render.ts` keeps its one-way import of `kFormatter`.
  Both modules are internal, so nothing a consumer imports has moved.

## 0.0.2

### 👷 CI

- Publish with npm trusted publishing (OIDC) ([`b04612a`](https://github.com/stats-forge/github-stats-forge/commit/b04612ac2c951bbaf82d446bf1826d58f63e27fb) by [@marcalexiei](https://github.com/marcalexiei))

  Releases mint their npm credentials from the workflow's OIDC token, so they carry
  provenance and there is no publish token to rotate. Neither package's API changes.
