# The catalog

> Scoped to this tree; the repo-wide rules are in the root `AGENTS.md`.

`@stats-forge/github-stats-forge-catalog` is what each card accepts (every option's param, label,
kind, group, hint and values), with the core handler beside it as `render`. **The CLI and the anvil
both read it; neither owns it** ([#126]).

- **It imports core's public api only**, so it stays small in a browser and stays a devDependency of
  `apps/server` that never reaches the image. Prompts, a DOM and files belong to the forms.
- **It is the one path to this list**: the CLI's old `./cards` export was removed, not re-exported.
- **`kind`, `choices` and `aliases` are core's, read off each handler's `PARAMS`** ([#235]): an
  entry states only its name, label, group and prose. Naming a param core never reads throws at
  import, and `tests/catalog.spec.ts` fails on a param the catalog never asks for, bar the colors
  past the menu's few.
- **`description` and `accepts` are what the docs' option tables are generated from**, in markdown
  with no relative link, since npm publishes them. An entry states `accepts` only for a format core's
  shape leaves open or choices too many to print, and one that needs it throws at import without it.
- **`common: true` moves an option from each card's table to the one on the docs' common options
  page**, so `tests/catalog.spec.ts` holds it to one wording.
- **`numericStep` answers `1`, `'any'` or `undefined` for both forms** ([#89]), so neither branches on
  `kind` and misses a new one.
- **No `min` or `max`**: the renderer already clamps.
- **The saved-card file lives here** (`CARD_FILE_VERSION`, `savedCardText`, `cardFileStem`): the CLI
  and the anvil both write it and name it alike, and the CLI's `src/index.ts` runs `main()` on import.
- **`tests/catalog.spec.ts` holds the list's invariants**: one entry per card, no param twice, no
  empty `choices`, a step that follows the kind, and each `render` matching its id.

[#89]: https://github.com/stats-forge/github-stats-forge/pull/89
[#126]: https://github.com/stats-forge/github-stats-forge/pull/126
[#235]: https://github.com/stats-forge/github-stats-forge/pull/235
