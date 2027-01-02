# @stats-forge/github-stats-forge-cli

## 0.12.1

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-catalog@0.9.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.9.0)
- [`@stats-forge/github-stats-forge-core@0.22.2`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.22.2)

## 0.12.0

### 💥 Breaking changes

- Refuse a `GITHUB_API_URL` set by the `.env` in the current folder ([#660](https://github.com/stats-forge/github-stats-forge/pull/660) by [@marcalexiei](https://github.com/marcalexiei))

  Pass `--env-file .env` to keep using one you trust. Without it, only tokens and `WAKATIME_HOSTS` are read from that file.

### ✨ Features

- Take `--include-private` on the org-activity and org-calendar cards ([#664](https://github.com/stats-forge/github-stats-forge/pull/664) by [@marcalexiei](https://github.com/marcalexiei))

### 👷 CI

- Release through npm staged publishing ([#667](https://github.com/stats-forge/github-stats-forge/pull/667) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.22.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.22.0)
- [`@stats-forge/github-stats-forge-catalog@0.8.2`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.8.2)

## 0.11.0

### ✨ Features

- Add `--include-private`, which counts private repositories on the stats and top-langs cards ([#653](https://github.com/stats-forge/github-stats-forge/pull/653) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.21.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.21.0)
- [`@stats-forge/github-stats-forge-catalog@0.8.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.8.1)

## 0.10.0

### 💥 Breaking changes

- Update the @inquirer prompts, which need Node 24.15 or later ([#634](https://github.com/stats-forge/github-stats-forge/pull/634) by [@marcalexiei](https://github.com/marcalexiei))

## 0.9.2

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.20.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.20.0)
- [`@stats-forge/github-stats-forge-catalog@0.8.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.8.0)

## 0.9.1

### 🔨 Build

- Update the @inquirer prompts to their latest minors ([#514](https://github.com/stats-forge/github-stats-forge/pull/514) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.19.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.19.0)
- [`@stats-forge/github-stats-forge-catalog@0.7.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.7.0)

## 0.9.0

### 💥 Breaking changes

- Fetch WakaTime stats only from the hosts `CardConfig.wakatimeHosts` lists, `wakatime.com` alone by default ([#504](https://github.com/stats-forge/github-stats-forge/pull/504) by [@marcalexiei](https://github.com/marcalexiei))

  Pass `wakatimeHosts`, or set `WAKATIME_HOSTS` where `fromEnv` or the CLI reads it, to keep a self-hosted WakaTime.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.18.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.18.0)
- [`@stats-forge/github-stats-forge-catalog@0.6.2`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.6.2)

## 0.8.2

### 🔨 Build

- Update @inquirer/checkbox to ^5.2.8 ([#470](https://github.com/stats-forge/github-stats-forge/pull/470) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Update @inquirer/confirm to ^6.3.5 ([#470](https://github.com/stats-forge/github-stats-forge/pull/470) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Update @inquirer/input to ^5.1.9 ([#470](https://github.com/stats-forge/github-stats-forge/pull/470) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Update @inquirer/number to ^4.2.6 ([#470](https://github.com/stats-forge/github-stats-forge/pull/470) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Update @inquirer/password to ^5.2.5 ([#470](https://github.com/stats-forge/github-stats-forge/pull/470) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Update @inquirer/select to ^5.2.8 ([#470](https://github.com/stats-forge/github-stats-forge/pull/470) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

## 0.8.1

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.17.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.17.0)
- [`@stats-forge/github-stats-forge-catalog@0.6.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.6.1)

## 0.8.0

### ✨ Features

- `--check` renders a saved card and fails when `--out` differs, writing nothing ([#436](https://github.com/stats-forge/github-stats-forge/pull/436) by [@marcalexiei](https://github.com/marcalexiei))

- Fall back to `GH_TOKEN`, then `GITHUB_TOKEN`, when no `PAT_n` variable holds a token ([#453](https://github.com/stats-forge/github-stats-forge/pull/453) by [@marcalexiei](https://github.com/marcalexiei))

- Exit 75 rather than 1 when a card failed in a way a later run may not repeat, such as a rate limit ([#451](https://github.com/stats-forge/github-stats-forge/pull/451) by [@marcalexiei](https://github.com/marcalexiei))

- Add `CardConfig`'s `githubApiUrl`, read from `GITHUB_API_URL`, to draw the cards from a GitHub Enterprise Server ([#454](https://github.com/stats-forge/github-stats-forge/pull/454) by [@marcalexiei](https://github.com/marcalexiei))

- Add `CardConfig`'s `logger`, taking the diagnostics core wrote to `console`; the server logs them as JSON lines and the CLI on stderr ([#450](https://github.com/stats-forge/github-stats-forge/pull/450) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Create the folders `--out` and a saved card's path name, rather than failing on a folder that is not there yet ([#452](https://github.com/stats-forge/github-stats-forge/pull/452) by [@marcalexiei](https://github.com/marcalexiei))

- Rename the source export condition to `@github-stats-forge/source`, so another workspace's `@stats/source` no longer loads TypeScript from `node_modules` ([#459](https://github.com/stats-forge/github-stats-forge/pull/459) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.16.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.16.0)
- [`@stats-forge/github-stats-forge-catalog@0.6.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.6.0)

## 0.7.2

### ✨ Features

- Offer `locale` as a list of the available codes, so the CLI and the anvil let you pick one ([#408](https://github.com/stats-forge/github-stats-forge/pull/408) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.15.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.15.0)
- [`@stats-forge/github-stats-forge-catalog@0.5.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.5.0)

## 0.7.1

### 🐛 Fixes

- Print a failed render as sentences, and say where the CLI reads its token from when there is none ([#401](https://github.com/stats-forge/github-stats-forge/pull/401) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.14.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.14.0)
- [`@stats-forge/github-stats-forge-catalog@0.4.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.4.1)

## 0.7.0

### ✨ Features

- Ask for a dark mode theme after the theme, so the menu can make a `light,dark` pair ([#366](https://github.com/stats-forge/github-stats-forge/pull/366) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.13.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.13.0)
- [`@stats-forge/github-stats-forge-catalog@0.4.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.4.0)

## 0.6.8

### ✨ Features

- Add `CardConfig`'s `requestTimeoutMs`, failing a request still waiting after that many milliseconds ([#340](https://github.com/stats-forge/github-stats-forge/pull/340) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Name a card's files `<answers>-<card>`, as the site does, so a pin names its owner and two organizations' cards no longer share one file ([#347](https://github.com/stats-forge/github-stats-forge/pull/347) by [@marcalexiei](https://github.com/marcalexiei))

- Open a saved or pasted `on`, `1` or empty boolean as set in the menu ([#355](https://github.com/stats-forge/github-stats-forge/pull/355) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.12.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.12.0)
- [`@stats-forge/github-stats-forge-catalog@0.3.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.3.0)

## 0.6.7

### 🐛 Fixes

- Update inquirer and zod ([#331](https://github.com/stats-forge/github-stats-forge/pull/331) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.11.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.11.1)

## 0.6.6

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.11.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.11.0)
- [`@stats-forge/github-stats-forge-catalog@0.2.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.2.0)

## 0.6.5

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.10.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.10.0)
- [`@stats-forge/github-stats-forge-catalog@0.1.4`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.1.4)

## 0.6.4

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.9.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.9.0)
- [`@stats-forge/github-stats-forge-catalog@0.1.3`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.1.3)

## 0.6.3

### 🔨 Build

- Update @inquirer/checkbox to ^5.2.6 ([#202](https://github.com/stats-forge/github-stats-forge/pull/202) by [@marcalexiei](https://github.com/marcalexiei))

- Update @inquirer/confirm to ^6.3.3 ([#202](https://github.com/stats-forge/github-stats-forge/pull/202) by [@marcalexiei](https://github.com/marcalexiei))

- Update @inquirer/input to ^5.1.7 ([#202](https://github.com/stats-forge/github-stats-forge/pull/202) by [@marcalexiei](https://github.com/marcalexiei))

- Update @inquirer/number to ^4.2.4 ([#202](https://github.com/stats-forge/github-stats-forge/pull/202) by [@marcalexiei](https://github.com/marcalexiei))

- Update @inquirer/password to ^5.2.3 ([#202](https://github.com/stats-forge/github-stats-forge/pull/202) by [@marcalexiei](https://github.com/marcalexiei))

- Update @inquirer/select to ^5.2.6 ([#202](https://github.com/stats-forge/github-stats-forge/pull/202) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.3`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.3)
- [`@stats-forge/github-stats-forge-catalog@0.1.2`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.1.2)

## 0.6.2

### 🔨 Build

- Accept any compatible @inquirer release ([#171](https://github.com/stats-forge/github-stats-forge/pull/171) by [@marcalexiei](https://github.com/marcalexiei))

  The six prompt packages were pinned exactly, so a patched release reached an install
  only after a release here. A caret lets one in at install time, as core's `zod` already does.

- Update @inquirer/checkbox to 5.2.5 ([#130](https://github.com/stats-forge/github-stats-forge/pull/130) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Update @inquirer/confirm to 6.3.2 ([#130](https://github.com/stats-forge/github-stats-forge/pull/130) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Update @inquirer/input to 5.1.6 ([#130](https://github.com/stats-forge/github-stats-forge/pull/130) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Update @inquirer/number to 4.2.3 ([#130](https://github.com/stats-forge/github-stats-forge/pull/130) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Update @inquirer/password to 5.2.2 ([#130](https://github.com/stats-forge/github-stats-forge/pull/130) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

- Update @inquirer/select to 5.2.5 ([#130](https://github.com/stats-forge/github-stats-forge/pull/130) by [@stats-forge-helper](https://github.com/apps/stats-forge-helper))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.2`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.2)

## 0.6.1

### 📝 Docs

- Cut each README to a front door and link the documentation site ([#150](https://github.com/stats-forge/github-stats-forge/pull/150) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.1)
- [`@stats-forge/github-stats-forge-catalog@0.1.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.1.1)

## 0.6.0

### 💥 Breaking changes

- Move the card catalog to `@stats-forge/github-stats-forge-catalog` ([#126](https://github.com/stats-forge/github-stats-forge/pull/126) by [@marcalexiei](https://github.com/marcalexiei))

  The `./cards` export is gone: `cards`, `findCard`, `COMMON_OPTIONS`, `OPTION_GROUPS`
  and `numericStep` come from that package now.
  Nothing about the prompts changes.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-catalog@0.1.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-catalog%400.1.0)

## 0.5.2

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.0)

## 0.5.1

### 💥 Breaking changes

- Read and write the card's query string, and flatten the saved card file ([#111](https://github.com/stats-forge/github-stats-forge/pull/111) by [@marcalexiei](https://github.com/marcalexiei))

  `--print-query` and a new `Print the query` action write the options as a query string, which is what the action's `options` input and a hosted card URL both take.
  `--options` reads the same form back — bare, with its `?`, or as a whole card URL — and layers over `--config`.

  A saved card no longer nests its options under `options`:
  every one sits beside `card`, which names the card they belong to, and a `version` says which shape of the file it is.

  Files written by earlier versions are not read. If you were relying on files just remove the options wrapper.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.7.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.7.1)

## 0.5.0

### ✨ Features

- Add the organization activity card ([#106](https://github.com/stats-forge/github-stats-forge/pull/106) by [@marcalexiei](https://github.com/marcalexiei))

  What an organization did over a window:
  pull requests opened and merged, issues opened and closed,
  and — behind `show` — discussions opened and commits authored.
  `days` sets the window, which ends today and defaults to 30.

### 📝 Docs

- Keep the GitHub token off the command line ([#107](https://github.com/stats-forge/github-stats-forge/pull/107) by [@marcalexiei](https://github.com/marcalexiei))

  Every `docker run` example uses `--env-file` instead of `-e PAT_1=github_pat_...`,
  and self-hosting gained a "Where the token lives" section: env files, Compose,
  a secret manager and a KMS-backed Kubernetes Secret.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.7.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.7.0)

## 0.4.1

### ✨ Features

- Ask a numeric option as a number, not as text ([#89](https://github.com/stats-forge/github-stats-forge/pull/89) by [@marcalexiei](https://github.com/marcalexiei))

  The eighteen numeric options fell through to a text prompt,
  so anything typed reached the query string unchecked.
  A count refuses a fraction now, and a weight takes one.

### 🔨 Build

- Depend on the inquirer prompts used, not on `@inquirer/prompts` ([#88](https://github.com/stats-forge/github-stats-forge/pull/88) by [@marcalexiei](https://github.com/marcalexiei))

  The meta-package pulled all ten prompts, five of them never imported.
  Ten packages leave the install, and nothing about the prompts changes.

## 0.4.0

### ✨ Features

- **cli:** Group the option menu into sections ([#76](https://github.com/stats-forge/github-stats-forge/pull/76) by [@marcalexiei](https://github.com/marcalexiei))

  Every option now sits under a heading that says what it governs:
  what the card counts, what it shows, its text and size, its colors and border.
  Generate, save and quit carry a heading of their own above them.
  The list is as tall as the terminal, an unanswered option is dimmed,
  and typing jumps to a label — `g`, `s` and `q` reach the three actions from anywhere in it.

  `CardOption` carries its section as a required `group`;
  the params a card cannot render without are `CardField`, which has none.

### 🐛 Fixes

- Point the bin at a committed shim, so a clean install can link it ([#78](https://github.com/stats-forge/github-stats-forge/pull/78) by [@marcalexiei](https://github.com/marcalexiei))

  `bin` named `build/index.js`, which does not exist until the package is built —
  so pnpm warned on every clean install of the workspace,
  once for each app that depends on the CLI, and created no bin link.
  It now names `bin.js`, three committed lines that import the built entry point.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.6.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.6.0)

## 0.3.2

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.5.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.5.0)

## 0.3.1

### ✨ Features

- **cli:** Offer the organization card ([#64](https://github.com/stats-forge/github-stats-forge/pull/64) by [@marcalexiei](https://github.com/marcalexiei))

  It asks for the organization's login, then the options that card takes.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.4.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.4.0)

## 0.3.0

### ✨ Features

- **cli:** Export the card catalog ([#58](https://github.com/stats-forge/github-stats-forge/pull/58) by [@marcalexiei](https://github.com/marcalexiei))

  `./cards` now exposes `cards`, `findCard` and `COMMON_OPTIONS`,
  so a second UI over the same options reads one list rather than keeping its own.
  The documentation site's card builder is the first to do it.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.3.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.3.0)

## 0.2.0

### ✨ Features

- **cli:** Pick a comma-separated list from checkboxes ([#46](https://github.com/stats-forge/github-stats-forge/pull/46) by [@marcalexiei](https://github.com/marcalexiei))

  `show`, `hide` and `role` name a closed set of values,
  so they are now a checkbox prompt rather than a line to type commas into:
  nothing has to be remembered or spelled right.
  The lists whose values are a repository or a language have no such set and stay free text.

  Every prompt's choices now come from core's `OPTIONS`, including `number_format`,
  which the catalog had spelled out itself in two places.

- **cli:** Offer the locale prompt on the gist and contributed-to cards ([#49](https://github.com/stats-forge/github-stats-forge/pull/49) by [@marcalexiei](https://github.com/marcalexiei))

  Both cards draw translated text now, so both take a locale.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.2.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.2.0)

## 0.1.0

### 💥 Breaking changes

- **cli:** Rename a saved card's `params` to `options` ([#28](https://github.com/stats-forge/github-stats-forge/pull/28) by [@marcalexiei](https://github.com/marcalexiei))

  A saved card is `{ card, options }` now,
  matching what the menu calls them and what a render function takes:

  ```json
  {
    "card": "stats",
    "options": {
      "username": "anuraghazra",
      "theme": "tokyonight"
    }
  }
  ```

  A file written by an earlier version still loads its card, but its `params` are ignored —
  rename the key to keep them.

- Narrow the supported Node range to `^24 || >=26` ([#17](https://github.com/stats-forge/github-stats-forge/pull/17) by [@marcalexiei](https://github.com/marcalexiei))

  `engines.node` was `>=24`, so Node 25 no longer qualifies.
  It is an odd-numbered line that never reaches LTS,
  and dropping it keeps the supported set to the two versions CI runs.

  Runtime dependencies move too: `zod` to `^4.5.4` in core,
  and `@inquirer/prompts` to `8.7.0` in the CLI.

### ♻️ Refactors

- Import relative modules with their real `.ts` extension ([#42](https://github.com/stats-forge/github-stats-forge/pull/42) by [@marcalexiei](https://github.com/marcalexiei))

  A relative specifier now names the file that exists, and `tsc` rewrites it to `.js` on emit,
  so the published JavaScript is unchanged. The declarations keep the `.ts` specifier,
  which TypeScript resolves to the sibling `.d.ts`; `attw` and `publint` check it on every CI run.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.1.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.1.0)

## 0.0.2

### 👷 CI

- Publish with npm trusted publishing (OIDC) ([`b04612a`](https://github.com/stats-forge/github-stats-forge/commit/b04612ac2c951bbaf82d446bf1826d58f63e27fb) by [@marcalexiei](https://github.com/marcalexiei))

  Releases mint their npm credentials from the workflow's OIDC token, so they carry
  provenance and there is no publish token to rotate. Neither package's API changes.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.0.2`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.0.2)
