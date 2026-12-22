#!/bin/bash
# Publish one static game directory, leaving the source branch, index and saves alone.
# Run from the repository root after testing the isolated build.
set -eu -o pipefail
mode="${1:?Use check, publish or live}"
out="${2:?Pass the directory from publish/build.mjs}"
expected="${3:?Pass the full expected Pages revision}"
[[ "$expected" =~ ^[0-9a-f]{40}$ ]] || exit 2
[[ "$out" = /*/gogo-pages-* && -d "$out" && ! -L "$out" ]] || exit 2
test -f "$out/.nojekyll"
test -f "$out/revamp/places/bedroom/place.json"
test -f "$out/journey-worker.js"
cmp "$out/index.html" "$out/play/index.html"
test -z "$(find "$out" -type l -print -quit)"
if [ "$mode" = live ]; then
  for try in {1..48}; do
    ready="$(gh api repos/theshumba/gogo-arabic/pages/builds/latest --jq '[.commit,.status]|join(" ")' || true)"
    if [ "$ready" = "$expected built" ] &&
       curl -fsSL --max-time 20 "https://theshumba.github.io/gogo-arabic/play/?v=$expected" | cmp -s - "$out/play/index.html"; then
      echo "$ready"
      exec node scripts/revamp/publish/smoke.mjs --live
    fi
    echo "$ready" >&2
    sleep 5
  done
  exit 1
fi
[[ "$mode" = publish || "$mode" = check ]] || exit 2
# The project has a separate public history. Only the existing Pages ref can advance.
rules="$HOME/.agents/skills/do-not-cross/SKILL.md"
project_rules(){
  if [ -f "$rules" ]; then grep -iE 'gogo|^## Global|sudo' "$rules" >&2; fi
}
project_rules
test "$(git remote get-url origin)" = https://github.com/theshumba/gogo-arabic.git
test "$(git ls-remote --heads origin gh-pages |cut -f1)" = "$expected"
git fetch --quiet origin gh-pages
test "$(git rev-parse FETCH_HEAD)" = "$expected"
# Keep the source index unchanged. A named allowlist also excludes local notes.
export GIT_DIR="$(git rev-parse --absolute-git-dir)"
export GIT_WORK_TREE="$out"
export GIT_INDEX_FILE="$(mktemp -d "${TMPDIR:-/tmp}/gogo-index.XXXXXX")/index"
cd "$out"
git read-tree --empty
git add -f -- .nojekyll assets basket.svg index.html journey-worker.js journey.webmanifest packs play revamp
tree="$(git write-tree)"
if [ "$mode" = check ]; then
  git diff --stat --shortstat "$expected" "$tree" | tail -1
  exit 0
fi
test -n "${4:?Pass a description of the update}"
project_rules
release="$(git commit-tree "$tree" -p "$expected" -m "$4")"
project_rules
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push origin "$release:refs/heads/gh-pages" >&2
printf '%s\n' "$release"
