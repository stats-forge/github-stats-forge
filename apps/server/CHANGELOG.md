# @stats-forge/github-stats-server

## 0.11.0

### Minor Changes

- [#523](https://github.com/stats-forge/github-stats-forge/pull/523) [`d1650bc`](https://github.com/stats-forge/github-stats-forge/commit/d1650bcf204e9cf72f2f1936edb5915c1e2b99d6) - fix!: refuse an owner in the pin card's `repo`, which drew repositories an `ALLOWLIST` never named

  `repo` is the repository's name alone; the owner is `username`.

- [#525](https://github.com/stats-forge/github-stats-forge/pull/525) [`6b2125b`](https://github.com/stats-forge/github-stats-forge/commit/6b2125be7edb3cfccf93cb6e03adbad6dc27f142) - fix!: report each token's REST and search budgets on `/statusz`, beside GraphQL's

  A token's entry is now `{ name, budgets }`, keyed by GitHub's resource name, each with `remaining`, `limit` and `resetsAt`.

- [#518](https://github.com/stats-forge/github-stats-forge/pull/518) [`43ff2ff`](https://github.com/stats-forge/github-stats-forge/commit/43ff2ffe7b798b659d4a96e57e473ec2f52a288b) - feat: count only the repositories last pushed to in a range on the top languages card, with `pushed_from` and `pushed_to`

### Patch Changes

- [#516](https://github.com/stats-forge/github-stats-forge/pull/516) [`dd4860a`](https://github.com/stats-forge/github-stats-forge/commit/dd4860ab2f6187515924e41f74d0b519605933ab) - fix: drop the stray whitespace inside the anvil's Customization link

- [#514](https://github.com/stats-forge/github-stats-forge/pull/514) [`bb220d9`](https://github.com/stats-forge/github-stats-forge/commit/bb220d98c91cca800cd8eab999c4819011f37bba) - build: update the node:26-alpine base image

- [#514](https://github.com/stats-forge/github-stats-forge/pull/514) [`bb220d9`](https://github.com/stats-forge/github-stats-forge/commit/bb220d98c91cca800cd8eab999c4819011f37bba) - docs: pin the stats-forge/github-stats-forge-action example to v0.18.0

- [#591](https://github.com/stats-forge/github-stats-forge/pull/591) [`17e6c9f`](https://github.com/stats-forge/github-stats-forge/commit/17e6c9f6a3623ee3dde6218575d17a3b70a4e750) - docs: pin the actions/setup-node example to v7.2.0

- [#531](https://github.com/stats-forge/github-stats-forge/pull/531) [`c062a3b`](https://github.com/stats-forge/github-stats-forge/commit/c062a3b93352423a487f0e3684711aaf9340e642) - fix: say how the stats card counts `include_all_commits` for an account GitHub's search will not look up

- [#532](https://github.com/stats-forge/github-stats-forge/pull/532) [`1df054a`](https://github.com/stats-forge/github-stats-forge/commit/1df054a7692c0f5b3a5ef285e376246085aa7d5e) - fix: say the stats card's range bounds its reviews and the rank's commits and reviews
- Updated dependencies [[`047ae15`](https://github.com/stats-forge/github-stats-forge/commit/047ae15baf4a0acf2537b379e6ee5273aa03c33f), [`0e280bb`](https://github.com/stats-forge/github-stats-forge/commit/0e280bb346ca6cd868823232f6e01f5474c63ec4), [`74e83eb`](https://github.com/stats-forge/github-stats-forge/commit/74e83eb4e731baf438e0af7d94b06d312f37dbaa), [`b5345cd`](https://github.com/stats-forge/github-stats-forge/commit/b5345cdeb41d62beb51f023813fc274e82184221), [`d1650bc`](https://github.com/stats-forge/github-stats-forge/commit/d1650bcf204e9cf72f2f1936edb5915c1e2b99d6), [`b6928e5`](https://github.com/stats-forge/github-stats-forge/commit/b6928e5277f88cca0b87c1ccfb470415935b56e0), [`ca5c0c0`](https://github.com/stats-forge/github-stats-forge/commit/ca5c0c0ae6844f662d7fdea5d3942daf8ea6481a), [`c062a3b`](https://github.com/stats-forge/github-stats-forge/commit/c062a3b93352423a487f0e3684711aaf9340e642), [`84b55f7`](https://github.com/stats-forge/github-stats-forge/commit/84b55f71d721b847c863988d3bd61d3299f70adc), [`1df054a`](https://github.com/stats-forge/github-stats-forge/commit/1df054a7692c0f5b3a5ef285e376246085aa7d5e), [`35b726b`](https://github.com/stats-forge/github-stats-forge/commit/35b726b6a2cd73c9a3a8f29caf74978b15f32f01), [`43ff2ff`](https://github.com/stats-forge/github-stats-forge/commit/43ff2ffe7b798b659d4a96e57e473ec2f52a288b)]:
  - @stats-forge/github-stats-forge-core@0.19.0

## 0.10.0

### Minor Changes

- [#504](https://github.com/stats-forge/github-stats-forge/pull/504) [`a417c6b`](https://github.com/stats-forge/github-stats-forge/commit/a417c6be6cf98894992a43b7065667c56a0d9cb0) - fix!: refuse a `wakatime_host` that `WAKATIME_HOSTS` does not list, `wakatime.com` alone by default

  Set `WAKATIME_HOSTS=wakatime.com,your-wakapi.example.com` to keep serving a self-hosted WakaTime.

### Patch Changes

- [#501](https://github.com/stats-forge/github-stats-forge/pull/501) [`665f1c9`](https://github.com/stats-forge/github-stats-forge/commit/665f1c95c57c1f1fbcac4dadd217e5ed509afe2e) - docs: pin the stats-forge/github-stats-forge-action example to v0.16.0
- Updated dependencies [[`d1aac65`](https://github.com/stats-forge/github-stats-forge/commit/d1aac65db58998c0ba64b783e82996a67b137803), [`3ee181f`](https://github.com/stats-forge/github-stats-forge/commit/3ee181f7126717fdeb492cf5e191b746937c219d), [`00bef42`](https://github.com/stats-forge/github-stats-forge/commit/00bef42ab4c16413980f92c9e5be0511d9791a03), [`fe3b010`](https://github.com/stats-forge/github-stats-forge/commit/fe3b0104dfc4ca9c179ef2e3f283a2bce35d2367), [`a417c6b`](https://github.com/stats-forge/github-stats-forge/commit/a417c6be6cf98894992a43b7065667c56a0d9cb0), [`a417c6b`](https://github.com/stats-forge/github-stats-forge/commit/a417c6be6cf98894992a43b7065667c56a0d9cb0), [`8c498b3`](https://github.com/stats-forge/github-stats-forge/commit/8c498b3c97a1efbf576c2327529fe134e57b0372)]:
  - @stats-forge/github-stats-forge-core@0.18.0

## 0.9.1

### Patch Changes

- [#474](https://github.com/stats-forge/github-stats-forge/pull/474) [`b953d72`](https://github.com/stats-forge/github-stats-forge/commit/b953d72bea939831bf412d5162d0ce37edeedfb8) - fix!: draw the organization card for large organizations, which GitHub timed out on

  `fetchOrganization` counts releases and commits only under `include_releases` and `include_commits`, and returns `null` for them otherwise.

- [#472](https://github.com/stats-forge/github-stats-forge/pull/472) [`b2ec4f9`](https://github.com/stats-forge/github-stats-forge/commit/b2ec4f93e9a4e445e55860b63660c9f768070696) - docs: pin the stats-forge/github-stats-forge-action example to v0.14.0
- Updated dependencies [[`b953d72`](https://github.com/stats-forge/github-stats-forge/commit/b953d72bea939831bf412d5162d0ce37edeedfb8), [`fe259a4`](https://github.com/stats-forge/github-stats-forge/commit/fe259a4cbc8b7d066d2b4530238f98ee29bd24d3), [`340eafb`](https://github.com/stats-forge/github-stats-forge/commit/340eafb9575b7a8eb6a7b7d95b420844c36c2733), [`d5a00b8`](https://github.com/stats-forge/github-stats-forge/commit/d5a00b8c4fb5ceebb1d15d948c688f8feea40ff9), [`c87e2b8`](https://github.com/stats-forge/github-stats-forge/commit/c87e2b85e7781fa631f1fafa536f7bc15528078a), [`997b5ac`](https://github.com/stats-forge/github-stats-forge/commit/997b5ac5c27488e62c464f31209180afbcbfecc6)]:
  - @stats-forge/github-stats-forge-core@0.17.0

## 0.9.0

### Minor Changes

- [#450](https://github.com/stats-forge/github-stats-forge/pull/450) [`e877a1a`](https://github.com/stats-forge/github-stats-forge/commit/e877a1aa2958bd84b3822f12daa53d509d752730) - feat: add `CardConfig`'s `logger`, taking the diagnostics core wrote to `console`; the server logs them as JSON lines and the CLI on stderr

- [#454](https://github.com/stats-forge/github-stats-forge/pull/454) [`eb125eb`](https://github.com/stats-forge/github-stats-forge/commit/eb125ebf81f7d88d88aec17b638fd458f0f79da1) - feat: add `CardConfig`'s `githubApiUrl`, read from `GITHUB_API_URL`, to draw the cards from a GitHub Enterprise Server

- [#434](https://github.com/stats-forge/github-stats-forge/pull/434) [`5a7d3fb`](https://github.com/stats-forge/github-stats-forge/commit/5a7d3fba238b3ed467877cb9fadd6c673f91f3bd) - feat: `CACHE_DIR` keeps the drawn cards across a restart

- [#435](https://github.com/stats-forge/github-stats-forge/pull/435) [`a2a52cb`](https://github.com/stats-forge/github-stats-forge/commit/a2a52cbdfa7d716184155bd86ecc1aafeef4e081) - feat: send cards and the site compressed, brotli or gzip, to a caller that accepts it

- [#432](https://github.com/stats-forge/github-stats-forge/pull/432) [`ad4f437`](https://github.com/stats-forge/github-stats-forge/commit/ad4f4374037353f74f29a2e73c5104c1463a3125) - feat: answer a revalidation with `304 Not Modified` through a weak `ETag` on every card

- [#433](https://github.com/stats-forge/github-stats-forge/pull/433) [`5acf7d1`](https://github.com/stats-forge/github-stats-forge/commit/5acf7d18bf7c9749e8b45c028239d10b8e420bb5) - feat: `/statusz` reports the card cache and each token's rate limit

- [#440](https://github.com/stats-forge/github-stats-forge/pull/440) [`7a32f88`](https://github.com/stats-forge/github-stats-forge/commit/7a32f882298b0dfd5af68bf7d8ccfea48fb89d06) - feat: lay the stats card's rows out in two columns with `layout=columns`

- [#441](https://github.com/stats-forge/github-stats-forge/pull/441) [`6317c5b`](https://github.com/stats-forge/github-stats-forge/commit/6317c5b342a470ceeceff9bd5b43561f097e5ba1) - feat: pick the WakaTime card's window with `range`, from the last 7 days to all time

### Patch Changes

- [#437](https://github.com/stats-forge/github-stats-forge/pull/437) [`94820df`](https://github.com/stats-forge/github-stats-forge/commit/94820dfcf5b6fe71819d8bec5873ae35aed6f88d) - docs: add a changelog page, built from each package's releases

- [#445](https://github.com/stats-forge/github-stats-forge/pull/445) [`9e7919e`](https://github.com/stats-forge/github-stats-forge/commit/9e7919e61cdb19a9021ed5dbe3c3e8f9d21c934b) - docs: pin the stats-forge/github-stats-forge-action example to v0.13.4

- [#430](https://github.com/stats-forge/github-stats-forge/pull/430) [`2d5b3f9`](https://github.com/stats-forge/github-stats-forge/commit/2d5b3f9b4271302a7939f0343d79c2f16eaace2d) - docs: explain how the stats card's rank is calculated
- Updated dependencies [[`f1bc518`](https://github.com/stats-forge/github-stats-forge/commit/f1bc5185df571fe1c593c4f43be56d6ed1637878), [`e877a1a`](https://github.com/stats-forge/github-stats-forge/commit/e877a1aa2958bd84b3822f12daa53d509d752730), [`eb125eb`](https://github.com/stats-forge/github-stats-forge/commit/eb125ebf81f7d88d88aec17b638fd458f0f79da1), [`9d3dce9`](https://github.com/stats-forge/github-stats-forge/commit/9d3dce962ce277f6a6b4d9102c36d26a55f0745a), [`7a32f88`](https://github.com/stats-forge/github-stats-forge/commit/7a32f882298b0dfd5af68bf7d8ccfea48fb89d06), [`6317c5b`](https://github.com/stats-forge/github-stats-forge/commit/6317c5b342a470ceeceff9bd5b43561f097e5ba1)]:
  - @stats-forge/github-stats-forge-core@0.16.0

## 0.8.3

### Patch Changes

- [#408](https://github.com/stats-forge/github-stats-forge/pull/408) [`f715ce6`](https://github.com/stats-forge/github-stats-forge/commit/f715ce6759885dd9fa8d737d0c1ac3c9dc383b91) - feat: offer `locale` as a list of the available codes, so the CLI and the anvil let you pick one

- [#420](https://github.com/stats-forge/github-stats-forge/pull/420) [`a13e47e`](https://github.com/stats-forge/github-stats-forge/commit/a13e47ee96af760ebe7357ff63c9f8d1a53948cd) - docs: say a new translation updates the coverage snapshot

- [#414](https://github.com/stats-forge/github-stats-forge/pull/414) [`6f5c961`](https://github.com/stats-forge/github-stats-forge/commit/6f5c961b298ec38f45068ff96599f9999795c2f2) - refactor: group each card's translations by locale, refusing at compile time a key or placeholder English lacks

- [#411](https://github.com/stats-forge/github-stats-forge/pull/411) [`a95c354`](https://github.com/stats-forge/github-stats-forge/commit/a95c35429afca317e35352f5ef9fca671a31872e) - feat: write a figure's decimals with the locale's separator, as `1,2k` for `locale=de`

- [#422](https://github.com/stats-forge/github-stats-forge/pull/422) [`f28d572`](https://github.com/stats-forge/github-stats-forge/commit/f28d5722fa062427f9985103e9e9f42a7fef9d85) - docs: pin the stats-forge/github-stats-forge-action example to v0.12.0

- [#407](https://github.com/stats-forge/github-stats-forge/pull/407) [`21b9e5d`](https://github.com/stats-forge/github-stats-forge/commit/21b9e5d0fe1240c3c4d68445c7a6441c5320b66f) - feat: list Korean, Chinese, Nepali and Swedish under their standard codes `ko`, `zh-cn`, `ne` and `sv`; `kr`, `cn`, `np` and `se` still draw them, and `zh` and `uk` are accepted
- Updated dependencies [[`5ba3ff1`](https://github.com/stats-forge/github-stats-forge/commit/5ba3ff124dd01062c7cc9c5da0e10864b7b3a40a), [`dc85246`](https://github.com/stats-forge/github-stats-forge/commit/dc85246905fbf45eb29cbea47cb21b77593cc820), [`4cbfe57`](https://github.com/stats-forge/github-stats-forge/commit/4cbfe575879002c87abd3b030e583d6fdfa23740), [`fe8ca32`](https://github.com/stats-forge/github-stats-forge/commit/fe8ca325e24f0bb048ef58d7d1d03499901c53ed), [`f715ce6`](https://github.com/stats-forge/github-stats-forge/commit/f715ce6759885dd9fa8d737d0c1ac3c9dc383b91), [`2cedfe9`](https://github.com/stats-forge/github-stats-forge/commit/2cedfe9d01f8ac3ef4d3ae0aaa146a4db9d68350), [`6f5c961`](https://github.com/stats-forge/github-stats-forge/commit/6f5c961b298ec38f45068ff96599f9999795c2f2), [`a95c354`](https://github.com/stats-forge/github-stats-forge/commit/a95c35429afca317e35352f5ef9fca671a31872e), [`b1fd694`](https://github.com/stats-forge/github-stats-forge/commit/b1fd6944f3b09368d73d2cecdec9c1ad934e9243), [`f9294f4`](https://github.com/stats-forge/github-stats-forge/commit/f9294f4d0b9d4cb6fa5308161519c135f354b4ef), [`32167b8`](https://github.com/stats-forge/github-stats-forge/commit/32167b8222e791af72a429828045ff05c2de4f39), [`7ab691c`](https://github.com/stats-forge/github-stats-forge/commit/7ab691cd7f579968a3c7b77fa8eb241e2acbbc90), [`21b9e5d`](https://github.com/stats-forge/github-stats-forge/commit/21b9e5d0fe1240c3c4d68445c7a6441c5320b66f), [`612b602`](https://github.com/stats-forge/github-stats-forge/commit/612b6029aabbc48fa74c9f808be5c0a531040568), [`cbddc81`](https://github.com/stats-forge/github-stats-forge/commit/cbddc812b2f4e3bbf07b422fb344b57513ae4127)]:
  - @stats-forge/github-stats-forge-core@0.15.0

## 0.8.2

### Patch Changes

- [#398](https://github.com/stats-forge/github-stats-forge/pull/398) [`453397d`](https://github.com/stats-forge/github-stats-forge/commit/453397d7c0d6d7bff86968d05da556d3ead298bc) - docs: pin the stats-forge/github-stats-forge-action example to v0.11.1

- [#401](https://github.com/stats-forge/github-stats-forge/pull/401) [`1fb82fa`](https://github.com/stats-forge/github-stats-forge/commit/1fb82faad5e9eb1a0214b055b5d5e2e50df71334) - fix: keep the `PAT_` advice on the token and rate-limit error cards, now that core words them for any host
- Updated dependencies [[`1fb82fa`](https://github.com/stats-forge/github-stats-forge/commit/1fb82faad5e9eb1a0214b055b5d5e2e50df71334), [`1fb82fa`](https://github.com/stats-forge/github-stats-forge/commit/1fb82faad5e9eb1a0214b055b5d5e2e50df71334), [`9a9519f`](https://github.com/stats-forge/github-stats-forge/commit/9a9519f00ddde15fe216d7b8cdd98ec84cc7d78d), [`1fb82fa`](https://github.com/stats-forge/github-stats-forge/commit/1fb82faad5e9eb1a0214b055b5d5e2e50df71334)]:
  - @stats-forge/github-stats-forge-core@0.14.0

## 0.8.1

### Patch Changes

- [#382](https://github.com/stats-forge/github-stats-forge/pull/382) [`11fb424`](https://github.com/stats-forge/github-stats-forge/commit/11fb4243863c905c15d3659bca2075c8c54305fb) - docs: draw the social preview in the ember palette
- Updated dependencies [[`05d0264`](https://github.com/stats-forge/github-stats-forge/commit/05d02642503c20ed3d1e295309810fa2d5e7aad7), [`e9937c6`](https://github.com/stats-forge/github-stats-forge/commit/e9937c6f793c004c583183ac6d7775b31641a699)]:
  - @stats-forge/github-stats-forge-core@0.13.1

## 0.8.0

### Minor Changes

- [#377](https://github.com/stats-forge/github-stats-forge/pull/377) [`90c0235`](https://github.com/stats-forge/github-stats-forge/commit/90c023523c3b4db56a2eedc429d02b08e711417d) - feat: hold GitHub's and WakaTime's answers as long as a card, so redrawing one with only its look changed costs no request

- [#373](https://github.com/stats-forge/github-stats-forge/pull/373) [`073f306`](https://github.com/stats-forge/github-stats-forge/commit/073f306a273a0520c0c5e7667ea083240531294e) - feat: add the organization calendar card, an organization's weeks as a row of heat, at `/api/org-calendar`

### Patch Changes

- [#381](https://github.com/stats-forge/github-stats-forge/pull/381) [`0834daa`](https://github.com/stats-forge/github-stats-forge/commit/0834daabd96a5c9576a6dee73fda3fed3087737a) - fix: wait for a name to be typed whole before the anvil draws it, rather than drawing each half-typed one

- [#375](https://github.com/stats-forge/github-stats-forge/pull/375) [`6d5187a`](https://github.com/stats-forge/github-stats-forge/commit/6d5187a89f113d3beab24f27d56d605856aea6cb) - fix: open the self-hosted anvil on the sample card rather than an error card

- [#366](https://github.com/stats-forge/github-stats-forge/pull/366) [`8505a70`](https://github.com/stats-forge/github-stats-forge/commit/8505a7032c39c7ddc9a4c693ae077b0a80c45229) - feat: give the anvil a dark-mode theme picker and folding option sections, and preview each look of a two-theme card

- [#363](https://github.com/stats-forge/github-stats-forge/pull/363) [`a8f07c7`](https://github.com/stats-forge/github-stats-forge/commit/a8f07c74fda605ddcd4bc6fa0abd181f93a0afbb) - docs: drop the aligning page's previews, which stack in the docs column

- [#364](https://github.com/stats-forge/github-stats-forge/pull/364) [`cf8d0fc`](https://github.com/stats-forge/github-stats-forge/commit/cf8d0fc91b38bc87e3e1d78598b7be07b119dd18) - docs: describe the forge themes and redraw every card preview

- [#370](https://github.com/stats-forge/github-stats-forge/pull/370) [`83e9051`](https://github.com/stats-forge/github-stats-forge/commit/83e9051a52b44aed5f839898d834daa6750efb4b) - docs: name each card on the landing page above its preview

- [#379](https://github.com/stats-forge/github-stats-forge/pull/379) [`50da53c`](https://github.com/stats-forge/github-stats-forge/commit/50da53c11fb4bbb9db7f357788cefe21ea124eb3) - docs: leave the library, CLI and fetcher pages out of the documentation an instance serves

- [#380](https://github.com/stats-forge/github-stats-forge/pull/380) [`0f43410`](https://github.com/stats-forge/github-stats-forge/commit/0f43410cae12c6e4f813c3a2b6664e284bcbc4f8) - docs: group the landing page's cards by what they describe: a user, a repository or gist, or an organization

- [#372](https://github.com/stats-forge/github-stats-forge/pull/372) [`4483168`](https://github.com/stats-forge/github-stats-forge/commit/4483168f9d1c4b22794e53f975ef0bbb1fbd1146) - docs: explain the organization activity card's bars

- [#370](https://github.com/stats-forge/github-stats-forge/pull/370) [`83e9051`](https://github.com/stats-forge/github-stats-forge/commit/83e9051a52b44aed5f839898d834daa6750efb4b) - docs: describe the quiet themes and the WakaTime headline

- [#361](https://github.com/stats-forge/github-stats-forge/pull/361) [`2672b52`](https://github.com/stats-forge/github-stats-forge/commit/2672b527a5e425dd1cf0effc6b2c342c593574ae) - docs: pin the stats-forge/github-stats-forge-action example to v0.11.0

- [#371](https://github.com/stats-forge/github-stats-forge/pull/371) [`8961e9b`](https://github.com/stats-forge/github-stats-forge/commit/8961e9bf3b8f2a20b8f331826de0190821a86053) - build: run the image on Node.js 26

- [#365](https://github.com/stats-forge/github-stats-forge/pull/365) [`1379914`](https://github.com/stats-forge/github-stats-forge/commit/1379914f346aa1a234cbe52a4a7c2554d90cc2f9) - docs: dress the site in the cards' ember palette
- Updated dependencies [[`cf8d0fc`](https://github.com/stats-forge/github-stats-forge/commit/cf8d0fc91b38bc87e3e1d78598b7be07b119dd18), [`6ca61f0`](https://github.com/stats-forge/github-stats-forge/commit/6ca61f02a547aa61ce0dc0b2896a5abf1ab65db7), [`4483168`](https://github.com/stats-forge/github-stats-forge/commit/4483168f9d1c4b22794e53f975ef0bbb1fbd1146), [`073f306`](https://github.com/stats-forge/github-stats-forge/commit/073f306a273a0520c0c5e7667ea083240531294e), [`83e9051`](https://github.com/stats-forge/github-stats-forge/commit/83e9051a52b44aed5f839898d834daa6750efb4b), [`bf43ee1`](https://github.com/stats-forge/github-stats-forge/commit/bf43ee145a9f49ad09f07cf60be901ac4bed4d38), [`bf43ee1`](https://github.com/stats-forge/github-stats-forge/commit/bf43ee145a9f49ad09f07cf60be901ac4bed4d38), [`8505a70`](https://github.com/stats-forge/github-stats-forge/commit/8505a7032c39c7ddc9a4c693ae077b0a80c45229), [`bf43ee1`](https://github.com/stats-forge/github-stats-forge/commit/bf43ee145a9f49ad09f07cf60be901ac4bed4d38), [`202c1c9`](https://github.com/stats-forge/github-stats-forge/commit/202c1c9f55ed0ebe1c1248fa21487212adb10b00), [`83e9051`](https://github.com/stats-forge/github-stats-forge/commit/83e9051a52b44aed5f839898d834daa6750efb4b)]:
  - @stats-forge/github-stats-forge-core@0.13.0

## 0.7.3

### Patch Changes

- [#340](https://github.com/stats-forge/github-stats-forge/pull/340) [`2b679cd`](https://github.com/stats-forge/github-stats-forge/commit/2b679cda913442276971a6d6e95171e3b6261602) - docs: list `requestTimeoutMs` among `CardConfig`'s fields
- Updated dependencies [[`5800e80`](https://github.com/stats-forge/github-stats-forge/commit/5800e800cf67c2581c0714ae78e482fe1dbf5eb3), [`15b4c78`](https://github.com/stats-forge/github-stats-forge/commit/15b4c7871a5853e8555e05104c77b56d94a9f7c5), [`2b679cd`](https://github.com/stats-forge/github-stats-forge/commit/2b679cda913442276971a6d6e95171e3b6261602), [`a9e2d2c`](https://github.com/stats-forge/github-stats-forge/commit/a9e2d2cf2e2b2c50e854c767c5d88f0f6ca8d449), [`83ad9d9`](https://github.com/stats-forge/github-stats-forge/commit/83ad9d93bdc3f9384480b48e3a437c8494af924d), [`c04009c`](https://github.com/stats-forge/github-stats-forge/commit/c04009cbc7bb3baa8ea3d20e390e42cb75e4e219), [`4fd23e9`](https://github.com/stats-forge/github-stats-forge/commit/4fd23e960a081974c268d4c558044c40a5a78bb4), [`7be6561`](https://github.com/stats-forge/github-stats-forge/commit/7be65615da0d7aecc673a0aca286663597becdbe), [`29b5df9`](https://github.com/stats-forge/github-stats-forge/commit/29b5df94e4ede7cf99748cc94df1b4515bded9d3)]:
  - @stats-forge/github-stats-forge-core@0.12.0

## 0.7.2

### Patch Changes

- [#314](https://github.com/stats-forge/github-stats-forge/pull/314) [`d057382`](https://github.com/stats-forge/github-stats-forge/commit/d0573820ab69ef4d3b240b5289e83e1b7ab01e11) - docs: drop the `disable_animations` advice for a card whose animation is stripped
- Updated dependencies [[`04216e9`](https://github.com/stats-forge/github-stats-forge/commit/04216e9f12ea5eb2f40b6970bd542f0851b58f06), [`b89961a`](https://github.com/stats-forge/github-stats-forge/commit/b89961a1e0d0f81d860106b44184790c19501f76)]:
  - @stats-forge/github-stats-forge-core@0.11.1

## 0.7.1

### Patch Changes

- [#309](https://github.com/stats-forge/github-stats-forge/pull/309) [`d138cc2`](https://github.com/stats-forge/github-stats-forge/commit/d138cc224fe97b6faaac838bf0067dc6a35d7179) - docs: add GitHub tokens and troubleshooting pages, and shorten the rest

## 0.7.0

### Minor Changes

- [#295](https://github.com/stats-forge/github-stats-forge/pull/295) [`20ec447`](https://github.com/stats-forge/github-stats-forge/commit/20ec447ab6537555b853d48cd9ddb041d45d7dbf) - feat: add `notebooks=code` to the top-languages card, counting notebooks' code cells as their kernel's language

### Patch Changes

- [#301](https://github.com/stats-forge/github-stats-forge/pull/301) [`a92307c`](https://github.com/stats-forge/github-stats-forge/commit/a92307c6aba4b56509609e67f06abff11ba79c06) - build: run the image on Node.js 24.22.1, a security release

- [#301](https://github.com/stats-forge/github-stats-forge/pull/301) [`a92307c`](https://github.com/stats-forge/github-stats-forge/commit/a92307c6aba4b56509609e67f06abff11ba79c06) - docs: pin the stats-forge/github-stats-forge-action example to v0.10.0
- Updated dependencies [[`20ec447`](https://github.com/stats-forge/github-stats-forge/commit/20ec447ab6537555b853d48cd9ddb041d45d7dbf)]:
  - @stats-forge/github-stats-forge-core@0.11.0

## 0.6.0

### Minor Changes

- [#276](https://github.com/stats-forge/github-stats-forge/pull/276) [`3238d0a`](https://github.com/stats-forge/github-stats-forge/commit/3238d0a62ce9ea9fa9c42368338c79985bbbc806) - feat: answer with the last good card while a redraw fails

  It stands in for the error card for up to a day.

- [#278](https://github.com/stats-forge/github-stats-forge/pull/278) [`b4badf3`](https://github.com/stats-forge/github-stats-forge/commit/b4badf3c0596d1d60e29db1510f40bd03eb120d5) - feat: set how long the last good card covers a failing redraw, with `STALE_SECONDS`

  It defaults to a day; `0` turns the fallback off.

### Patch Changes

- [#273](https://github.com/stats-forge/github-stats-forge/pull/273) [`1264b6a`](https://github.com/stats-forge/github-stats-forge/commit/1264b6ae96bc3b2f9ae56cbc37d70f0c141abd61) - docs: list `forbidden` among the library's error codes

- [#269](https://github.com/stats-forge/github-stats-forge/pull/269) [`8a23daf`](https://github.com/stats-forge/github-stats-forge/commit/8a23daf3e805b1ed0c456267db262aa4bd918f01) - fix: report every token GitHub rejected as `no_tokens`, not a rate limit

  An expired or revoked token now asks to be replaced instead of to be waited out.

- [#277](https://github.com/stats-forge/github-stats-forge/pull/277) [`149603e`](https://github.com/stats-forge/github-stats-forge/commit/149603e58b95d9adca601857cccf9300218329a2) - docs: cut the self-hosting page down to what it needs
- Updated dependencies [[`2e48bfd`](https://github.com/stats-forge/github-stats-forge/commit/2e48bfd7d8056c7e6f9440c8e9c3e9f87ad5676e), [`27d572d`](https://github.com/stats-forge/github-stats-forge/commit/27d572df10b7a92ddc05ebd653cf6e9ca4ca9e2f), [`6de4809`](https://github.com/stats-forge/github-stats-forge/commit/6de4809d0ff10b8db279b228327fca606abf9664), [`52a093b`](https://github.com/stats-forge/github-stats-forge/commit/52a093b7e05f926593b432d8c671f974c235f160), [`c4f3f00`](https://github.com/stats-forge/github-stats-forge/commit/c4f3f007cc1e30e770828f4af7cca462baf8d482), [`002e2bc`](https://github.com/stats-forge/github-stats-forge/commit/002e2bce4e4b8fff8a2f62a6d327e45e1de620a5), [`8a23daf`](https://github.com/stats-forge/github-stats-forge/commit/8a23daf3e805b1ed0c456267db262aa4bd918f01), [`73db019`](https://github.com/stats-forge/github-stats-forge/commit/73db01923b9ded6c13fd422d5ff13c77dede1e21), [`de87c16`](https://github.com/stats-forge/github-stats-forge/commit/de87c16f5b83d1aabd1c435392bf59481548a0df), [`941efec`](https://github.com/stats-forge/github-stats-forge/commit/941efec1e355dd95fe27fca99f8a6443cf65d736)]:
  - @stats-forge/github-stats-forge-core@0.10.0

## 0.5.0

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

### Patch Changes

- Updated dependencies [[`9510a7e`](https://github.com/stats-forge/github-stats-forge/commit/9510a7eaeb1729f854d30721134c8a3f49d4472d)]:
  - @stats-forge/github-stats-forge-core@0.9.0

## 0.4.9

### Patch Changes

- [#223](https://github.com/stats-forge/github-stats-forge/pull/223) [`7fb5232`](https://github.com/stats-forge/github-stats-forge/commit/7fb5232117e2abdda4fc1e8e68bf05c1a2c6cc74) - docs: say what the allowlists leave open on a self-hosted instance

  `ALLOWLIST` does not reach the gist card, which answers to `GIST_ALLOWLIST` alone, and the
  self-hosting page now says so, with an example of both. It also no longer lists gists under
  `/api/pin`, which draws repositories only.

- [#225](https://github.com/stats-forge/github-stats-forge/pull/225) [`6bb56ad`](https://github.com/stats-forge/github-stats-forge/commit/6bb56ada50574d9483b8e14c0a395a0b7017fd29) - docs: draw the site's cards from a made-up account

  The anvil's mock data and the previews on every card page no longer come from real accounts.
  Both are drawn from one fictional user, organization, gist and WakaTime profile,
  with figures chosen to show off each option.

- Updated dependencies [[`734c926`](https://github.com/stats-forge/github-stats-forge/commit/734c926ae292b285e62bf5f372e2243c82957428)]:
  - @stats-forge/github-stats-forge-core@0.8.5

## 0.4.8

### Patch Changes

- [#220](https://github.com/stats-forge/github-stats-forge/pull/220) [`eaf187d`](https://github.com/stats-forge/github-stats-forge/commit/eaf187d21fd47b90a750d39eb23565cfb211b154) - docs: redesign the landing page

  The hero is centred, the cards section shows a gallery linking to each card's page, and the four
  ways to draw a card are panels, with the GitHub Action first.

- [#217](https://github.com/stats-forge/github-stats-forge/pull/217) [`514822f`](https://github.com/stats-forge/github-stats-forge/commit/514822f2c4b6280db41d887fe74d3ffb062666c9) - docs: pin the actions/setup-node example to v7.1.0

- [#209](https://github.com/stats-forge/github-stats-forge/pull/209) [`e8616fc`](https://github.com/stats-forge/github-stats-forge/commit/e8616fc0c35131a2086f1f645b2f9dd21136af48) - docs: pin the stats-forge/github-stats-forge-action example to v0.8.3
- Updated dependencies [[`e6c0c83`](https://github.com/stats-forge/github-stats-forge/commit/e6c0c831827453db3dac57e7d3008edb772eb203), [`9700951`](https://github.com/stats-forge/github-stats-forge/commit/97009515dbb147ad55c435b2525b599162815717)]:
  - @stats-forge/github-stats-forge-core@0.8.4

## 0.4.7

### Patch Changes

- [#191](https://github.com/stats-forge/github-stats-forge/pull/191) [`c6b11a7`](https://github.com/stats-forge/github-stats-forge/commit/c6b11a7c72768fef8131852bcc2e585dc536b26a) - feat: let the gist card's animation be turned off

  `disable_animations=true` stops the fade-in, as it already does on the other cards.
  The card animates by default, which is what it did before.

- [#192](https://github.com/stats-forge/github-stats-forge/pull/192) [`bd1aa86`](https://github.com/stats-forge/github-stats-forge/commit/bd1aa866027e81c6dfe7d35b64fcbd9cff501c61) - docs: stop counting the cards that take `locale`

  The page said seven and there are eight. Naming no number cannot go stale again.

- [#205](https://github.com/stats-forge/github-stats-forge/pull/205) [`5bcdc80`](https://github.com/stats-forge/github-stats-forge/commit/5bcdc801e7a6dcd2dfb6c3835bf687e4e400feba) - build: update the node:24-alpine base image digest

- [#183](https://github.com/stats-forge/github-stats-forge/pull/183) [`079b725`](https://github.com/stats-forge/github-stats-forge/commit/079b72517d3c867b53832b3627b39c71045564f0) - docs: pin the stats-forge/github-stats-forge-action example to v0.8.2

- [#189](https://github.com/stats-forge/github-stats-forge/pull/189) [`d88e40e`](https://github.com/stats-forge/github-stats-forge/commit/d88e40ee2c2fe5de24e5aa8b4df69d2769882e33) - feat: animate the repository pin card, and let disable_animations stop it

  The card was drawn without animation and nothing could change that. It now behaves like
  every other card: the fade-in plays by default, and `disable_animations=true` turns it off.

- Updated dependencies [[`c6b11a7`](https://github.com/stats-forge/github-stats-forge/commit/c6b11a7c72768fef8131852bcc2e585dc536b26a), [`3221247`](https://github.com/stats-forge/github-stats-forge/commit/322124755f4950ef0e9517f907e8f6bc89d3a7e8), [`d88e40e`](https://github.com/stats-forge/github-stats-forge/commit/d88e40ee2c2fe5de24e5aa8b4df69d2769882e33)]:
  - @stats-forge/github-stats-forge-core@0.8.3

## 0.4.6

### Patch Changes

- [#155](https://github.com/stats-forge/github-stats-forge/pull/155) [`dbc8c1e`](https://github.com/stats-forge/github-stats-forge/commit/dbc8c1e786032bdfd89d1e3d809a8d4c1ff6fae5) - docs: pin the stats-forge/github-stats-forge-action example to v0.8.1
- Updated dependencies [[`c056ec3`](https://github.com/stats-forge/github-stats-forge/commit/c056ec32b2bbc6983f07eb0111fbe52e98f5a61f), [`33daaa2`](https://github.com/stats-forge/github-stats-forge/commit/33daaa2482b8e7069c09d1f6e121797b8afd37fd)]:
  - @stats-forge/github-stats-forge-core@0.8.2

## 0.4.5

### Patch Changes

- [#150](https://github.com/stats-forge/github-stats-forge/pull/150) [`eb463cd`](https://github.com/stats-forge/github-stats-forge/commit/eb463cdbc0b72cd79404561342dea40b8a606ce5) - docs: list every card id the CLI's `--card` accepts

- [#149](https://github.com/stats-forge/github-stats-forge/pull/149) [`9eefeaa`](https://github.com/stats-forge/github-stats-forge/commit/9eefeaaec3e9c6e68c94ccac117e13331c97a75d) - docs: say what a request that never reaches GitHub costs
- Updated dependencies [[`eb463cd`](https://github.com/stats-forge/github-stats-forge/commit/eb463cdbc0b72cd79404561342dea40b8a606ce5), [`9eefeaa`](https://github.com/stats-forge/github-stats-forge/commit/9eefeaaec3e9c6e68c94ccac117e13331c97a75d), [`a6cca30`](https://github.com/stats-forge/github-stats-forge/commit/a6cca30771fdcd57e701a3ea79981f8c5944120d), [`c16f58e`](https://github.com/stats-forge/github-stats-forge/commit/c16f58ef75b929ab9a190a38a05ef815bfe6e423)]:
  - @stats-forge/github-stats-forge-core@0.8.1

## 0.4.4

### Patch Changes

- [#135](https://github.com/stats-forge/github-stats-forge/pull/135) [`e6cec1a`](https://github.com/stats-forge/github-stats-forge/commit/e6cec1afec914cc1109b2fce4d2740bc852389bd) - ci: name the image on the server's release

  A release now ends with the image reference that version publishes as, rather than leaving it to
  be inferred from the tag.

## 0.4.3

### Patch Changes

- [#133](https://github.com/stats-forge/github-stats-forge/pull/133) [`299b2ea`](https://github.com/stats-forge/github-stats-forge/commit/299b2ea058c6f2da7b60db8e6ea4f2320a8a2608) - ci: tag and release the server like any other package

  Each version now gets a git tag and a GitHub release carrying its changelog entry, and the image
  publishes off that release rather than off any push to `main` with no changesets left.
  The self-hosting page says which image tags that leaves you to pin to.

## 0.4.2

### Patch Changes

- [#117](https://github.com/stats-forge/github-stats-forge/pull/117) [`c2164b0`](https://github.com/stats-forge/github-stats-forge/commit/c2164b0571503c3bff2645faf2670ce3587d8857) - docs: pin the actions/setup-node example to v7.0.0

- [#120](https://github.com/stats-forge/github-stats-forge/pull/120) [`ccc3e35`](https://github.com/stats-forge/github-stats-forge/commit/ccc3e35b41660abcd015ca15688a784f61abce1d) - docs: say what `role` actually scopes on the stats card

  It filters the repository list behind the stars total alone, not every stat, and the
  stars it widens still count towards the rank even under `hide=stars`.

- [#114](https://github.com/stats-forge/github-stats-forge/pull/114) [`51cafd6`](https://github.com/stats-forge/github-stats-forge/commit/51cafd6f2d311ccc12327c5acff186a494f607ec) - docs: pin every workflow example by SHA

  The `uses:` lines on the CLI and README pages name the commit each release was cut
  from, the way the action's own README does, and Renovate now moves them.

- Updated dependencies [[`30d12da`](https://github.com/stats-forge/github-stats-forge/commit/30d12da3d4c0de6b7e02d246a335ae81036e1839), [`1cfce65`](https://github.com/stats-forge/github-stats-forge/commit/1cfce655777e387bbbff8751f25cc23e1c26a5e5)]:
  - @stats-forge/github-stats-forge-core@0.8.0

## 0.4.1

### Patch Changes

- [#113](https://github.com/stats-forge/github-stats-forge/pull/113) [`218932a`](https://github.com/stats-forge/github-stats-forge/commit/218932ab922c6f41a337ca2ede926530ebbc968a) - docs: say what token the two organization cards need

  Organization data is granted separately from personal data, so the token that draws a stats
  card is not automatically one that draws an organization card. Both pages now carry the
  grant each kind of token needs, rather than leaving it to be discovered from an error.

- Updated dependencies [[`218932a`](https://github.com/stats-forge/github-stats-forge/commit/218932ab922c6f41a337ca2ede926530ebbc968a)]:
  - @stats-forge/github-stats-forge-core@0.7.1

## 0.4.0

### Minor Changes

- [#106](https://github.com/stats-forge/github-stats-forge/pull/106) [`10ac5b6`](https://github.com/stats-forge/github-stats-forge/commit/10ac5b6a2b08e20446f2dd08f73325bd4a14f12a) - feat: add the organization activity card

  What an organization did over a window:
  pull requests opened and merged, issues opened and closed,
  and — behind `show` — discussions opened and commits authored.
  `days` sets the window, which ends today and defaults to 30.

- [#107](https://github.com/stats-forge/github-stats-forge/pull/107) [`68574ab`](https://github.com/stats-forge/github-stats-forge/commit/68574abf7f89d4f848b0fe648bf66d44aebcf35f) - docs: keep the GitHub token off the command line

  Every `docker run` example uses `--env-file` instead of `-e PAT_1=github_pat_...`,
  and self-hosting gained a "Where the token lives" section: env files, Compose,
  a secret manager and a KMS-backed Kubernetes Secret.

### Patch Changes

- [#105](https://github.com/stats-forge/github-stats-forge/pull/105) [`d2edb5c`](https://github.com/stats-forge/github-stats-forge/commit/d2edb5ce317ebb9bd38d369b8b2e31a4d2a186f0) - docs: group the cards by subject, and say where a page sits

  The sidebar and the overview page divide them the way the anvil's picker does:
  a user's, a repository's or gist's, then an organization's.
  A card page is titled with the card's own name,
  above a `Cards / User` trail taken from the sidebar.

- [#103](https://github.com/stats-forge/github-stats-forge/pull/103) [`329af1d`](https://github.com/stats-forge/github-stats-forge/commit/329af1d8ae6a435de4c70aa82183154f5d02df65) - docs(anvil): plainer wording in the backdrop and source tooltips

- [#105](https://github.com/stats-forge/github-stats-forge/pull/105) [`d2edb5c`](https://github.com/stats-forge/github-stats-forge/commit/d2edb5ce317ebb9bd38d369b8b2e31a4d2a186f0) - fix: reach the docs and the anvil from a phone

  The header's two links were hidden under 50rem,
  where a splash page has no sidebar and so no menu button —
  which left the anvil reachable from nowhere.
  They take a row of their own there now.

- Updated dependencies [[`c2bf350`](https://github.com/stats-forge/github-stats-forge/commit/c2bf350a566d83def0a9d1c25c79aeda7c9f6ea8), [`10ac5b6`](https://github.com/stats-forge/github-stats-forge/commit/10ac5b6a2b08e20446f2dd08f73325bd4a14f12a)]:
  - @stats-forge/github-stats-forge-core@0.7.0

## 0.3.0

### Minor Changes

- [#98](https://github.com/stats-forge/github-stats-forge/pull/98) [`9cba9c8`](https://github.com/stats-forge/github-stats-forge/commit/9cba9c88fe66ad079c296fe70a57eb83d98ccc96) - feat: show a recorded CLI session on the CLI page

  The page now opens with a screen capture of the card being built:
  the stats card open above the terminal,
  the menu picking a theme,
  and the card redrawn when it is generated.

  `.mp4` joins the static handler's content types,
  which answered an unknown extension `application/octet-stream` —
  and under `nosniff` the browser refuses that rather than mislabelling it.

## 0.2.1

### Patch Changes

- [#89](https://github.com/stats-forge/github-stats-forge/pull/89) [`8157af8`](https://github.com/stats-forge/github-stats-forge/commit/8157af896ad1f19f0f5a6df7e780cef3a63bab64) - fix: let the anvil's fractional options take a fraction

  Every numeric field carried an implicit step of `1`,
  so `border_radius`, `size_weight` and `count_weight` refused a typed `4.5`.

## 0.2.0

### Minor Changes

- [#86](https://github.com/stats-forge/github-stats-forge/pull/86) [`8d25c2c`](https://github.com/stats-forge/github-stats-forge/commit/8d25c2c8f686e13185998c522e9a2f3b327fbe18) - feat: report a late draw in the anvil, and stand the card on its own ground

  The image carries the documentation site, so the anvil it serves gains both of these.
  A draw that is taking a while now says so — which on an instance is every redraw
  that misses the cache and reaches GitHub.
  The preview's ground follows the background the card itself asks for,
  so a dark theme is judged against a dark page rather than against the site's own panel;
  a control says so and moves with it, holding still where the background names neither.

## 0.1.1

### Patch Changes

- [#83](https://github.com/stats-forge/github-stats-forge/pull/83) [`313047e`](https://github.com/stats-forge/github-stats-forge/commit/313047ebb9e0d5d475925bec46af67eee983f117) - ci: publish the image, which the release gate had been skipping

  `release.yml` read the changesets action's output as `hasChangesets`,
  where v2 names it `has-changesets`.

## 0.1.0

### Minor Changes

- [#79](https://github.com/stats-forge/github-stats-forge/pull/79) [`0ca9fe1`](https://github.com/stats-forge/github-stats-forge/commit/0ca9fe1b723313d233b2556c8c699b810e08c21d) - feat(server): serve the documentation, and an anvil that draws from the instance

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

- [#79](https://github.com/stats-forge/github-stats-forge/pull/79) [`0ca9fe1`](https://github.com/stats-forge/github-stats-forge/commit/0ca9fe1b723313d233b2556c8c699b810e08c21d) - feat(server): answer 403 for an account a pinned instance does not serve

  `ALLOWLIST` and `GIST_ALLOWLIST` now do what the README said they did,
  core having started enforcing them.
  `STRICT_HTTP_STATUS` maps the new `not_allowed` code to `403`,
  and the README says plainly that the list does not cover the wakatime card
  and is not authentication.

- [#79](https://github.com/stats-forge/github-stats-forge/pull/79) [`0ca9fe1`](https://github.com/stats-forge/github-stats-forge/commit/0ca9fe1b723313d233b2556c8c699b810e08c21d) - feat(server): serve the cards over HTTP, in a container image

  An HTTP server over core's api handlers, and the image it ships in.
  One path per card, `200` with the drawn error card by default so a README shows the reason
  rather than a broken image, and the truth in `Card-Status` / `Card-Error-Code` headers —
  `STRICT_HTTP_STATUS=true` answers with real status codes instead.
  Caching is a three-row TTL table plus a copy the process holds,
  so a hot README costs one GitHub request per TTL rather than one per view.

  The image runs the TypeScript sources: no build step, nothing bundled,
  and what runs in the container is what is in the repository.
  It is published to GHCR by the same release that publishes to npm.

### Patch Changes

- Updated dependencies [[`0ca9fe1`](https://github.com/stats-forge/github-stats-forge/commit/0ca9fe1b723313d233b2556c8c699b810e08c21d)]:
  - @stats-forge/github-stats-forge-core@0.6.0
