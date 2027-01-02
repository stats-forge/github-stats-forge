# @stats-forge/github-stats-server

## 0.12.5

### 🐛 Fixes

- Say "Invalid parameter" on an invalid option's error card, and ask for no issue on a refused account ([#685](https://github.com/stats-forge/github-stats-forge/pull/685) by [@marcalexiei](https://github.com/marcalexiei))

### 📝 Docs

- List the common options in one table, naming the cards that lack each ([#678](https://github.com/stats-forge/github-stats-forge/pull/678) by [@marcalexiei](https://github.com/marcalexiei))

- Drop the changelog page from the site; the GitHub releases list what changed ([#678](https://github.com/stats-forge/github-stats-forge/pull/678) by [@marcalexiei](https://github.com/marcalexiei))

- List every `show` value in the option tables of the stats and repository pin pages ([#678](https://github.com/stats-forge/github-stats-forge/pull/678) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.22.2`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.22.2)

## 0.12.4

### 🐛 Fixes

- Ask for no issue on an invalid option's error card, and even out the space around its text ([#677](https://github.com/stats-forge/github-stats-forge/pull/677) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.22.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.22.1)

## 0.12.3

### 🐛 Fixes

- Keep error cards from pushing good cards out of the cache ([#661](https://github.com/stats-forge/github-stats-forge/pull/661) by [@marcalexiei](https://github.com/marcalexiei))

- Redraw the cards an earlier version left in `CACHE_DIR` ([#664](https://github.com/stats-forge/github-stats-forge/pull/664) by [@marcalexiei](https://github.com/marcalexiei))

### 👷 CI

- Release through npm staged publishing ([#667](https://github.com/stats-forge/github-stats-forge/pull/667) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.22.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.22.0)

## 0.12.2

### 📝 Docs

- Add a token security section to every card page ([#653](https://github.com/stats-forge/github-stats-forge/pull/653) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.21.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.21.0)

## 0.12.1

### 📝 Docs

- Pin the stats-forge/github-stats-forge-action example to v0.20.0 ([#612](https://github.com/stats-forge/github-stats-forge/pull/612) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

### 🔨 Build

- Update the node:26-alpine base image ([#633](https://github.com/stats-forge/github-stats-forge/pull/633) by [@marcalexiei](https://github.com/marcalexiei))

## 0.12.0

### ✨ Features

- Document the WakaTime card's `breakdown`, with a preview split by language and by editor ([#599](https://github.com/stats-forge/github-stats-forge/pull/599) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.20.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.20.0)

## 0.11.0

### 💥 Breaking changes

- Refuse an owner in the pin card's `repo`, which drew repositories an `ALLOWLIST` never named ([#523](https://github.com/stats-forge/github-stats-forge/pull/523) by [@marcalexiei](https://github.com/marcalexiei))

  `repo` is the repository's name alone; the owner is `username`.

- Report each token's REST and search budgets on `/statusz`, beside GraphQL's ([#525](https://github.com/stats-forge/github-stats-forge/pull/525) by [@marcalexiei](https://github.com/marcalexiei))

  A token's entry is now `{ name, budgets }`, keyed by GitHub's resource name, each with `remaining`, `limit` and `resetsAt`.

### ✨ Features

- Count only the repositories last pushed to in a range on the top languages card, with `pushed_from` and `pushed_to` ([#518](https://github.com/stats-forge/github-stats-forge/pull/518) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Drop the stray whitespace inside the anvil's Customization link ([#516](https://github.com/stats-forge/github-stats-forge/pull/516) by [@marcalexiei](https://github.com/marcalexiei))

- Say how the stats card counts `include_all_commits` for an account GitHub's search will not look up ([#531](https://github.com/stats-forge/github-stats-forge/pull/531) by [@marcalexiei](https://github.com/marcalexiei))

- Say the stats card's range bounds its reviews and the rank's commits and reviews ([#532](https://github.com/stats-forge/github-stats-forge/pull/532) by [@marcalexiei](https://github.com/marcalexiei))

### 📝 Docs

- Pin the stats-forge/github-stats-forge-action example to v0.18.0 ([#514](https://github.com/stats-forge/github-stats-forge/pull/514) by [@marcalexiei](https://github.com/marcalexiei))

- Pin the actions/setup-node example to v7.2.0 ([#591](https://github.com/stats-forge/github-stats-forge/pull/591) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

### 🔨 Build

- Update the node:26-alpine base image ([#514](https://github.com/stats-forge/github-stats-forge/pull/514) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.19.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.19.0)

## 0.10.0

### 💥 Breaking changes

- Refuse a `wakatime_host` that `WAKATIME_HOSTS` does not list, `wakatime.com` alone by default ([#504](https://github.com/stats-forge/github-stats-forge/pull/504) by [@marcalexiei](https://github.com/marcalexiei))

  Set `WAKATIME_HOSTS=wakatime.com,your-wakapi.example.com` to keep serving a self-hosted WakaTime.

### 📝 Docs

- Pin the stats-forge/github-stats-forge-action example to v0.16.0 ([#501](https://github.com/stats-forge/github-stats-forge/pull/501) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.18.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.18.0)

## 0.9.1

### 💥 Breaking changes

- Draw the organization card for large organizations, which GitHub timed out on ([#474](https://github.com/stats-forge/github-stats-forge/pull/474) by [@marcalexiei](https://github.com/marcalexiei))

  `fetchOrganization` counts releases and commits only under `include_releases` and `include_commits`, and returns `null` for them otherwise.

### 📝 Docs

- Pin the stats-forge/github-stats-forge-action example to v0.14.0 ([#472](https://github.com/stats-forge/github-stats-forge/pull/472) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.17.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.17.0)

## 0.9.0

### ✨ Features

- Add `CardConfig`'s `logger`, taking the diagnostics core wrote to `console`; the server logs them as JSON lines and the CLI on stderr ([#450](https://github.com/stats-forge/github-stats-forge/pull/450) by [@marcalexiei](https://github.com/marcalexiei))

- Add `CardConfig`'s `githubApiUrl`, read from `GITHUB_API_URL`, to draw the cards from a GitHub Enterprise Server ([#454](https://github.com/stats-forge/github-stats-forge/pull/454) by [@marcalexiei](https://github.com/marcalexiei))

- `CACHE_DIR` keeps the drawn cards across a restart ([#434](https://github.com/stats-forge/github-stats-forge/pull/434) by [@marcalexiei](https://github.com/marcalexiei))

- Send cards and the site compressed, brotli or gzip, to a caller that accepts it ([#435](https://github.com/stats-forge/github-stats-forge/pull/435) by [@marcalexiei](https://github.com/marcalexiei))

- Answer a revalidation with `304 Not Modified` through a weak `ETag` on every card ([#432](https://github.com/stats-forge/github-stats-forge/pull/432) by [@marcalexiei](https://github.com/marcalexiei))

- `/statusz` reports the card cache and each token's rate limit ([#433](https://github.com/stats-forge/github-stats-forge/pull/433) by [@marcalexiei](https://github.com/marcalexiei))

- Lay the stats card's rows out in two columns with `layout=columns` ([#440](https://github.com/stats-forge/github-stats-forge/pull/440) by [@marcalexiei](https://github.com/marcalexiei))

- Pick the WakaTime card's window with `range`, from the last 7 days to all time ([#441](https://github.com/stats-forge/github-stats-forge/pull/441) by [@marcalexiei](https://github.com/marcalexiei))

### 📝 Docs

- Add a changelog page, built from each package's releases ([#437](https://github.com/stats-forge/github-stats-forge/pull/437) by [@marcalexiei](https://github.com/marcalexiei))

- Pin the stats-forge/github-stats-forge-action example to v0.13.4 ([#445](https://github.com/stats-forge/github-stats-forge/pull/445) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Explain how the stats card's rank is calculated ([#430](https://github.com/stats-forge/github-stats-forge/pull/430) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.16.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.16.0)

## 0.8.3

### ✨ Features

- Offer `locale` as a list of the available codes, so the CLI and the anvil let you pick one ([#408](https://github.com/stats-forge/github-stats-forge/pull/408) by [@marcalexiei](https://github.com/marcalexiei))

- Write a figure's decimals with the locale's separator, as `1,2k` for `locale=de` ([#411](https://github.com/stats-forge/github-stats-forge/pull/411) by [@marcalexiei](https://github.com/marcalexiei))

- List Korean, Chinese, Nepali and Swedish under their standard codes `ko`, `zh-cn`, `ne` and `sv`; `kr`, `cn`, `np` and `se` still draw them, and `zh` and `uk` are accepted ([#407](https://github.com/stats-forge/github-stats-forge/pull/407) by [@marcalexiei](https://github.com/marcalexiei))

### ♻️ Refactors

- Group each card's translations by locale, refusing at compile time a key or placeholder English lacks ([#414](https://github.com/stats-forge/github-stats-forge/pull/414) by [@marcalexiei](https://github.com/marcalexiei))

### 📝 Docs

- Say a new translation updates the coverage snapshot ([#420](https://github.com/stats-forge/github-stats-forge/pull/420) by [@marcalexiei](https://github.com/marcalexiei))

- Pin the stats-forge/github-stats-forge-action example to v0.12.0 ([#422](https://github.com/stats-forge/github-stats-forge/pull/422) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.15.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.15.0)

## 0.8.2

### 🐛 Fixes

- Keep the `PAT_` advice on the token and rate-limit error cards, now that core words them for any host ([#401](https://github.com/stats-forge/github-stats-forge/pull/401) by [@marcalexiei](https://github.com/marcalexiei))

### 📝 Docs

- Pin the stats-forge/github-stats-forge-action example to v0.11.1 ([#398](https://github.com/stats-forge/github-stats-forge/pull/398) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.14.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.14.0)

## 0.8.1

### 📝 Docs

- Draw the social preview in the ember palette ([#382](https://github.com/stats-forge/github-stats-forge/pull/382) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.13.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.13.1)

## 0.8.0

### ✨ Features

- Hold GitHub's and WakaTime's answers as long as a card, so redrawing one with only its look changed costs no request ([#377](https://github.com/stats-forge/github-stats-forge/pull/377) by [@marcalexiei](https://github.com/marcalexiei))

- Add the organization calendar card, an organization's weeks as a row of heat, at `/api/org-calendar` ([#373](https://github.com/stats-forge/github-stats-forge/pull/373) by [@marcalexiei](https://github.com/marcalexiei))

- Give the anvil a dark-mode theme picker and folding option sections, and preview each look of a two-theme card ([#366](https://github.com/stats-forge/github-stats-forge/pull/366) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Wait for a name to be typed whole before the anvil draws it, rather than drawing each half-typed one ([#381](https://github.com/stats-forge/github-stats-forge/pull/381) by [@marcalexiei](https://github.com/marcalexiei))

- Open the self-hosted anvil on the sample card rather than an error card ([#375](https://github.com/stats-forge/github-stats-forge/pull/375) by [@marcalexiei](https://github.com/marcalexiei))

### 📝 Docs

- Drop the aligning page's previews, which stack in the docs column ([#363](https://github.com/stats-forge/github-stats-forge/pull/363) by [@marcalexiei](https://github.com/marcalexiei))

- Describe the forge themes and redraw every card preview ([#364](https://github.com/stats-forge/github-stats-forge/pull/364) by [@marcalexiei](https://github.com/marcalexiei))

- Name each card on the landing page above its preview ([#370](https://github.com/stats-forge/github-stats-forge/pull/370) by [@marcalexiei](https://github.com/marcalexiei))

- Leave the library, CLI and fetcher pages out of the documentation an instance serves ([#379](https://github.com/stats-forge/github-stats-forge/pull/379) by [@marcalexiei](https://github.com/marcalexiei))

- Group the landing page's cards by what they describe: a user, a repository or gist, or an organization ([#380](https://github.com/stats-forge/github-stats-forge/pull/380) by [@marcalexiei](https://github.com/marcalexiei))

- Explain the organization activity card's bars ([#372](https://github.com/stats-forge/github-stats-forge/pull/372) by [@marcalexiei](https://github.com/marcalexiei))

- Describe the quiet themes and the WakaTime headline ([#370](https://github.com/stats-forge/github-stats-forge/pull/370) by [@marcalexiei](https://github.com/marcalexiei))

- Pin the stats-forge/github-stats-forge-action example to v0.11.0 ([#361](https://github.com/stats-forge/github-stats-forge/pull/361) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Dress the site in the cards' ember palette ([#365](https://github.com/stats-forge/github-stats-forge/pull/365) by [@marcalexiei](https://github.com/marcalexiei))

### 🔨 Build

- Run the image on Node.js 26 ([#371](https://github.com/stats-forge/github-stats-forge/pull/371) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.13.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.13.0)

## 0.7.3

### 📝 Docs

- List `requestTimeoutMs` among `CardConfig`'s fields ([#340](https://github.com/stats-forge/github-stats-forge/pull/340) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.12.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.12.0)

## 0.7.2

### 📝 Docs

- Drop the `disable_animations` advice for a card whose animation is stripped ([#314](https://github.com/stats-forge/github-stats-forge/pull/314) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.11.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.11.1)

## 0.7.1

### 📝 Docs

- Add GitHub tokens and troubleshooting pages, and shorten the rest ([#309](https://github.com/stats-forge/github-stats-forge/pull/309) by [@marcalexiei](https://github.com/marcalexiei))

## 0.7.0

### ✨ Features

- Add `notebooks=code` to the top-languages card, counting notebooks' code cells as their kernel's language ([#295](https://github.com/stats-forge/github-stats-forge/pull/295) by [@marcalexiei](https://github.com/marcalexiei))

### 📝 Docs

- Pin the stats-forge/github-stats-forge-action example to v0.10.0 ([#301](https://github.com/stats-forge/github-stats-forge/pull/301) by [@marcalexiei](https://github.com/marcalexiei))

### 🔨 Build

- Run the image on Node.js 24.22.1, a security release ([#301](https://github.com/stats-forge/github-stats-forge/pull/301) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.11.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.11.0)

## 0.6.0

### ✨ Features

- Answer with the last good card while a redraw fails ([#276](https://github.com/stats-forge/github-stats-forge/pull/276) by [@marcalexiei](https://github.com/marcalexiei))

  It stands in for the error card for up to a day.

- Set how long the last good card covers a failing redraw, with `STALE_SECONDS` ([#278](https://github.com/stats-forge/github-stats-forge/pull/278) by [@marcalexiei](https://github.com/marcalexiei))

  It defaults to a day; `0` turns the fallback off.

### 🐛 Fixes

- Report every token GitHub rejected as `no_tokens`, not a rate limit ([#269](https://github.com/stats-forge/github-stats-forge/pull/269) by [@marcalexiei](https://github.com/marcalexiei))

  An expired or revoked token now asks to be replaced instead of to be waited out.

### 📝 Docs

- List `forbidden` among the library's error codes ([#273](https://github.com/stats-forge/github-stats-forge/pull/273) by [@marcalexiei](https://github.com/marcalexiei))

- Cut the self-hosting page down to what it needs ([#277](https://github.com/stats-forge/github-stats-forge/pull/277) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.10.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.10.0)

## 0.5.0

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

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.9.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.9.0)

## 0.4.9

### 📝 Docs

- Say what the allowlists leave open on a self-hosted instance ([#223](https://github.com/stats-forge/github-stats-forge/pull/223) by [@marcalexiei](https://github.com/marcalexiei))

  `ALLOWLIST` does not reach the gist card, which answers to `GIST_ALLOWLIST` alone, and the
  self-hosting page now says so, with an example of both. It also no longer lists gists under
  `/api/pin`, which draws repositories only.

- Draw the site's cards from a made-up account ([#225](https://github.com/stats-forge/github-stats-forge/pull/225) by [@marcalexiei](https://github.com/marcalexiei))

  The anvil's mock data and the previews on every card page no longer come from real accounts.
  Both are drawn from one fictional user, organization, gist and WakaTime profile,
  with figures chosen to show off each option.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.5`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.5)

## 0.4.8

### 📝 Docs

- Redesign the landing page ([#220](https://github.com/stats-forge/github-stats-forge/pull/220) by [@marcalexiei](https://github.com/marcalexiei))

  The hero is centred, the cards section shows a gallery linking to each card's page, and the four
  ways to draw a card are panels, with the GitHub Action first.

- Pin the actions/setup-node example to v7.1.0 ([#217](https://github.com/stats-forge/github-stats-forge/pull/217) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Pin the stats-forge/github-stats-forge-action example to v0.8.3 ([#209](https://github.com/stats-forge/github-stats-forge/pull/209) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.4`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.4)

## 0.4.7

### ✨ Features

- Let the gist card's animation be turned off ([#191](https://github.com/stats-forge/github-stats-forge/pull/191) by [@marcalexiei](https://github.com/marcalexiei))

  `disable_animations=true` stops the fade-in, as it already does on the other cards.
  The card animates by default, which is what it did before.

- Animate the repository pin card, and let disable_animations stop it ([#189](https://github.com/stats-forge/github-stats-forge/pull/189) by [@marcalexiei](https://github.com/marcalexiei))

  The card was drawn without animation and nothing could change that. It now behaves like
  every other card: the fade-in plays by default, and `disable_animations=true` turns it off.

### 📝 Docs

- Stop counting the cards that take `locale` ([#192](https://github.com/stats-forge/github-stats-forge/pull/192) by [@marcalexiei](https://github.com/marcalexiei))

  The page said seven and there are eight. Naming no number cannot go stale again.

- Pin the stats-forge/github-stats-forge-action example to v0.8.2 ([#183](https://github.com/stats-forge/github-stats-forge/pull/183) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

### 🔨 Build

- Update the node:24-alpine base image digest ([#205](https://github.com/stats-forge/github-stats-forge/pull/205) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.3`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.3)

## 0.4.6

### 📝 Docs

- Pin the stats-forge/github-stats-forge-action example to v0.8.1 ([#155](https://github.com/stats-forge/github-stats-forge/pull/155) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.2`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.2)

## 0.4.5

### 📝 Docs

- List every card id the CLI's `--card` accepts ([#150](https://github.com/stats-forge/github-stats-forge/pull/150) by [@marcalexiei](https://github.com/marcalexiei))

- Say what a request that never reaches GitHub costs ([#149](https://github.com/stats-forge/github-stats-forge/pull/149) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.1)

## 0.4.4

### 👷 CI

- Name the image on the server's release ([#135](https://github.com/stats-forge/github-stats-forge/pull/135) by [@marcalexiei](https://github.com/marcalexiei))

  A release now ends with the image reference that version publishes as, rather than leaving it to
  be inferred from the tag.

## 0.4.3

### 👷 CI

- Tag and release the server like any other package ([#133](https://github.com/stats-forge/github-stats-forge/pull/133) by [@marcalexiei](https://github.com/marcalexiei))

  Each version now gets a git tag and a GitHub release carrying its changelog entry, and the image
  publishes off that release rather than off any push to `main` with no changesets left.
  The self-hosting page says which image tags that leaves you to pin to.

## 0.4.2

### 📝 Docs

- Pin the actions/setup-node example to v7.0.0 ([#117](https://github.com/stats-forge/github-stats-forge/pull/117) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Say what `role` actually scopes on the stats card ([#120](https://github.com/stats-forge/github-stats-forge/pull/120) by [@marcalexiei](https://github.com/marcalexiei))

  It filters the repository list behind the stars total alone, not every stat, and the
  stars it widens still count towards the rank even under `hide=stars`.

- Pin every workflow example by SHA ([#114](https://github.com/stats-forge/github-stats-forge/pull/114) by [@marcalexiei](https://github.com/marcalexiei))

  The `uses:` lines on the CLI and README pages name the commit each release was cut
  from, the way the action's own README does, and Renovate now moves them.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.0)

## 0.4.1

### 📝 Docs

- Say what token the two organization cards need ([#113](https://github.com/stats-forge/github-stats-forge/pull/113) by [@marcalexiei](https://github.com/marcalexiei))

  Organization data is granted separately from personal data, so the token that draws a stats
  card is not automatically one that draws an organization card. Both pages now carry the
  grant each kind of token needs, rather than leaving it to be discovered from an error.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.7.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.7.1)

## 0.4.0

### ✨ Features

- Add the organization activity card ([#106](https://github.com/stats-forge/github-stats-forge/pull/106) by [@marcalexiei](https://github.com/marcalexiei))

  What an organization did over a window:
  pull requests opened and merged, issues opened and closed,
  and — behind `show` — discussions opened and commits authored.
  `days` sets the window, which ends today and defaults to 30.

### 🐛 Fixes

- Reach the docs and the anvil from a phone ([#105](https://github.com/stats-forge/github-stats-forge/pull/105) by [@marcalexiei](https://github.com/marcalexiei))

  The header's two links were hidden under 50rem,
  where a splash page has no sidebar and so no menu button —
  which left the anvil reachable from nowhere.
  They take a row of their own there now.

### 📝 Docs

- Keep the GitHub token off the command line ([#107](https://github.com/stats-forge/github-stats-forge/pull/107) by [@marcalexiei](https://github.com/marcalexiei))

  Every `docker run` example uses `--env-file` instead of `-e PAT_1=github_pat_...`,
  and self-hosting gained a "Where the token lives" section: env files, Compose,
  a secret manager and a KMS-backed Kubernetes Secret.

- Group the cards by subject, and say where a page sits ([#105](https://github.com/stats-forge/github-stats-forge/pull/105) by [@marcalexiei](https://github.com/marcalexiei))

  The sidebar and the overview page divide them the way the anvil's picker does:
  a user's, a repository's or gist's, then an organization's.
  A card page is titled with the card's own name,
  above a `Cards / User` trail taken from the sidebar.

- **anvil:** Plainer wording in the backdrop and source tooltips ([#103](https://github.com/stats-forge/github-stats-forge/pull/103) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.7.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.7.0)

## 0.3.0

### ✨ Features

- Show a recorded CLI session on the CLI page ([#98](https://github.com/stats-forge/github-stats-forge/pull/98) by [@marcalexiei](https://github.com/marcalexiei))

  The page now opens with a screen capture of the card being built:
  the stats card open above the terminal,
  the menu picking a theme,
  and the card redrawn when it is generated.

  `.mp4` joins the static handler's content types,
  which answered an unknown extension `application/octet-stream` —
  and under `nosniff` the browser refuses that rather than mislabelling it.

## 0.2.1

### 🐛 Fixes

- Let the anvil's fractional options take a fraction ([#89](https://github.com/stats-forge/github-stats-forge/pull/89) by [@marcalexiei](https://github.com/marcalexiei))

  Every numeric field carried an implicit step of `1`,
  so `border_radius`, `size_weight` and `count_weight` refused a typed `4.5`.

## 0.2.0

### ✨ Features

- Report a late draw in the anvil, and stand the card on its own ground ([#86](https://github.com/stats-forge/github-stats-forge/pull/86) by [@marcalexiei](https://github.com/marcalexiei))

  The image carries the documentation site, so the anvil it serves gains both of these.
  A draw that is taking a while now says so — which on an instance is every redraw
  that misses the cache and reaches GitHub.
  The preview's ground follows the background the card itself asks for,
  so a dark theme is judged against a dark page rather than against the site's own panel;
  a control says so and moves with it, holding still where the background names neither.

## 0.1.1

### 👷 CI

- Publish the image, which the release gate had been skipping ([#83](https://github.com/stats-forge/github-stats-forge/pull/83) by [@marcalexiei](https://github.com/marcalexiei))

  `release.yml` read the changesets action's output as `hasChangesets`,
  where v2 names it `has-changesets`.

## 0.1.0

### ✨ Features

- **server:** Serve the documentation, and an anvil that draws from the instance ([#79](https://github.com/stats-forge/github-stats-forge/pull/79) by [@marcalexiei](https://github.com/marcalexiei))

  The image now carries the documentation site, built from the same commit,
  so an instance documents the version that is running rather than pointing at a copy.
  It is served from `SITE_DIR`, claimed after the cards so nothing can shadow one.

  The anvil at `/anvil/` draws from the instance itself:
  real cards, from its tokens and its allowlists,
  with the card's URL beside the saved file — the one thing a static build cannot know.
  A picker falls back to the recording, which is what an instance with no `PAT_1` still has.
  The page says which of the two is drawing, because only one of them keeps what you type
  in the browser.

  The site marks itself as self-hosted: an amber icon, a chip beside the title,
  a suffix on the tab and a banner on the landing page.

- **server:** Answer 403 for an account a pinned instance does not serve ([#79](https://github.com/stats-forge/github-stats-forge/pull/79) by [@marcalexiei](https://github.com/marcalexiei))

  `ALLOWLIST` and `GIST_ALLOWLIST` now do what the README said they did,
  core having started enforcing them.
  `STRICT_HTTP_STATUS` maps the new `not_allowed` code to `403`,
  and the README says plainly that the list does not cover the wakatime card
  and is not authentication.

- **server:** Serve the cards over HTTP, in a container image ([#79](https://github.com/stats-forge/github-stats-forge/pull/79) by [@marcalexiei](https://github.com/marcalexiei))

  An HTTP server over core's api handlers, and the image it ships in.
  One path per card, `200` with the drawn error card by default so a README shows the reason
  rather than a broken image, and the truth in `Card-Status` / `Card-Error-Code` headers —
  `STRICT_HTTP_STATUS=true` answers with real status codes instead.
  Caching is a three-row TTL table plus a copy the process holds,
  so a hot README costs one GitHub request per TTL rather than one per view.

  The image runs the TypeScript sources: no build step, nothing bundled,
  and what runs in the container is what is in the repository.
  It is published to GHCR by the same release that publishes to npm.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.6.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.6.0)
