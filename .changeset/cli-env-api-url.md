---
'@stats-forge/github-stats-forge-cli': minor
---

fix!: refuse a `GITHUB_API_URL` set by the `.env` in the current folder

Pass `--env-file .env` to keep using one you trust. Without it, only tokens and `WAKATIME_HOSTS` are read from that file.
