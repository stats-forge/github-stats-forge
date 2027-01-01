---
'@stats-forge/github-stats-forge-core': minor
---

fix!: never list a private repository on the contributed-to card, nor count one in a stats `scope`

Set `includePrivateRepositories` on `CardConfig` to draw them, `pin` included, where you choose who sees the card.
