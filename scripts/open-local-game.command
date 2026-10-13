#!/bin/sh
cd "/Users/theshumba/Documents/GitHub/gogo-arabic" || exit 1
if ! /usr/bin/curl -fsSI http://127.0.0.1:3250/ | /usr/bin/grep -qi 'X-GoGo-Local-Game: 3250'; then
  if /usr/bin/curl -fsSI http://127.0.0.1:3250/ >/dev/null 2>&1; then
    echo "Another app is using the game address. Leave it open and ask for help."
    exit 1
  fi
  /usr/local/bin/node scripts/serve-local-game.mjs >.local/local-game.log 2>&1 &
  count=0
  until /usr/bin/curl -fsSI http://127.0.0.1:3250/ >/dev/null 2>&1; do
    count=$((count + 1))
    [ "$count" -lt 40 ] || exit 1
    sleep 0.25
  done
fi
/usr/bin/open -a Firefox http://127.0.0.1:3250/
