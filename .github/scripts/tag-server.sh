#!/usr/bin/env bash
# Tags and releases the server, which `changeset-tag-approved-releases` skips as a private package.
# Run it after that action, which fails while a version still waits for approval on npm.
set -euo pipefail

dir=apps/server
name=$(jq -r .name "$dir/package.json")
version=$(jq -r .version "$dir/package.json")
tag="$name@$version"

if git rev-parse --quiet --verify "refs/tags/$tag" > /dev/null; then
  echo "$tag is already tagged."
  exit 0
fi

# The commit that set the version, not HEAD: more may have merged while npm waited for approval.
commit=$(git log -1 --format=%H -S"\"version\": \"$version\"" -- "$dir/package.json")
if [ "$(git show "$commit:$dir/package.json" | jq -r .version)" != "$version" ]; then
  echo "::error::No commit sets $tag."
  exit 1
fi

notes=$(git show "$commit:$dir/CHANGELOG.md" | awk -v heading="## $version" '
  /^## / { found = ($0 == heading); next }
  found')
if [ -z "$notes" ]; then
  echo "::error::$dir/CHANGELOG.md has no $version entry at $commit."
  exit 1
fi

if [ "${DRY_RUN:-false}" = true ]; then
  echo "Would tag $tag at $commit"
  exit 0
fi

echo "Tagging $tag at $commit"
gh release create "$tag" --target "$commit" --title "$tag" --notes "$notes"

{
  echo "version=$version"
  echo "ref=$commit"
  echo "packages=$(jq -cn --arg name "$name" --arg version "$version" '[{ $name, $version }]')"
} >> "$GITHUB_OUTPUT"
