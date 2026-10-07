#!/bin/zsh
set -e
cd -- "${0:A:h}"
if [[ ! -d /Applications/Firefox.app ]]; then
  print 'Firefox is needed to open Gogo Arabic.'
  exit 1
fi
print 'Opening Gogo Arabic. Keep this window open while you explore.'
if ! GH_PAGES=1 npm run build > /private/tmp/gogo-owner-demo-build.log 2>&1; then
  tail -25 /private/tmp/gogo-owner-demo-build.log
  exit 1
fi
GH_PAGES=1 node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 3166 --strictPort &
preview_pid=$!
trap 'kill "$preview_pid" 2>/dev/null || true' EXIT INT TERM HUP
for attempt in {1..60}; do
  kill -0 "$preview_pid" 2>/dev/null || exit 1
  if curl --silent --fail http://127.0.0.1:3166/gogo-arabic/assets/opening/placements.json > /dev/null; then
    open -a Firefox 'http://127.0.0.1:3166/gogo-arabic/?mode=demo'
    wait "$preview_pid"
    exit
  fi
  sleep 0.5
done
print 'The local game did not open. Close this window and try the launcher again.'
exit 1
