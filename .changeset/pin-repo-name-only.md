---
'@stats-forge/github-stats-forge-core': minor
'@stats-forge/github-stats-server': minor
---

fix!: refuse an owner in the pin card's `repo`, which drew repositories an `ALLOWLIST` never named

`repo` is the repository's name alone; the owner is `username`.
