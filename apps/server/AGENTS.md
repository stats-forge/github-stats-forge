# The server and its image

> Scoped to this tree; the repo-wide rules are in the root `AGENTS.md`.

An HTTP server over core's `./api` handlers, shipped as a container image; a rule with no link comes
from [#79]. **It owns routing, HTTP status and headers, caching and the process, and nothing else**:
`CardConfig.fromEnv` reads the tokens and allowlists, and `ApiResult` says what failed.

## Never

- **Never log a query value or a token.** One JSON line per request on stdout, built from the
  response's headers; `PersonalAccessToken` carries the env var's `name` for this.
  - **Core's diagnostics are JSON lines too, through `coreLogger`**, marked `"event": "core"`. Their
    text is core's and can name a login, as GitHub's `NOT_FOUND` message does: a known gap.
- **Never add a build step.** Node strips the types and `--conditions=@github-stats-forge/source` points at
  core's source, so the image runs the repository. A rolldown bundle was removed: nobody could diff
  it, and its `resolve.conditionNames` fails quietly when misspelt `conditions`.
- **Never let a rejection escape the adapter**: Node 24 dies on one. A throwing handler answers
  `500`, `static.ts` answers `undefined` for what it cannot read, and `tests/node.spec.ts` covers
  the catch.
- **No framework and no dependency**: `node:http` plus `URL` is the surface. Should middleware ever
  justify one, Hono speaks `Request`/`Response`; Express does not.
- **No `X-` prefix on a header** (RFC 6648), `X-Content-Type-Options` excepted, being that header's
  registered name.

## Shape

- **The core is `(request: Request) => Promise<Response>`**; only `node.ts` knows an
  `IncomingMessage`, so an endpoint tests with no socket and no token.
- **At runtime it imports core alone.** `tests/routes.spec.ts` checks `routes.ts` against core's
  exports and the catalog's ids, the catalog being a devDependency for that test only.
- **A failure answers `200` with the drawn error card**, since GitHub's image proxy shows only a
  `200`, and puts the truth in `Card-Status`, `Card-Error-Code`, `Card-Error-Param` and `Card-Cache`.
  `STRICT_HTTP_STATUS=true` sends the real codes.
- **`/statusz` reports the cache and each token's budgets, by name and by `x-ratelimit-resource`**
  (search runs out long before GraphQL, and REST sends `token` where GraphQL sends `bearer`), read
  off the `x-ratelimit-*` headers of answers already passing through `RateLimits.observing`, below `holdingUpstream` so a
  held answer is never read twice. It never sends a request of its own.
- **An empty env var is an unset one**: `docker compose` writes `""` for `${VAR:-}`, and an empty
  `CACHE_SECONDS` read as `0` would turn caching off. `fromEnv` guards it and drops an empty `PAT_2`;
  `tests/config.spec.ts` covers both.

## Caching

- **`finish` compresses text, cards and site alike, through `compress.ts`**: brotli at quality 5,
  since 11 is for files compressed once, or gzip; nothing under `MIN_BYTES`. A compressible answer
  says `Vary: Accept-Encoding` even when sent plain, and a `HEAD` is compressed before it is
  emptied, so its `Content-Length` matches the `GET`.
- **A card carries a weak `ETag` of its body, and a matching `If-None-Match` gets a `304`**: weak,
  so a proxy that compresses the body may keep it. A failure sent with its real status never does.
- **A held answer carries `Age`, never a restarted `max-age`**, which overrode the caller's
  `cache_seconds`.
- **The copy is held for the deployment's default; `cache_seconds` shapes only the header.**
  `cacheKey` drops it so every caller shares one entry, and `cache_seconds=0` skips the held copy, so
  a `no-store` answer is never a `Card-Cache: hit`.
- **One render per key at a time**: concurrent requests share the one in flight.
- **`CardCache` is never `undefined`**: a TTL of `0` stores nothing.
- **Upstream answers are held too, by `holdingUpstream`**, wrapping the transport `CardConfig` takes,
  which every request core makes goes through, WakaTime's included: a card whose look alone changed
  costs no request, keyed by method, URL and body but never the token. It keeps a success for
  `UPSTREAM_HOLD_SECONDS`, not a card's TTL, so a card redrawn on expiry sees new numbers. It never
  keeps a non-2xx, a non-JSON body, a top-level `message`, or a GraphQL answer without `data` or
  with an error other than `NOT_FOUND`: GitHub puts a rate limit and a refusal there.
  - **A caller who joined a request another caller's timeout aborted asks again itself**: the
    shared request runs on its first caller's signal.
  - **It is bounded by size, `CACHE_UPSTREAM_MB`, not by count**: one GraphQL answer can outweigh a
    hundred cards. The least used goes first, an expired answer goes at the next miss, and one larger
    than the whole budget is never kept, so it cannot push the others out.
  - **Not a `WeakRef` cache**: V8 clears those at its next collection, which would hold nothing for
    long and nothing predictably.
- **`CACHE_DIR` keeps the card cache across a restart**: `saveCache` writes it after
  `closeGracefully` and `loadCache` reads it before `listen`, both in `index.ts`. Only successes are
  written, an error's TTL being minutes; a restored card keeps its `storedAt`, so its `Age` is true,
  and takes this process's stale window. A file of another `CACHE_FILE_VERSION` is ignored: bump it
  when a change narrows what a card shows, or an upgrade goes on serving the old cards. Neither
  function throws: an empty cache only costs redraws.
- **A success is kept `STALE_SECONDS` past its TTL** (`STALE_WHILE_REVALIDATE` by default, `0` for
  none) to answer for a redraw that fails retryably. `get` sees the fresh entries and `getStale` the
  rest; a retryable error never overwrites the kept card, the stale answer is sent with
  `TTL.retryableError`, and `cache_seconds=0` refuses it. An error is never kept stale, and eviction
  drops stale before fresh.
- **Errors are held apart from the cards, under the same cap**: anyone can send errors by the hundred,
  and 500 of them once emptied the cache. Every error is held: no code says whether it cost a request,
  since a renderer raises `invalid_param` too. Valid queries still push cards out: the self-hosting page
  asks for a rate limit in front.

## The site it carries

- **`SITE_DIR` turns the site on, its handler claimed last**, after `/api/**`, `/healthz` and
  `/statusz`, so nothing it holds can shadow a card. `/_astro/**` is immutable, the rest kept 300s.
  - **It must be a build for `/`**: `SITE_BASE` is baked in, and a Pages build 404s every asset.
  - **`pnpm server:hosted` is the Dockerfile's site build plus `server:standalone` with
    `SITE_DIR=../docs/build`**. A shell variable beats the `.env`, so one `.env` serves both scripts.
  - **`send` and a `HEAD`'s `Content-Length` go through `arrayBuffer`**: a string corrupts a PNG.
  - **`toRequest` copies only `FORWARDED_HEADERS`**, the ones the handler reads.
- **`SITE_SERVER=true` tells the anvil a server is under it**, told rather than probed, so the Pages
  build makes no `/healthz` request.

## The image

- **The image build is the one CI check outside `validate`**, needing docker and minutes. CI's
  `image` job builds it, starts it and asks for a card.
- **`node:26-alpine`, pinned by digest** in both `FROM` lines, which Renovate bumps together.
  Distroless costs the shell, and `bookworm` differs only in libc. Revisit for a glibc dependency or
  flaky cluster DNS (musl's resolver).
- **A tool the image installs by name carries its version**, as corepack does: an unpinned one is
  whatever was published last, run during the release. A `customManagers` entry moves it.
- **The base stage deletes the root `prepare` script**, which neither stage can run (no lefthook
  under `--prod`, no `.git` for the site). `LEFTHOOK=0` silences the hooks, not `lefthook install`.
- **The healthcheck is `src/healthcheck.ts`**, typechecked and linted. It needs `agent: false`, or a
  kept-alive socket outlives its timeout, and sets `process.exitCode` rather than calling
  `process.exit`. `health.ts` holds `HEALTH_PATH` and the default port and host, so the check imports
  no card code and dials what `HOST` bound.
- **`base` is `--platform=$BUILDPLATFORM`; only `runtime` is multi-arch**: the install and the site
  build give the same bytes everywhere. The pnpm store cache mount helps local builds only, and a
  registry cache saved nothing ([#83]); measure before reinstating one.

## The release

- **`release.yml` only stages on npm; `release-tags.yml`, run by hand once the versions are approved,
  tags them and publishes to GHCR and Pages.** `.github/scripts/tag-server.sh` tags the server, which
  the shared action skips as private, and its `ref` gates the image job. `publish-image.yml` skips a
  version already pushed, so a re-run cannot republish.
  - **Tagging the server releases Pages with it** ([#133]); `deploy-docs.yml` keeps
    `workflow_dispatch` for a build between releases.
  - **`annotate` names the image on the release** ([#135]), after `image`, re-reading the body so a
    re-run does not append twice.
- **The two called workflows have distinct concurrency groups**: in a called workflow
  `github.workflow` is the caller's name, so the image group is suffixed `-image`.
- **A workflow calls its sibling with `$/`, not `./`**: the documented same-commit form, not a typo.

[#79]: https://github.com/stats-forge/github-stats-forge/pull/79
[#83]: https://github.com/stats-forge/github-stats-forge/pull/83
[#133]: https://github.com/stats-forge/github-stats-forge/pull/133
[#135]: https://github.com/stats-forge/github-stats-forge/pull/135
