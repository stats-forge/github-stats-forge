# @stats-forge/github-stats-forge-core

## 0.19.0

### Minor Changes

- [#523](https://github.com/stats-forge/github-stats-forge/pull/523) [`d1650bc`](https://github.com/stats-forge/github-stats-forge/commit/d1650bcf204e9cf72f2f1936edb5915c1e2b99d6) - fix!: refuse an owner in the pin card's `repo`, which drew repositories an `ALLOWLIST` never named

  `repo` is the repository's name alone; the owner is `username`.

- [#576](https://github.com/stats-forge/github-stats-forge/pull/576) [`35b726b`](https://github.com/stats-forge/github-stats-forge/commit/35b726b6a2cd73c9a3a8f29caf74978b15f32f01) - refactor!: drop THEME_PARAM_VALUES and isThemeName from ./themes

  Import them from @stats-forge/card-kit instead.

- [#518](https://github.com/stats-forge/github-stats-forge/pull/518) [`43ff2ff`](https://github.com/stats-forge/github-stats-forge/commit/43ff2ffe7b798b659d4a96e57e473ec2f52a288b) - feat: count only the repositories last pushed to in a range on the top languages card, with `pushed_from` and `pushed_to`

### Patch Changes

- [#595](https://github.com/stats-forge/github-stats-forge/pull/595) [`047ae15`](https://github.com/stats-forge/github-stats-forge/commit/047ae15baf4a0acf2537b379e6ee5273aa03c33f) - build: update @stats-forge/card-kit to ^0.2.0

- [#519](https://github.com/stats-forge/github-stats-forge/pull/519) [`0e280bb`](https://github.com/stats-forge/github-stats-forge/commit/0e280bb346ca6cd868823232f6e01f5474c63ec4) - feat: update language colors

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

- [#517](https://github.com/stats-forge/github-stats-forge/pull/517) [`74e83eb`](https://github.com/stats-forge/github-stats-forge/commit/74e83eb4e731baf438e0af7d94b06d312f37dbaa) - feat: update language colors

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

- [#529](https://github.com/stats-forge/github-stats-forge/pull/529) [`b5345cd`](https://github.com/stats-forge/github-stats-forge/commit/b5345cdeb41d62beb51f023813fc274e82184221) - fix: reject an organization activity `from` after today when no `to` is given, which drew a window ending before it started

- [#528](https://github.com/stats-forge/github-stats-forge/pull/528) [`b6928e5`](https://github.com/stats-forge/github-stats-forge/commit/b6928e5277f88cca0b87c1ccfb470415935b56e0) - fix: leave `exclude_repo` and `EXCLUDE_REPO` repositories out of the stats card's `contributed_to_all_time`

- [#524](https://github.com/stats-forge/github-stats-forge/pull/524) [`ca5c0c0`](https://github.com/stats-forge/github-stats-forge/commit/ca5c0c0ae6844f662d7fdea5d3942daf8ea6481a) - fix: count the stats card's `contributions` within `from` and `to`, as its commits are, and name the range on the row

- [#531](https://github.com/stats-forge/github-stats-forge/pull/531) [`c062a3b`](https://github.com/stats-forge/github-stats-forge/commit/c062a3b93352423a487f0e3684711aaf9340e642) - fix: draw the stats card under `include_all_commits` for an account GitHub's commit search will not look up, summing its yearly commit contributions instead

- [#569](https://github.com/stats-forge/github-stats-forge/pull/569) [`84b55f7`](https://github.com/stats-forge/github-stats-forge/commit/84b55f71d721b847c863988d3bd61d3299f70adc) - refactor: let a failed search count propagate without logging it twice

- [#532](https://github.com/stats-forge/github-stats-forge/pull/532) [`1df054a`](https://github.com/stats-forge/github-stats-forge/commit/1df054a7692c0f5b3a5ef285e376246085aa7d5e) - fix: count the stats card's `reviews` within `from` and `to`, as its commits are, and name the range on the row

  A card with `from` or `to` ranks on the reviews of that range rather than of the last year, so its rank may move.

## 0.18.0

### Minor Changes

- [#504](https://github.com/stats-forge/github-stats-forge/pull/504) [`a417c6b`](https://github.com/stats-forge/github-stats-forge/commit/a417c6be6cf98894992a43b7065667c56a0d9cb0) - fix!: fetch WakaTime stats only from the hosts `CardConfig.wakatimeHosts` lists, `wakatime.com` alone by default

  Pass `wakatimeHosts`, or set `WAKATIME_HOSTS` where `fromEnv` or the CLI reads it, to keep a self-hosted WakaTime.

### Patch Changes

- [#508](https://github.com/stats-forge/github-stats-forge/pull/508) [`d1aac65`](https://github.com/stats-forge/github-stats-forge/commit/d1aac65db58998c0ba64b783e82996a67b137803) - build: update @stats-forge/card-kit to ^0.1.2

- [#502](https://github.com/stats-forge/github-stats-forge/pull/502) [`3ee181f`](https://github.com/stats-forge/github-stats-forge/commit/3ee181f7126717fdeb492cf5e191b746937c219d) - fix: move to the next token when GitHub's REST API answers a rate limit

- [#506](https://github.com/stats-forge/github-stats-forge/pull/506) [`00bef42`](https://github.com/stats-forge/github-stats-forge/commit/00bef42ab4c16413980f92c9e5be0511d9791a03) - fix: keep the type in the search links of the stats and repo cards, which an escaped `&` dropped

- [#497](https://github.com/stats-forge/github-stats-forge/pull/497) [`fe3b010`](https://github.com/stats-forge/github-stats-forge/commit/fe3b0104dfc4ca9c179ef2e3f283a2bce35d2367) - feat: update language colors

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

- [#504](https://github.com/stats-forge/github-stats-forge/pull/504) [`a417c6b`](https://github.com/stats-forge/github-stats-forge/commit/a417c6be6cf98894992a43b7065667c56a0d9cb0) - fix: follow no redirect from a WakaTime host

- [#503](https://github.com/stats-forge/github-stats-forge/pull/503) [`8c498b3`](https://github.com/stats-forge/github-stats-forge/commit/8c498b3c97a1efbf576c2327529fe134e57b0372) - fix: draw no NaN on the top languages and WakaTime cards when every language's share is zero

## 0.17.0

### Minor Changes

- [#474](https://github.com/stats-forge/github-stats-forge/pull/474) [`b953d72`](https://github.com/stats-forge/github-stats-forge/commit/b953d72bea939831bf412d5162d0ce37edeedfb8) - fix!: draw the organization card for large organizations, which GitHub timed out on

  `fetchOrganization` counts releases and commits only under `include_releases` and `include_commits`, and returns `null` for them otherwise.

- [#485](https://github.com/stats-forge/github-stats-forge/pull/485) [`d5a00b8`](https://github.com/stats-forge/github-stats-forge/commit/d5a00b8c4fb5ceebb1d15d948c688f8feea40ff9) - feat: count up to 1000 repositories on the top languages card, paging through 100 at a time

- [#487](https://github.com/stats-forge/github-stats-forge/pull/487) [`997b5ac`](https://github.com/stats-forge/github-stats-forge/commit/997b5ac5c27488e62c464f31209180afbcbfecc6) - fix!: show a language's bytes on the top languages card with `value_format=bytes`, not its weighted size

  A `Lang` carries its raw `bytes` beside the weighted `size`.

### Patch Changes

- [#488](https://github.com/stats-forge/github-stats-forge/pull/488) [`fe259a4`](https://github.com/stats-forge/github-stats-forge/commit/fe259a4cbc8b7d066d2b4530238f98ee29bd24d3) - fix: draw the donut's ring when one language rounds to 100% of the top languages card

- [#489](https://github.com/stats-forge/github-stats-forge/pull/489) [`340eafb`](https://github.com/stats-forge/github-stats-forge/commit/340eafb9575b7a8eb6a7b7d95b420844c36c2733) - fix: treat `card_width=300` on the top languages card as asked for, like any other width

- [#484](https://github.com/stats-forge/github-stats-forge/pull/484) [`c87e2b8`](https://github.com/stats-forge/github-stats-forge/commit/c87e2b85e7781fa631f1fafa536f7bc15528078a) - fix: count the most recently pushed repositories on the top languages card, not the oldest hundred

## 0.16.0

### Minor Changes

- [#457](https://github.com/stats-forge/github-stats-forge/pull/457) [`f1bc518`](https://github.com/stats-forge/github-stats-forge/commit/f1bc5185df571fe1c593c4f43be56d6ed1637878) - refactor!: draw the cards with `@stats-forge/card-kit`, which now holds the frame, themes and query-string boundary

  `CardError.fromGraphQL` is gone, and `CardError` and the themes are the kit's, re-exported unchanged.

- [#450](https://github.com/stats-forge/github-stats-forge/pull/450) [`e877a1a`](https://github.com/stats-forge/github-stats-forge/commit/e877a1aa2958bd84b3822f12daa53d509d752730) - feat: add `CardConfig`'s `logger`, taking the diagnostics core wrote to `console`; the server logs them as JSON lines and the CLI on stderr

- [#454](https://github.com/stats-forge/github-stats-forge/pull/454) [`eb125eb`](https://github.com/stats-forge/github-stats-forge/commit/eb125ebf81f7d88d88aec17b638fd458f0f79da1) - feat: add `CardConfig`'s `githubApiUrl`, read from `GITHUB_API_URL`, to draw the cards from a GitHub Enterprise Server

- [#440](https://github.com/stats-forge/github-stats-forge/pull/440) [`7a32f88`](https://github.com/stats-forge/github-stats-forge/commit/7a32f882298b0dfd5af68bf7d8ccfea48fb89d06) - feat: lay the stats card's rows out in two columns with `layout=columns`

- [#441](https://github.com/stats-forge/github-stats-forge/pull/441) [`6317c5b`](https://github.com/stats-forge/github-stats-forge/commit/6317c5b342a470ceeceff9bd5b43561f097e5ba1) - feat: pick the WakaTime card's window with `range`, from the last 7 days to all time

### Patch Changes

- [#459](https://github.com/stats-forge/github-stats-forge/pull/459) [`9d3dce9`](https://github.com/stats-forge/github-stats-forge/commit/9d3dce962ce277f6a6b4d9102c36d26a55f0745a) - fix: rename the source export condition to `@github-stats-forge/source`, so another workspace's `@stats/source` no longer loads TypeScript from `node_modules`

## 0.15.0

### Minor Changes

- [#404](https://github.com/stats-forge/github-stats-forge/pull/404) [`4cbfe57`](https://github.com/stats-forge/github-stats-forge/commit/4cbfe575879002c87abd3b030e583d6fdfa23740) - feat: accept `locale=ko`, the standard code for Korean, drawing the same text as `kr`

- [#408](https://github.com/stats-forge/github-stats-forge/pull/408) [`f715ce6`](https://github.com/stats-forge/github-stats-forge/commit/f715ce6759885dd9fa8d737d0c1ac3c9dc383b91) - feat: offer `locale` as a list of the available codes, so the CLI and the anvil let you pick one

- [#411](https://github.com/stats-forge/github-stats-forge/pull/411) [`a95c354`](https://github.com/stats-forge/github-stats-forge/commit/a95c35429afca317e35352f5ef9fca671a31872e) - feat: write a figure's decimals with the locale's separator, as `1,2k` for `locale=de`

- [#407](https://github.com/stats-forge/github-stats-forge/pull/407) [`21b9e5d`](https://github.com/stats-forge/github-stats-forge/commit/21b9e5d0fe1240c3c4d68445c7a6441c5320b66f) - feat: list Korean, Chinese, Nepali and Swedish under their standard codes `ko`, `zh-cn`, `ne` and `sv`; `kr`, `cn`, `np` and `se` still draw them, and `zh` and `uk` are accepted

### Patch Changes

- [#416](https://github.com/stats-forge/github-stats-forge/pull/416) [`5ba3ff1`](https://github.com/stats-forge/github-stats-forge/commit/5ba3ff124dd01062c7cc9c5da0e10864b7b3a40a) - refactor: build each card's count formatter once from its options

- [#412](https://github.com/stats-forge/github-stats-forge/pull/412) [`dc85246`](https://github.com/stats-forge/github-stats-forge/commit/dc85246905fbf45eb29cbea47cb21b77593cc820) - refactor: drop the stats card's long-locale spacing, which the measured value column already overrode

- [#417](https://github.com/stats-forge/github-stats-forge/pull/417) [`fe8ca32`](https://github.com/stats-forge/github-stats-forge/commit/fe8ca325e24f0bb048ef58d7d1d03499901c53ed) - refactor: build the top languages card's value formatter once from its options

- [#410](https://github.com/stats-forge/github-stats-forge/pull/410) [`2cedfe9`](https://github.com/stats-forge/github-stats-forge/commit/2cedfe9d01f8ac3ef4d3ae0aaa146a4db9d68350) - refactor: type a card's `locale` as a listed code, refusing a translation under any other at compile time

- [#414](https://github.com/stats-forge/github-stats-forge/pull/414) [`6f5c961`](https://github.com/stats-forge/github-stats-forge/commit/6f5c961b298ec38f45068ff96599f9999795c2f2) - refactor: group each card's translations by locale, refusing at compile time a key or placeholder English lacks

- [#425](https://github.com/stats-forge/github-stats-forge/pull/425) [`b1fd694`](https://github.com/stats-forge/github-stats-forge/commit/b1fd6944f3b09368d73d2cecdec9c1ad934e9243) - fix: draw the percentile ring's `Top` from the stats card's translations, so a locale can translate it

- [#415](https://github.com/stats-forge/github-stats-forge/pull/415) [`f9294f4`](https://github.com/stats-forge/github-stats-forge/commit/f9294f4d0b9d4cb6fa5308161519c135f354b4ef) - feat: update language colors

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

- [#406](https://github.com/stats-forge/github-stats-forge/pull/406) [`32167b8`](https://github.com/stats-forge/github-stats-forge/commit/32167b8222e791af72a429828045ff05c2de4f39) - fix: title a rank-only stats card with its rank in every locale, falling back to English where the translation said "stats"

- [#409](https://github.com/stats-forge/github-stats-forge/pull/409) [`7ab691c`](https://github.com/stats-forge/github-stats-forge/commit/7ab691cd7f579968a3c7b77fa8eb241e2acbbc90) - refactor: resolve a locale's case and alias in the api, so a card only reads a listed code

- [#419](https://github.com/stats-forge/github-stats-forge/pull/419) [`612b602`](https://github.com/stats-forge/github-stats-forge/commit/612b6029aabbc48fa74c9f808be5c0a531040568) - refactor: build the stats card's percent formatter once from its options

- [#418](https://github.com/stats-forge/github-stats-forge/pull/418) [`cbddc81`](https://github.com/stats-forge/github-stats-forge/commit/cbddc812b2f4e3bbf07b422fb344b57513ae4127) - refactor: build the WakaTime card's value formatter once from its options

## 0.14.0

### Minor Changes

- [#401](https://github.com/stats-forge/github-stats-forge/pull/401) [`1fb82fa`](https://github.com/stats-forge/github-stats-forge/commit/1fb82faad5e9eb1a0214b055b5d5e2e50df71334) - feat!: give `ApiError` a `reason` and a printable `text`, and let a host word its own advice through `CardConfig.hints`

  The second lines of `tokens_missing`, `tokens_rejected` and `rate_limited` no longer assume the hosted server; pass `hints` to give your own.

### Patch Changes

- [#401](https://github.com/stats-forge/github-stats-forge/pull/401) [`1fb82fa`](https://github.com/stats-forge/github-stats-forge/commit/1fb82faad5e9eb1a0214b055b5d5e2e50df71334) - fix: offer no issue link on the error card for a missing or rejected GitHub token, which is the host's to fix

- [#402](https://github.com/stats-forge/github-stats-forge/pull/402) [`9a9519f`](https://github.com/stats-forge/github-stats-forge/commit/9a9519f00ddde15fe216d7b8cdd98ec84cc7d78d) - fix: draw the organization card when the token may not read its members, rather than reporting the organization not found

- [#401](https://github.com/stats-forge/github-stats-forge/pull/401) [`1fb82fa`](https://github.com/stats-forge/github-stats-forge/commit/1fb82faad5e9eb1a0214b055b5d5e2e50df71334) - refactor: have each failure say whether it is retryable, rather than reading it off its code

## 0.13.3

### Patch Changes

- [#393](https://github.com/stats-forge/github-stats-forge/pull/393) [`a3440c2`](https://github.com/stats-forge/github-stats-forge/commit/a3440c29174da179fe3b06925799a516da56e51e) - fix: accept a GitHub login with a leading, trailing or doubled hyphen, as older accounts have

- [#392](https://github.com/stats-forge/github-stats-forge/pull/392) [`dd48220`](https://github.com/stats-forge/github-stats-forge/commit/dd48220bf41ef671040df8c641766cb450294332) - fix: write each top-languages slice's share as `data-size`, a valid attribute, rather than `size`

## 0.13.2

### Patch Changes

- [#390](https://github.com/stats-forge/github-stats-forge/pull/390) [`efe1c3c`](https://github.com/stats-forge/github-stats-forge/commit/efe1c3c1d1aa8ebc5c34368698bb96e37c1b5d4b) - fix: keep the stats card's rank ring and the bars' glowing tips sharp in Safari on a retina screen, over a fainter glow

## 0.13.1

### Patch Changes

- [#386](https://github.com/stats-forge/github-stats-forge/pull/386) [`05d0264`](https://github.com/stats-forge/github-stats-forge/commit/05d02642503c20ed3d1e295309810fa2d5e7aad7) - fix: calm the cards, with a fainter corner glow and title band and a tighter glow on the rank ring

- [#385](https://github.com/stats-forge/github-stats-forge/pull/385) [`e9937c6`](https://github.com/stats-forge/github-stats-forge/commit/e9937c6f793c004c583183ac6d7775b31641a699) - fix: keep a card's title, rank and totals sharp in Safari on a retina screen, drawing them in one color

## 0.13.0

### Minor Changes

- [#364](https://github.com/stats-forge/github-stats-forge/pull/364) [`cf8d0fc`](https://github.com/stats-forge/github-stats-forge/commit/cf8d0fc91b38bc87e3e1d78598b7be07b119dd18) - feat!: give every card the forge look: a heat-gradient title and trail, a corner glow and a 14px radius

  The themes are replaced by `ember`, `cobalt`, `verdigris`, `magma` and `brass`, each `_light` and `_dark`, plus `transparent`.

- [#372](https://github.com/stats-forge/github-stats-forge/pull/372) [`4483168`](https://github.com/stats-forge/github-stats-forge/commit/4483168f9d1c4b22794e53f975ef0bbb1fbd1146) - feat: draw the organization activity card's pull requests and issues as one row each, over a bar comparing what was done with what was opened

- [#373](https://github.com/stats-forge/github-stats-forge/pull/373) [`073f306`](https://github.com/stats-forge/github-stats-forge/commit/073f306a273a0520c0c5e7667ea083240531294e) - feat: add the organization calendar card, an organization's weeks as a row of heat, at `/api/org-calendar`

- [#370](https://github.com/stats-forge/github-stats-forge/pull/370) [`83e9051`](https://github.com/stats-forge/github-stats-forge/commit/83e9051a52b44aed5f839898d834daa6750efb4b) - feat: bring back seven of the original palettes as quiet themes, with no corner glow and a fainter band

  `default` returns as `classic`, and `solarized-light` and `solarized-dark` as `solarized_light` and `solarized_dark`; the other four keep their names.

- [#367](https://github.com/stats-forge/github-stats-forge/pull/367) [`bf43ee1`](https://github.com/stats-forge/github-stats-forge/commit/bf43ee145a9f49ad09f07cf60be901ac4bed4d38) - feat: narrow every card's side padding to 18px, and keep 12px above a card whose title is hidden

- [#366](https://github.com/stats-forge/github-stats-forge/pull/366) [`8505a70`](https://github.com/stats-forge/github-stats-forge/commit/8505a7032c39c7ddc9a4c693ae077b0a80c45229) - feat!: take one theme, or a `light,dark` pair, as the only color option

  The color params and `theme_light`/`theme_dark` are gone: a pair such as `theme=ember_light,ember_dark`, the default, follows the viewer's color scheme. Adds `github_light`, `github_dark` and `github_dark_dimmed`.

- [#367](https://github.com/stats-forge/github-stats-forge/pull/367) [`bf43ee1`](https://github.com/stats-forge/github-stats-forge/commit/bf43ee145a9f49ad09f07cf60be901ac4bed4d38) - feat: draw a heat band behind every title, and keep the same air above the title as below the last row

- [#370](https://github.com/stats-forge/github-stats-forge/pull/370) [`83e9051`](https://github.com/stats-forge/github-stats-forge/commit/83e9051a52b44aed5f839898d834daa6750efb4b) - feat: lead the WakaTime card with the range's total time and daily average, and draw its bar tracks in the theme's track color

### Patch Changes

- [#376](https://github.com/stats-forge/github-stats-forge/pull/376) [`6ca61f0`](https://github.com/stats-forge/github-stats-forge/commit/6ca61f02a547aa61ce0dc0b2896a5abf1ab65db7) - fix: leave the "file an issue" line off a card for a user, organization, repository or gist that does not exist

- [#367](https://github.com/stats-forge/github-stats-forge/pull/367) [`bf43ee1`](https://github.com/stats-forge/github-stats-forge/commit/bf43ee145a9f49ad09f07cf60be901ac4bed4d38) - fix: centre the stats card's rank ring on its rows

- [#378](https://github.com/stats-forge/github-stats-forge/pull/378) [`202c1c9`](https://github.com/stats-forge/github-stats-forge/commit/202c1c9f55ed0ebe1c1248fa21487212adb10b00) - fix: draw an upstream error card, not a crash, when GitHub answers a GraphQL request with something other than JSON

## 0.12.0

### Minor Changes

- [#354](https://github.com/stats-forge/github-stats-forge/pull/354) [`5800e80`](https://github.com/stats-forge/github-stats-forge/commit/5800e800cf67c2581c0714ae78e482fe1dbf5eb3) - feat: accept `1`/`0` and `on`/`off` for boolean params, beside `true`/`false`

- [#340](https://github.com/stats-forge/github-stats-forge/pull/340) [`2b679cd`](https://github.com/stats-forge/github-stats-forge/commit/2b679cda913442276971a6d6e95171e3b6261602) - feat: add `CardConfig`'s `requestTimeoutMs`, failing a request still waiting after that many milliseconds

- [#351](https://github.com/stats-forge/github-stats-forge/pull/351) [`a9e2d2c`](https://github.com/stats-forge/github-stats-forge/commit/a9e2d2cf2e2b2c50e854c767c5d88f0f6ca8d449) - refactor!: ask the fetchers for search counts with one `searches` list
  `fetchStats`, `fetchRepo` and `fetchRepoUserStats` take `searches: ['prs_opened', …]` in place of the five `include_prs_*`/`include_issues_*` flags; `ownerAffiliations` takes `RepositoryAffiliation` values only.

### Patch Changes

- [#348](https://github.com/stats-forge/github-stats-forge/pull/348) [`15b4c78`](https://github.com/stats-forge/github-stats-forge/commit/15b4c7871a5853e8555e05104c77b56d94a9f7c5) - refactor: write a card's dark color scheme as only the declarations that differ from its light one

- [#346](https://github.com/stats-forge/github-stats-forge/pull/346) [`83ad9d9`](https://github.com/stats-forge/github-stats-forge/commit/83ad9d93bdc3f9384480b48e3a437c8494af924d) - fix: refuse a gradient in any color but the background as `invalid_param`, rather than failing the whole request

- [#334](https://github.com/stats-forge/github-stats-forge/pull/334) [`c04009c`](https://github.com/stats-forge/github-stats-forge/commit/c04009cbc7bb3baa8ea3d20e390e42cb75e4e219) - feat: update emoji map

  Regenerated from the [GitHub shortcode preset in emojibase](https://github.com/milesj/emojibase/blob/master/packages/data/en/shortcodes/github.raw.json).

- [#355](https://github.com/stats-forge/github-stats-forge/pull/355) [`4fd23e9`](https://github.com/stats-forge/github-stats-forge/commit/4fd23e960a081974c268d4c558044c40a5a78bb4) - feat: export `readBoolean` from `./api`, reading one boolean value as a card does

- [#349](https://github.com/stats-forge/github-stats-forge/pull/349) [`7be6561`](https://github.com/stats-forge/github-stats-forge/commit/7be65615da0d7aecc673a0aca286663597becdbe) - refactor: hand each card's renderer the parsed params whole

- [#356](https://github.com/stats-forge/github-stats-forge/pull/356) [`29b5df9`](https://github.com/stats-forge/github-stats-forge/commit/29b5df94e4ede7cf99748cc94df1b4515bded9d3) - refactor: check `scope` against the fetcher's own search list

## 0.11.1

### Patch Changes

- [#311](https://github.com/stats-forge/github-stats-forge/pull/311) [`04216e9`](https://github.com/stats-forge/github-stats-forge/commit/04216e9f12ea5eb2f40b6970bd542f0851b58f06) - fix: draw every row, bar and rank ring where CSS animations do not run

- [#312](https://github.com/stats-forge/github-stats-forge/pull/312) [`b89961a`](https://github.com/stats-forge/github-stats-forge/commit/b89961a1e0d0f81d860106b44184790c19501f76) - fix: follow the background for a progress bar's empty track, so a dark card no longer gets a light one

## 0.11.0

### Minor Changes

- [#295](https://github.com/stats-forge/github-stats-forge/pull/295) [`20ec447`](https://github.com/stats-forge/github-stats-forge/commit/20ec447ab6537555b853d48cd9ddb041d45d7dbf) - feat: add `notebooks=code` to the top-languages card, counting notebooks' code cells as their kernel's language

## 0.10.0

### Minor Changes

- [#270](https://github.com/stats-forge/github-stats-forge/pull/270) [`2e48bfd`](https://github.com/stats-forge/github-stats-forge/commit/2e48bfd7d8056c7e6f9440c8e9c3e9f87ad5676e) - refactor!: throw every failure by name, through `CardError.because`

  `CardError.forbidden`, `notAllowed`, `invalidParam` and `missingParam` are gone; call `CardError.because(reason, data)`.
  A missing repository now always says "Repository not found".

- [#292](https://github.com/stats-forge/github-stats-forge/pull/292) [`002e2bc`](https://github.com/stats-forge/github-stats-forge/commit/002e2bce4e4b8fff8a2f62a6d327e45e1de620a5) - feat: draw a repository's topics on the pin card with `show=topics`

  `fetchRepo` takes `include_topics` and returns them as `topics`.

- [#293](https://github.com/stats-forge/github-stats-forge/pull/293) [`de87c16`](https://github.com/stats-forge/github-stats-forge/commit/de87c16f5b83d1aabd1c435392bf59481548a0df) - feat: fold the languages `langs_count` cuts into an Other row on the top-languages card

  Shares stay a share of every language. `trimTopLanguages` now takes the Other row's name.

### Patch Changes

- [#280](https://github.com/stats-forge/github-stats-forge/pull/280) [`27d572d`](https://github.com/stats-forge/github-stats-forge/commit/27d572df10b7a92ddc05ebd653cf6e9ca4ca9e2f) - fix: widen the compact top-languages card to fit its longest label

  A name such as "Jupyter Notebook" no longer runs past the card's edge.

- [#260](https://github.com/stats-forge/github-stats-forge/pull/260) [`6de4809`](https://github.com/stats-forge/github-stats-forge/commit/6de4809d0ff10b8db279b228327fca606abf9664) - fix: point the error card's report line at https://tinyurl.com/github-stats-forge-bug

- [#284](https://github.com/stats-forge/github-stats-forge/pull/284) [`52a093b`](https://github.com/stats-forge/github-stats-forge/commit/52a093b7e05f926593b432d8c671f974c235f160) - fix: shrink a card title too long for its card instead of cropping it

- [#283](https://github.com/stats-forge/github-stats-forge/pull/283) [`c4f3f00`](https://github.com/stats-forge/github-stats-forge/commit/c4f3f007cc1e30e770828f4af7cca462baf8d482) - fix: widen the top-languages pie and vertical donut to fit their longest label

  Both now centre on the card's width, so a `card_width` wider than 300 moves the chart to the middle.

- [#269](https://github.com/stats-forge/github-stats-forge/pull/269) [`8a23daf`](https://github.com/stats-forge/github-stats-forge/commit/8a23daf3e805b1ed0c456267db262aa4bd918f01) - fix: report every token GitHub rejected as `no_tokens`, not a rate limit

  An expired or revoked token now asks to be replaced instead of to be waited out.

- [#294](https://github.com/stats-forge/github-stats-forge/pull/294) [`73db019`](https://github.com/stats-forge/github-stats-forge/commit/73db01923b9ded6c13fd422d5ff13c77dede1e21) - fix: count 0 for a search GitHub will not run for the user, instead of failing the stats card

- [#285](https://github.com/stats-forge/github-stats-forge/pull/285) [`941efec`](https://github.com/stats-forge/github-stats-forge/commit/941efec1e355dd95fe27fca99f8a6443cf65d736) - fix: keep long language names in the compact WakaTime card from running into each other

  A compact `card_width` too narrow for the labels is widened to fit them, and the card no longer rewrites the percentages of the data it is given.

## 0.9.0

### Minor Changes

- [#240](https://github.com/stats-forge/github-stats-forge/pull/240) [`9510a7e`](https://github.com/stats-forge/github-stats-forge/commit/9510a7eaeb1729f854d30721134c8a3f49d4472d) - feat!: stricter, more consistent card params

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

### Patch Changes

- [#222](https://github.com/stats-forge/github-stats-forge/pull/222) [`734c926`](https://github.com/stats-forge/github-stats-forge/commit/734c926ae292b285e62bf5f372e2243c82957428) - fix: keep the repo card's `show` stats clear of their values

  Each column now places its values after its widest label, so a long label no longer runs into its
  number. A card drawing two columns defaults to the 500px width step instead of 430px.

## 0.8.4

### Patch Changes

- [#210](https://github.com/stats-forge/github-stats-forge/pull/210) [`e6c0c83`](https://github.com/stats-forge/github-stats-forge/commit/e6c0c831827453db3dac57e7d3008edb772eb203) - build: regenerate the GraphQL documents with graphql 17

  Input objects in the query text gain inner spaces; what GitHub is asked is unchanged.

- [#219](https://github.com/stats-forge/github-stats-forge/pull/219) [`9700951`](https://github.com/stats-forge/github-stats-forge/commit/97009515dbb147ad55c435b2525b599162815717) - fix: keep the top-languages donut inside the card and centred on its list

  The ring no longer grows with `card_width`, and the card's height now fits whichever of the ring and the list is taller.

## 0.8.3

### Patch Changes

- [#191](https://github.com/stats-forge/github-stats-forge/pull/191) [`c6b11a7`](https://github.com/stats-forge/github-stats-forge/commit/c6b11a7c72768fef8131852bcc2e585dc536b26a) - feat: let the gist card's animation be turned off

  `disable_animations=true` stops the fade-in, as it already does on the other cards.
  The card animates by default, which is what it did before.

- [#202](https://github.com/stats-forge/github-stats-forge/pull/202) [`3221247`](https://github.com/stats-forge/github-stats-forge/commit/322124755f4950ef0e9517f907e8f6bc89d3a7e8) - build: update zod to 4.6.5

- [#189](https://github.com/stats-forge/github-stats-forge/pull/189) [`d88e40e`](https://github.com/stats-forge/github-stats-forge/commit/d88e40ee2c2fe5de24e5aa8b4df69d2769882e33) - feat: animate the repository pin card, and let disable_animations stop it

  The card was drawn without animation and nothing could change that. It now behaves like
  every other card: the fade-in plays by default, and `disable_animations=true` turns it off.

## 0.8.2

### Patch Changes

- [#169](https://github.com/stats-forge/github-stats-forge/pull/169) [`c056ec3`](https://github.com/stats-forge/github-stats-forge/commit/c056ec32b2bbc6983f07eb0111fbe52e98f5a61f) - fix: resolve a language's color whatever its case

  WakaTime and gist languages are not always spelled the way linguist spells them,
  and a casing difference drew the default gray instead of the language's brand color.

- [#157](https://github.com/stats-forge/github-stats-forge/pull/157) [`33daaa2`](https://github.com/stats-forge/github-stats-forge/commit/33daaa2482b8e7069c09d1f6e121797b8afd37fd) - feat(core): update language colors

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

## 0.8.1

### Patch Changes

- [#150](https://github.com/stats-forge/github-stats-forge/pull/150) [`eb463cd`](https://github.com/stats-forge/github-stats-forge/commit/eb463cdbc0b72cd79404561342dea40b8a606ce5) - docs: cut each README to a front door and link the documentation site

- [#149](https://github.com/stats-forge/github-stats-forge/pull/149) [`9eefeaa`](https://github.com/stats-forge/github-stats-forge/commit/9eefeaaec3e9c6e68c94ccac117e13331c97a75d) - fix: retry a transport failure with the same token, after a backoff

  A network error used to fail the card at once. The retryer now retries it with the same token
  after 100ms, 1s and 3s, and only then throws — as `upstream`, carrying the original as `cause`,
  rather than letting the runtime's own wording reach the card. A request the host's transport
  aborted is not retried, so a `fetch` timeout still means what it says.

- [#146](https://github.com/stats-forge/github-stats-forge/pull/146) [`a6cca30`](https://github.com/stats-forge/github-stats-forge/commit/a6cca30771fdcd57e701a3ea79981f8c5944120d) - fix: center the stats card's rank ring in the space around it

  The ring was centred in the gutter reserved for it,
  which left 20px between it and the stat values but 45px between it and the card's edge.
  It now sits halfway between the two.

- [#145](https://github.com/stats-forge/github-stats-forge/pull/145) [`c16f58e`](https://github.com/stats-forge/github-stats-forge/commit/c16f58ef75b929ab9a190a38a05ef815bfe6e423) - fix: center the wakatime compact layout's progress bar

  The track was 5px narrower than the card's own padding allowed and the stacked
  segments were drawn from the card's edge rather than from the track's, so the bar
  sat off centre and its first language lost 25px to the mask.

## 0.8.0

### Minor Changes

- [#123](https://github.com/stats-forge/github-stats-forge/pull/123) [`30d12da`](https://github.com/stats-forge/github-stats-forge/commit/30d12da3d4c0de6b7e02d246a335ae81036e1839) - fix!: hold the padding under a card's last row at 18px

  Six cards sized themselves as `45 + (n + 1) * lheight`, so the spare row landed under the
  last one as bottom padding and grew with `line_height` — 24px on the stats, organization
  and activity cards, 22px on wakatime and 33px on top-languages, against a uniform 17px
  above the title. Height is now content plus `CARD_STYLE.padding.bottom`, and the measures
  `brand.ts` exports are one `CARD_STYLE` const read with dot notation.

### Patch Changes

- [#121](https://github.com/stats-forge/github-stats-forge/pull/121) [`1cfce65`](https://github.com/stats-forge/github-stats-forge/commit/1cfce655777e387bbbff8751f25cc23e1c26a5e5) - fix: recover from the transient errors the all-time contributions walk provokes

  A gateway timeout or `RESOURCE_LIMITS_EXCEEDED` now halves the request instead of failing the
  card, an empty body is retried rather than read through — which threw a `TypeError` — and a
  chunk leaves the queue only once it has resolved, so no range already counted is lost.

## 0.7.1

### Patch Changes

- [#113](https://github.com/stats-forge/github-stats-forge/pull/113) [`218932a`](https://github.com/stats-forge/github-stats-forge/commit/218932ab922c6f41a337ca2ede926530ebbc968a) - fix!: refuse a card asking for a stat the token may not read

  GitHub answers a token refused issues with pull requests rather than an error, so the
  organization activity card drew the pull request count under both issue labels. It now checks
  what each search matched and fails with the new `forbidden` code, whose second line names the
  permission and the option that drops the stat instead — `hide=issues_opened,issues_closed`
  here, `show=members` on the organization card, which refuses the same way.

## 0.7.0

### Minor Changes

- [#106](https://github.com/stats-forge/github-stats-forge/pull/106) [`10ac5b6`](https://github.com/stats-forge/github-stats-forge/commit/10ac5b6a2b08e20446f2dd08f73325bd4a14f12a) - feat: add the organization activity card

  What an organization did over a window:
  pull requests opened and merged, issues opened and closed,
  and — behind `show` — discussions opened and commits authored.
  `days` sets the window, which ends today and defaults to 30.

### Patch Changes

- [#108](https://github.com/stats-forge/github-stats-forge/pull/108) [`c2bf350`](https://github.com/stats-forge/github-stats-forge/commit/c2bf350a566d83def0a9d1c25c79aeda7c9f6ea8) - fix: only read PAT_1, PAT_2, ... as tokens, in name order

  The pattern was unanchored, so any variable ending in `PAT_` and digits (e.g., `AZURE_PAT_1`) in a shared env file or a compose stack was picked up and sent to GitHub as a bearer token.

## 0.6.0

### Minor Changes

- [#79](https://github.com/stats-forge/github-stats-forge/pull/79) [`0ca9fe1`](https://github.com/stats-forge/github-stats-forge/commit/0ca9fe1b723313d233b2556c8c699b810e08c21d) - fix(core)!: enforce the allowlists, which were parsed and never checked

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

### Minor Changes

- [#68](https://github.com/stats-forge/github-stats-forge/pull/68) [`a6bfe27`](https://github.com/stats-forge/github-stats-forge/commit/a6bfe27deebfe5ceaaf38e2d566a5cf2fa8016a7) - fix(core)!: keep the organization card when the token may not read members

  `membersWithRole` needs the organization `Members` permission,
  which a GitHub App installation token does not carry by default.
  GitHub answers `FORBIDDEN` on that one field and still returns the organization,
  but the fetcher threw on any `errors` entry,
  so a token without the permission lost the whole card — including the stats it could read.
  That refusal is now tolerated: `publicMembers` comes back `null`
  and the card leaves the member row out, whether or not `show` asked for it.
  Any other GraphQL error still throws as before.

  `OrganizationData.publicMembers` is therefore `number | null`.

### Patch Changes

- [#75](https://github.com/stats-forge/github-stats-forge/pull/75) [`cdc67b5`](https://github.com/stats-forge/github-stats-forge/commit/cdc67b510419bb2bf364dfe63057d38c16c04e6c) - feat(core): update language colors

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

## 0.4.0

### Minor Changes

- [#64](https://github.com/stats-forge/github-stats-forge/pull/64) [`e647e18`](https://github.com/stats-forge/github-stats-forge/commit/e647e18ac26fbbfc04823d1d01fa3b5419e3b3f1) - feat(core): add an organization card

  `org` draws an organization's description and what its public repositories add up to:
  how many there are, the stars, forks and watchers they hold between them,
  and how many issues and pull requests are open across them.
  `show` adds releases, commits, public members, the most common language and the founding year.

  `fetchOrganization` is the fetcher behind it, exported with its `OrganizationData`.
  It reads public, non-fork repositories most-starred first and walks at most five pages of 100,
  so `truncated` says when the totals it summed are a lower bound.

- [#61](https://github.com/stats-forge/github-stats-forge/pull/61) [`f9c9d38`](https://github.com/stats-forge/github-stats-forge/commit/f9c9d38a9eff1f8fa1ffc8786b4cc671eb71c4ae) - feat(core): interpolate translations, and give each card its own locale table

  A wording carries the values drawn into it as `{name}` placeholders,
  so word order and the possessive belong to the translation rather than to the card.
  Where the wording depends on a number it writes a form per plural category,
  picked by the locale's own rules — which is what makes a single contribution
  read `1 contribution` rather than `1 contributions`.

  `src/translations.ts` is gone: each card is now a folder holding its renderer and its
  `locales.ts`, and the tables are plain data instead of functions rebuilt on every render.

### Patch Changes

- [#65](https://github.com/stats-forge/github-stats-forge/pull/65) [`3116862`](https://github.com/stats-forge/github-stats-forge/commit/3116862292b652a16d665003009e2e3f3a9aea17) - refactor(core): draw a card's text through `localize`

  A card binds its locale table to the requested locale once and then names each wording
  where it draws it — `t.title({ name, apostrophe })`, one function per key, taking exactly
  the values that key's wording declares. A key carries no card name in front of it any
  more, since the table it belongs to is named at the top of the card rather than at every
  call site. The `lastYear` wording, which two cards draw, moves to a table of its own in
  `common/`, so no card reads another card's translations. The rendered SVG is unchanged.

## 0.3.0

### Minor Changes

- [#58](https://github.com/stats-forge/github-stats-forge/pull/58) [`5fa21c7`](https://github.com/stats-forge/github-stats-forge/commit/5fa21c777c5c95cf24173e6ccad01ffcb0114175) - fix(core): point the error card's report link at this project

  The inherited text pointed at a shortener that redirects to the upstream project,
  so every reported bug went to the wrong repository.
  It now reads `File an issue at https://tinyurl.com/stats-forge-bug`,
  on its own line under the message because it no longer fits beside the title.

## 0.2.0

### Minor Changes

- [#51](https://github.com/stats-forge/github-stats-forge/pull/51) [`e4dfa0c`](https://github.com/stats-forge/github-stats-forge/commit/e4dfa0cbbad709b9034151c4dfb6c2570ec2d33b) - feat(core)!: draw every card from one type scale, with a title icon and a banded header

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

- [#47](https://github.com/stats-forge/github-stats-forge/pull/47) [`3af493a`](https://github.com/stats-forge/github-stats-forge/commit/3af493a737a8b4ac901149b0a240b3d5e81a3ff8) - feat(core)!: count the `stats` and `contributedTo` cards within a date range

  `from` and `to` replace `commits_year`, and give the `contributedTo` card the same pair.
  Each accepts `2024`, `2024-03` or `2024-03-15` and covers the whole of what it names,
  so `from=2024` starts on the 1st of January and `to=2024` ends on the 31st of December.
  Either end may be left open;
  a date outside 2008 through this year, or a `from` after its `to`, is rejected.

  `commits_year` also counted a day too many:
  GitHub reads an omitted `to` as a year after `from`,
  so `?commits_year=2024` included the 1st of January 2025.

- [#46](https://github.com/stats-forge/github-stats-forge/pull/46) [`e9c9eeb`](https://github.com/stats-forge/github-stats-forge/commit/e9c9eeb69d846b2db40b1dc2a4be653a6df8fed5) - feat(core)!: gather each card's accepted option values into one `OPTIONS` object

  Every handler now carries `OPTIONS`, keyed by the query param each set governs:
  `stats.OPTIONS.rank_icon`, `topLangs.OPTIONS.layout`, `wakatime.OPTIONS.display_format`.
  This replaces the flat properties, so `stats.RANK_ICONS` becomes `stats.OPTIONS.rank_icon`,
  `topLangs.LAYOUTS` becomes `topLangs.OPTIONS.layout`,
  and `wakatime.DISPLAY_FORMATS` becomes `wakatime.OPTIONS.display_format`.

  It also covers the comma-separated params, which had no published list at all:
  `show`, `hide` and `role`, so a UI can offer their values the way it offers an enum's.
  The values live on the render function that draws them and the handler forwards them,
  so what renders, what validates and what a UI offers cannot drift apart.

- [#49](https://github.com/stats-forge/github-stats-forge/pull/49) [`dc8ba26`](https://github.com/stats-forge/github-stats-forge/commit/dc8ba26207819cfe8bd2e2fb2cbec3d3332df8f3) - feat(core): put every card's remaining English text through `I18n`

  The `contributedTo` and gist cards read their words from a locale table now
  and accept `locale`, as do the stats card's `Rank` label
  and the repo card's missing description and unspecified language.

  `I18n#t` falls back to the English string when a locale has no entry for a key,
  so a key can be written in English and translated later —
  before, such a key threw and failed the whole card.

- [#44](https://github.com/stats-forge/github-stats-forge/pull/44) [`bf6a552`](https://github.com/stats-forge/github-stats-forge/commit/bf6a552a76bc7d62c198529c379a5e071de32309) - feat(core): add the `contributedTo` card

  The repositories a user has contributed to, all-time, ranked, with a mark per
  contribution year showing which ones each repository got. It reuses the walk `stats`
  already runs for `all_time_contributed_to`, so it costs no extra request.

  `contributions` counts commit-days, not commits: GitHub groups commit contributions by
  day.

### Patch Changes

- [#48](https://github.com/stats-forge/github-stats-forge/pull/48) [`05d7a7d`](https://github.com/stats-forge/github-stats-forge/commit/05d7a7deb9bd80ab8c95f046ca6b325d63590950) - refactor(core): share one handler shape across the api endpoints

  Every endpoint is now `cardHandler(schema, render)`,
  so the color pass, the query parse and the error card are written once rather than in each handler.
  The fetchers classify a GraphQL `NOT_FOUND` through the same helper,
  `clampValue` and `buildSearchFilter` take the typed values their callers already pass,
  and `measureText` no longer rebuilds its width table on every call.

## 0.1.0

### Minor Changes

- [#30](https://github.com/stats-forge/github-stats-forge/pull/30) [`91950e3`](https://github.com/stats-forge/github-stats-forge/commit/91950e3aecb7a335b730b768ba82c37e12dff313) - refactor(core)!: build cards from a node model instead of template literals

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

- [#32](https://github.com/stats-forge/github-stats-forge/pull/32) [`5a959a2`](https://github.com/stats-forge/github-stats-forge/commit/5a959a2db3b8251fde8ad793a6989d7cfb3b8abe) - feat(core)!: generate the emoji map from GitHub's own shortcodes

  `emoji-name-map` is gone,
  replaced by a table generated from `emojibase-data` that matches GitHub's own list exactly.
  649 more shortcodes resolve, every country flag among them,
  and 158 gain the presentation selector they were missing: `:coffee:` is `☕️`, not `☕`.
  `:+1:` and `:-1:` render for the first time.

- [#15](https://github.com/stats-forge/github-stats-forge/pull/15) [`c3e8731`](https://github.com/stats-forge/github-stats-forge/commit/c3e8731d4d5fbffd004886ae8713cabf25f217be) - refactor(core)!: remove the package root entry point

  `@stats-forge/github-stats-forge-core` no longer resolves —
  every export it carried was already reachable from a subpath, so the subpath is now the only way in:

  - `stats`, `pin`, `topLangs`, `gist`, `wakatime`, `CardConfig`, `PersonalAccessToken`, `FetchLike`,
    `ApiResult`, `ApiError`, `themes`, `ThemeName` → `@stats-forge/github-stats-forge-core/api`
  - `fetchWakatimeStats`, `retryer` → `@stats-forge/github-stats-forge-core/fetchers`

- [#15](https://github.com/stats-forge/github-stats-forge/pull/15) [`c3e8731`](https://github.com/stats-forge/github-stats-forge/commit/c3e8731d4d5fbffd004886ae8713cabf25f217be) - refactor(core)!: remove the `/cards` entry point

  `@stats-forge/github-stats-forge-core/cards` no longer resolves. Nothing consumed it —
  the api handlers render internally, and a host that wants a card asks the handler for one.

  The card data shapes it re-exported — `GistData`, `Lang`, `RepositoryData`, `StatsData`,
  `TopLangData`, `WakaTimeData` —
  are still available from `@stats-forge/github-stats-forge-core/fetchers`,
  and each card's accepted values still ride on its handler (`stats.RANK_ICONS`, `topLangs.LAYOUTS`,
  `wakatime.DISPLAY_FORMATS`). The render functions themselves, `renderError`,
  and the `CardOptions` / `CommonCardOptions` types are now internal.

- [#29](https://github.com/stats-forge/github-stats-forge/pull/29) [`6e2958e`](https://github.com/stats-forge/github-stats-forge/commit/6e2958e723ba56c4b7a40dce5fc6eaa376edd32f) - feat(core)!: modernize card style

  - The default `border_radius` is `8`, up from `4.5`.
  - A theme that names no `border_color` derives one from its own background,
    so a dark card no longer gets the light `#e4e2e2` hairline.
    A color from the theme or the query wins.
  - Animations honour `prefers-reduced-motion: reduce`, and the stat rows arrive sooner.

  `border_radius=4.5` and `border_color=e4e2e2` bring the old style back.

- [#17](https://github.com/stats-forge/github-stats-forge/pull/17) [`e08dbc7`](https://github.com/stats-forge/github-stats-forge/commit/e08dbc76e120a8c4c69c2cd6675316e9887d6860) - chore!: narrow the supported Node range to `^24 || >=26`

  `engines.node` was `>=24`, so Node 25 no longer qualifies.
  It is an odd-numbered line that never reaches LTS,
  and dropping it keeps the supported set to the two versions CI runs.

  Runtime dependencies move too: `zod` to `^4.5.4` in core,
  and `@inquirer/prompts` to `8.7.0` in the CLI.

### Patch Changes

- [#27](https://github.com/stats-forge/github-stats-forge/pull/27) [`bfe4d1e`](https://github.com/stats-forge/github-stats-forge/commit/bfe4d1ee32d253fac00d1fe5038b9955e41ebdbc) - feat(core): update language colors

  Regenerated from the [upstream linguist languages file](https://github.com/github/linguist/blob/master/lib/linguist/languages.yml).

- [#33](https://github.com/stats-forge/github-stats-forge/pull/33) [`d38ebdd`](https://github.com/stats-forge/github-stats-forge/commit/d38ebdd63c0f125d8d4578b41a777577dbedf238) - fix(core): count the repositories a language appears in correctly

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

- [#31](https://github.com/stats-forge/github-stats-forge/pull/31) [`a9b179d`](https://github.com/stats-forge/github-stats-forge/commit/a9b179d6fda0bbb5a34353d70083f4e15c4af5f7) - fix(core): reject malformed GitHub usernames at the api boundary

  `username` was only checked against the safe character set,
  so a login GitHub could never issue still reached the fetchers: `-user`, `a--b`,
  anything longer than 39 characters.
  The stats, top-languages and pin endpoints now check its shape through `usernameParam`,
  which rejects it as `invalid_param` before any request is made.

  Drops the `github-username-regex` dependency and its `declare module` shim:
  the package's whole contents were the one regex literal now in `common/constants.ts`,
  shared with the guard in `totalItemsFetcher`.

- [#42](https://github.com/stats-forge/github-stats-forge/pull/42) [`198c552`](https://github.com/stats-forge/github-stats-forge/commit/198c55280083d8ed9090b879048ca24407db8ad0) - refactor: import relative modules with their real `.ts` extension

  A relative specifier now names the file that exists, and `tsc` rewrites it to `.js` on emit,
  so the published JavaScript is unchanged. The declarations keep the `.ts` specifier,
  which TypeScript resolves to the sibling `.d.ts`; `attw` and `publint` check it on every CI run.

- [#34](https://github.com/stats-forge/github-stats-forge/pull/34) [`4c1f8ac`](https://github.com/stats-forge/github-stats-forge/commit/4c1f8acc50df08ca982481d166aff4b20357f498) - refactor(core): break the `fmt` ↔ `render` import cycle

  `wrapTextMultiline` wraps text through `splitWrappedText`,
  so it belongs next to it in `common/render.ts` rather than in `common/fmt.ts`.
  `fmt.ts` now imports nothing and `render.ts` keeps its one-way import of `kFormatter`.
  Both modules are internal, so nothing a consumer imports has moved.

## 0.0.2

### Patch Changes

- [`b04612a`](https://github.com/stats-forge/github-stats-forge/commit/b04612ac2c951bbaf82d446bf1826d58f63e27fb) - ci: publish with npm trusted publishing (OIDC)

  Releases mint their npm credentials from the workflow's OIDC token, so they carry
  provenance and there is no publish token to rotate. Neither package's API changes.
