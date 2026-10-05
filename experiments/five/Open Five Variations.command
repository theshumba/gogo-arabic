#!/bin/zsh
# Opens the five playable Go-Go Arabic openings in Firefox.
cd "$(dirname "$0")"
if ! curl -s -o /dev/null http://127.0.0.1:3190/; then
  nohup node serve.mjs 3190 > /tmp/gogo-five-server.log 2>&1 &
  for i in {1..30}; do curl -s -o /dev/null http://127.0.0.1:3190/ && break; sleep 0.2; done
fi
open -a Firefox "http://127.0.0.1:3190/"
