---
title: Self-hosting
description: Run the cards on your own server, from a container image, with your own tokens.
---

```sh
docker run -p 9000:9000 --env-file cards.env ghcr.io/stats-forge/github-stats-forge-server
```

A card is then at `http://localhost:9000/api/stats?username=you`. `cards.env` holds one line,
`PAT_1=` and a GitHub token — see [Where the token lives](#where-the-token-lives).

Prefer it to the [GitHub Action](https://github.com/stats-forge/github-stats-forge-action) when the
numbers should be live, or the token should stay on a machine you own.

## What it serves

`GET` and `HEAD`, one path per card; a trailing slash resolves to the same route.

| Path                  | Draws                         |
| --------------------- | ----------------------------- |
| `/api/stats`          | commits, PRs, issues, a rank  |
| `/api/top-langs`      | most-used languages           |
| `/api/pin`            | one repository                |
| `/api/org`            | an organization               |
| `/api/org-activity`   | its PRs, issues and commits   |
| `/api/org-calendar`   | its weeks, as a heat calendar |
| `/api/contributed-to` | repositories contributed to   |
| `/api/gist`           | one gist                      |
| `/api/wakatime`       | WakaTime coding time          |
| `/healthz`            | `{"status":"ok"}`             |
| `/statusz`            | how the instance is doing     |

Every option on [Common options](../../customization/common-options/) and each card's page is a
query param, spelled the same.

The image also serves this site at `/`, built from the same commit, and `/anvil/` draws from the
instance itself, with your tokens.

## A failure is still an image

GitHub's image proxy shows only a `200`, so a failure answers `200` with the error drawn as a card,
and says what happened in headers:

| Header             | Says                                               |
| ------------------ | -------------------------------------------------- |
| `Card-Status`      | `success` or `error`                               |
| `Card-Error-Code`  | why it failed                                      |
| `Card-Error-Param` | the parameter at fault, when the failure names one |
| `Card-Cache`       | `hit`, `miss` or `stale`                           |

`STRICT_HTTP_STATUS=true` answers with the real status code instead, for anything that is not a
README.

## Pinning it to yourself

Without a list, an instance draws a card for anyone, on your rate limit:

```sh
ALLOWLIST=you,your-org
GIST_ALLOWLIST=0123456789abcdef0123456789abcdef
```

`ALLOWLIST` names the GitHub logins it serves, case-insensitively, on every card that takes one.
A gist is named by its id, so only `GIST_ALLOWLIST` guards the gist card. Neither covers the
WakaTime card, and neither is authentication: they limit whose cards are drawn, not who asks.

The WakaTime card fetches from `wakatime.com` alone unless `WAKATIME_HOSTS` lists the hosts its
`wakatime_host` may name. Anything else is refused, and so is a redirect from a listed host, so
nobody can point your instance at an address on its own network. To serve a Wakapi beside WakaTime, list both:

```sh
WAKATIME_HOSTS=wakatime.com,wakapi.example.com
```

## Limiting how often anyone may ask

The server does not count requests per visitor. Someone sending many different ones can use up your
GitHub rate limit, or push the cards it holds out of memory. On an instance open to the internet, set
a limit per address in the proxy or CDN in front of it, along with `ALLOWLIST`.

GitHub's image proxy fetches every card in a README from its own few addresses, so leave room for
those.

## Keeping private repositories out

An instance answers anyone who can reach it, so **give it a token that cannot read private
repositories**. `ALLOWLIST` does not replace that: it limits whose cards are drawn, not who sees
them.

With a token that can read them, no card names your private repositories, but some count them in
their totals. [Private repositories](../tokens/#private-repositories) lists which, and the token to
use instead. No query param or variable makes a card show more.

## Configuration

Everything but `PAT_1` is optional.

| Variable                 | Default            | What it does                                                    |
| ------------------------ | ------------------ | --------------------------------------------------------------- |
| `PAT_1`, `PAT_2`, …      | —                  | GitHub tokens, used in turn; a second doubles the rate limit    |
| `PORT` / `HOST`          | `9000` / `0.0.0.0` | where it listens                                                |
| `ALLOWLIST`              | —                  | GitHub logins this instance will draw                           |
| `GIST_ALLOWLIST`         | —                  | gist ids it will draw                                           |
| `EXCLUDE_REPO`           | —                  | repositories the stats, languages and contributed-to cards skip |
| `FETCH_MULTI_PAGE_STARS` | `1`                | pages of starred repositories to count, or `true` for all       |
| `STRICT_HTTP_STATUS`     | `false`            | answer with the status code a failure deserves                  |
| `CACHE_SECONDS`          | —                  | default lifetime of a drawn card; `0` turns caching off         |
| `STALE_SECONDS`          | `86400`            | how long a held card covers a failing redraw; `0` for none      |
| `CACHE_UPSTREAM_MB`      | `16`               | memory for GitHub's and WakaTime's answers; `0` holds none      |
| `CACHE_DIR`              | —                  | where held cards are kept across a restart                      |
| `CORS_ORIGIN`            | —                  | the one origin allowed to read a card from script               |
| `GITHUB_API_URL`         | GitHub.com's       | a GitHub Enterprise Server's API, `https://HOST/api/v3`         |
| `WAKATIME_HOSTS`         | `wakatime.com`     | WakaTime hosts the card may fetch from, `host` or `host:port`   |

See [GitHub tokens](../tokens/) for which token each card needs.

## Where the token lives

Never `-e PAT_1=…`: the token would land in your shell history, the process list and
`docker inspect`. The server reads it from the environment, once at startup.

### An env file

```sh
umask 077
printf 'PAT_1=%s\n' "$token" > cards.env
docker run -p 9000:9000 --env-file cards.env ghcr.io/stats-forge/github-stats-forge-server
```

`--env-file` takes each value literally, quotes included. Keep the file out of version control.

### A token already in the environment

```sh
export PAT_1="$(pass github/cards)"
docker run -p 9000:9000 -e PAT_1 ghcr.io/stats-forge/github-stats-forge-server
```

### Docker Compose

```yaml
services:
  cards:
    image: ghcr.io/stats-forge/github-stats-forge-server:latest
    ports:
      - '9000:9000'
    environment:
      PAT_1: ${PAT_1:?set PAT_1 in a .env file beside this one}
```

The token goes in a `.env` beside it, and `:?` refuses to start without one. The repository's
`docker-compose.yml` is this file.

### From a secret manager

```sh
# cards.env holds: PAT_1=op://Private/github-cards/credential
op run --env-file cards.env -- \
  docker run -p 9000:9000 -e PAT_1 ghcr.io/stats-forge/github-stats-forge-server
```

A manager that only prints the value goes through a shell assignment, which keeps it out of the
arguments:

```sh
PAT_1="$(aws secretsmanager get-secret-value \
  --secret-id github-cards --query SecretString --output text)" \
  docker run -p 9000:9000 -e PAT_1 ghcr.io/stats-forge/github-stats-forge-server
```

### Kubernetes

```yaml
envFrom:
  - secretRef:
      name: github-cards
```

Sync that Secret from your cloud's secret manager with the External Secrets Operator or the Secrets
Store CSI Driver.

## How it is doing

`/statusz` answers JSON: how many cards are held, how many answers were a `hit`, a `miss` or
`stale` since it started, and each token's budgets as GitHub last reported them, by variable name
alone. GitHub counts GraphQL, REST and search apart, so a token lists one budget for each it has
used, and none until a card has used it.

Its log is JSON on stdout, one line per request (`LOG_REQUESTS=false` turns those off) and one per
diagnostic, such as a token that hit its rate limit, marked `"event": "core"`.

## Which version you run

No tag is `latest`. Each release also publishes its exact version and a `major.minor` that follows
its patches:

```sh
docker run -p 9000:9000 --env-file cards.env ghcr.io/stats-forge/github-stats-forge-server:0.4
```

What changed is in the [GitHub releases](https://github.com/stats-forge/github-stats-forge/releases).

## Caching

A card is held for ten hours, a failure that might fix itself for ten minutes, and one that will not
for an hour. If a redraw fails, the last good card is served for up to a day longer, or for
`STALE_SECONDS`.
`?cache_seconds=` asks for a life between four and twenty-four hours; `CACHE_SECONDS=0` turns
caching off.

With `CACHE_DIR` set, the held cards are written there when the server stops and read back when it
starts, so a restart or an upgrade does not redraw every card. In Docker, give it a volume the
`node` user can write:

```sh
docker run -p 9000:9000 --env-file cards.env \
  -v cards-cache:/home/node/cache -e CACHE_DIR=/home/node/cache \
  ghcr.io/stats-forge/github-stats-forge-server
```

Cards and the site's pages are sent compressed, brotli or gzip, to a browser that accepts it, so
a proxy in front need not compress them again.

Each card carries an `ETag`, so a browser or proxy revalidating one it holds gets a `304` and no
body when nothing changed.

GitHub's and WakaTime's answers are held for five minutes, so a card drawn again with only its look
changed, such as another theme, or the anvil redrawing as you change an option, costs no request. A rate limit or
an error is never held, and past `CACHE_UPSTREAM_MB` the answer used longest ago goes first.

## In a README

```md
![your stats](https://cards.example.com/api/stats?username=you&theme=cobalt_dark)
```

Everything on [In a README](../in-your-readme/) applies unchanged.
