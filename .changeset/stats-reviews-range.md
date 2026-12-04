---
'@stats-forge/github-stats-forge-core': patch
---

fix: count the stats card's `reviews` within `from` and `to`, as its commits are, and name the range on the row

A card with `from` or `to` ranks on the reviews of that range rather than of the last year, so its rank may move.
