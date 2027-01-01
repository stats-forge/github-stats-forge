---
'@stats-forge/github-stats-forge-core': minor
---

fix!: count only public members on the organization card, whatever the token can see

`fetchOrganization` takes `include_members` in place of `require_members`, and no token needs the organization's Members permission.
