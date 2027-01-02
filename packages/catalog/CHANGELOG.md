# @stats-forge/github-stats-forge-catalog

## 0.9.0

### 💥 Breaking changes

- Say what every option does with `description`, and what it takes with `accepts` ([#678](https://github.com/stats-forge/github-stats-forge/pull/678) by [@marcalexiei](https://github.com/marcalexiei))

  Both are required on `CardOption`, and `description` on `CardField`, for code that builds its own.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.22.2`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.22.2)

## 0.8.2

### 👷 CI

- Release through npm staged publishing ([#667](https://github.com/stats-forge/github-stats-forge/pull/667) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.22.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.22.0)

## 0.8.1

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.21.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.21.0)

## 0.8.0

### ✨ Features

- Add `breakdown` to the WakaTime card, splitting the time by language, editor, operating system or category, several at once as sections ([#599](https://github.com/stats-forge/github-stats-forge/pull/599) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.20.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.20.0)

## 0.7.0

### ✨ Features

- Count only the repositories last pushed to in a range on the top languages card, with `pushed_from` and `pushed_to` ([#518](https://github.com/stats-forge/github-stats-forge/pull/518) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.19.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.19.0)

## 0.6.2

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.18.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.18.0)

## 0.6.1

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.17.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.17.0)

## 0.6.0

### ✨ Features

- Lay the stats card's rows out in two columns with `layout=columns` ([#440](https://github.com/stats-forge/github-stats-forge/pull/440) by [@marcalexiei](https://github.com/marcalexiei))

- Pick the WakaTime card's window with `range`, from the last 7 days to all time ([#441](https://github.com/stats-forge/github-stats-forge/pull/441) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Rename the source export condition to `@github-stats-forge/source`, so another workspace's `@stats/source` no longer loads TypeScript from `node_modules` ([#459](https://github.com/stats-forge/github-stats-forge/pull/459) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.16.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.16.0)

## 0.5.0

### ✨ Features

- Offer `locale` as a list of the available codes, so the CLI and the anvil let you pick one ([#408](https://github.com/stats-forge/github-stats-forge/pull/408) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.15.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.15.0)

## 0.4.1

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.14.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.14.0)

## 0.4.0

### 💥 Breaking changes

- Take one theme, or a `light,dark` pair, as the only color option ([#366](https://github.com/stats-forge/github-stats-forge/pull/366) by [@marcalexiei](https://github.com/marcalexiei))

  The color params and `theme_light`/`theme_dark` are gone: a pair such as `theme=ember_light,ember_dark`, the default, follows the viewer's color scheme. Adds `github_light`, `github_dark` and `github_dark_dimmed`.

### ✨ Features

- Add the organization calendar card, an organization's weeks as a row of heat, at `/api/org-calendar` ([#373](https://github.com/stats-forge/github-stats-forge/pull/373) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.13.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.13.0)

## 0.3.0

### 💥 Breaking changes

- Read each option's kind and choices from core ([#350](https://github.com/stats-forge/github-stats-forge/pull/350) by [@marcalexiei](https://github.com/marcalexiei))
  `COMMON_OPTIONS` is no longer exported; read each card's options, shared ones included, off `cards`.

### 🐛 Fixes

- Name a card's files `<answers>-<card>`, as the site does, so a pin names its owner and two organizations' cards no longer share one file ([#347](https://github.com/stats-forge/github-stats-forge/pull/347) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.12.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.12.0)

## 0.2.0

### ✨ Features

- Add `notebooks=code` to the top-languages card, counting notebooks' code cells as their kernel's language ([#295](https://github.com/stats-forge/github-stats-forge/pull/295) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.11.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.11.0)

## 0.1.4

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.10.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.10.0)

## 0.1.3

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.9.0`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.9.0)

## 0.1.2

### ✨ Features

- Let the gist card's animation be turned off ([#191](https://github.com/stats-forge/github-stats-forge/pull/191) by [@marcalexiei](https://github.com/marcalexiei))

  `disable_animations=true` stops the fade-in, as it already does on the other cards.
  The card animates by default, which is what it did before.

- Animate the repository pin card, and let disable_animations stop it ([#189](https://github.com/stats-forge/github-stats-forge/pull/189) by [@marcalexiei](https://github.com/marcalexiei))

  The card was drawn without animation and nothing could change that. It now behaves like
  every other card: the fade-in plays by default, and `disable_animations=true` turns it off.

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.3`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.3)

## 0.1.1

### 📝 Docs

- Cut each README to a front door and link the documentation site ([#150](https://github.com/stats-forge/github-stats-forge/pull/150) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@stats-forge/github-stats-forge-core@0.8.1`](https://github.com/stats-forge/github-stats-forge/releases/tag/%40stats-forge%2Fgithub-stats-forge-core%400.8.1)

## 0.1.0

### ✨ Features

- Publish the card and option catalog as its own package ([#126](https://github.com/stats-forge/github-stats-forge/pull/126) by [@marcalexiei](https://github.com/marcalexiei))

  Every card's options — the query param, the label, the kind, the choices and the hint —
  moved here from the CLI, which had carried them since the first prompt.
  Reading them costs core and nothing else now, rather than the six inquirer prompts behind the CLI.
