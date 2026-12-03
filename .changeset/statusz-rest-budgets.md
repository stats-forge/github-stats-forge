---
'@stats-forge/github-stats-server': minor
---

fix!: report each token's REST and search budgets on `/statusz`, beside GraphQL's

A token's entry is now `{ name, budgets }`, keyed by GitHub's resource name, each with `remaining`, `limit` and `resetsAt`.
