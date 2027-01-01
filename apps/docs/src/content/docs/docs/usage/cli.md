---
title: The CLI
description: Render a card to a local SVG file, one prompt at a time.
---

```sh
npx @stats-forge/github-stats-forge-cli
```

The CLI asks which card you want, asks for the options that card needs, renders it, and leaves the menu open so you can change one thing and look again.
Every card on this site was made with it.

<!-- demo: cli -->

It is how you settle on a card.
To keep one current in a repository afterwards, hand the options you arrived at to [the GitHub Stats Forge action](https://github.com/stats-forge/github-stats-forge-action),
which is the recommended way to draw them and takes the same query string.

## The menu

Once the card is picked and the answers it cannot render without are in, every other option sits in
one list, under the heading that says what it governs:

| Section           | What sits under it                                                          |
| ----------------- | --------------------------------------------------------------------------- |
| What it counts    | The date range, the scope and the filters — what the figures are drawn from |
| What it shows     | Which stats are drawn, the layout, the icons                                |
| Text and size     | The title, the width, the number format, the locale                         |
| Colors and border | The theme and every color, a card's own ones included                       |

A section a card has no options for is dropped. The three actions sit above them, under a heading of their own.

Arrow keys move, and typing jumps to the first row starting with what you typed, so the actions are
one key away: `g` "Generate the card", `s` "Save these options", `q` "Quit". An option nothing has
answered reads a dimmed `—`.

## A token

Every card but WakaTime needs a [GitHub token](../tokens/). The CLI looks for one in this order:

1. `--pat <token>`, repeatable, when you want to pass it explicitly.
2. `PAT_1`, `PAT_2`, … in the environment.
3. `PAT_1` in a `.env` file next to you, or the one `--env-file` names.
4. `GH_TOKEN`, then `GITHUB_TOKEN`, as the GitHub CLI and GitHub Actions set them.
5. A prompt, if it still has none.

On a GitHub Enterprise Server, `GITHUB_API_URL` names its API, `https://HOST/api/v3`, as its
runners already set it. It decides where your token is sent, so the CLI takes it from the environment
or the file `--env-file` names, and stops when a `.env` it found by itself sets it. From
such a file it reads only tokens and `WAKATIME_HOSTS`.

The WakaTime card reads `wakatime.com` alone unless `WAKATIME_HOSTS` lists the hosts its
`wakatime_host` may name, in the environment or the env file, as on a
[self-hosted instance](../self-hosting/#pinning-it-to-yourself):
`WAKATIME_HOSTS=wakatime.com,localhost:3000`.

The `GITHUB_TOKEN` a workflow is given cannot read gists or an organization's members, so the gist
and organization cards need a token of your own.

A token spelled out on the command line lands in your shell history, so prefer `--pat "$token"`, or
the prompt, which hides what you type.

## Flags

| Flag                | What it does                                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------------------------------- |
| `-c, --card <id>`   | Skip the first prompt: `stats`, `top-langs`, `pin`, `org`, `org-activity`, `contributed-to`, `gist`, `wakatime` |
| `-o, --out <file>`  | Where to write the SVG, creating its folders; the default is named after the card and its subject               |
| `--config <file>`   | A saved card to load, and where "Save these options" writes                                                     |
| `--options <query>` | Options as a query string, layered over `--config`                                                              |
| `-g, --generate`    | Render what `--config` holds and exit, without opening the menu                                                 |
| `--check`           | As `--generate`, but exit 1 when the file at `--out` differs, writing nothing                                   |
| `--print-query`     | Print the options as a query string and exit, without rendering                                                 |
| `--include-private` | Count [private repositories](#private-repositories) on the cards that leave them out                            |
| `--pat <token>`     | A GitHub token; repeat the flag for several                                                                     |
| `--env-file <file>` | Which env file to read `PAT_1`, `PAT_2`, … and `WAKATIME_HOSTS` from                                            |
| `-h, --help`        | The same list, from the tool                                                                                    |

## Private repositories

The `contributed-to` and `pin` cards never show a private repository, even when your token can read
it. `--include-private` counts them where a card leaves them out by default:

- on `top-langs`, in the languages;
- on `stats`, in the stars, in `contributed_to_all_time` and inside a `scope`;
- on `org-activity` and `org-calendar`, in every count.

The card then shows those numbers, and the scope's name, to whoever can open the SVG, so check where
you publish it. Any other card refuses the flag.

The flag is not a card option: no query string or saved card carries it, and a
[server](../self-hosting/) has no such setting, since it answers anyone who asks.

## Saving a card

The menu can write what you answered to a file:

```json
{
  "version": 1,
  "card": "stats",
  "username": "octocat",
  "show_icons": "true",
  "theme": "cobalt_dark"
}
```

It is a query string in JSON, every value a string, so it survives being edited by hand. `card`
and `version` are the only keys that are not options. A `version` higher than the CLI knows is
refused rather than guessed at; a file without one is read as version 1.

Load it again with `--config`, and the menu opens on those answers.
Add `--generate` and it renders and exits, which is what a script or a scheduled job wants:

```sh
npx @stats-forge/github-stats-forge-cli --config card.json --generate --out stats.svg
```

`--check` in its place renders the same card and compares it with `stats.svg`, writing nothing: it
exits 1 when the file is missing or out of date, so a job can tell whether a commit is due.

A card that could not be drawn exits 1, or 75 when a later run may draw it, as after a rate limit
or an outage. A scheduled job can keep the SVG it has and try again rather than fail:

```sh
npx @stats-forge/github-stats-forge-cli --config card.json --generate --out stats.svg || [ $? -eq 75 ]
```

## The query string

Every other way of drawing a card takes a query string: [the action](https://github.com/stats-forge/github-stats-forge-action)'s
`options` input, a hosted image URL, the card builder's query box. The CLI reads and writes the
same thing, so a card you settle on here goes straight into a workflow:

```sh
npx @stats-forge/github-stats-forge-cli --config card.json --print-query
```

```text
?username=octocat&show_icons=true&theme=cobalt_dark
```

Paste that into the action and it draws the card you just tuned:

```yaml
- uses: stats-forge/github-stats-forge-action@fb1de58aba707e9a50a3b492d931ba67707cb491 # v0.20.0
  with:
    card: stats
    options: '?username=octocat&show_icons=true&theme=cobalt_dark'
    path: profile/stats.svg
```

`--print-query` renders nothing, so it needs no token and no terminal — it works in a script.
"Print the query" in the menu does the same for the card you are tuning, and leaves the menu open.

It reads the same form back. `--options` takes a bare query string, one with its `?`, or a whole
card URL to take the query off, so you can bring a card back out of a workflow or a README to
change one thing:

```sh
npx @stats-forge/github-stats-forge-cli --card stats \
  --options '?username=octocat&show_icons=true&theme=cobalt_dark'
```

Given both, `--options` layers over `--config` rather than replacing it, so one saved card plus one
option is a whole variant:

```sh
npx @stats-forge/github-stats-forge-cli --config card.json --options '?theme=ember_dark' --print-query
```

## In a README

The SVG goes in a README like any image: see [In a README](../in-your-readme/).
