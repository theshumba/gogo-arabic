#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! curl --silent --fail 'http://127.0.0.1:3166/index.html' | grep -q 'Lantern Lane'; then
  nohup node serve.mjs > /private/tmp/gogo-lantern-lane-server.log 2>&1 < /dev/null &!
  for i in {1..40}; do
    if curl --silent --fail 'http://127.0.0.1:3166/index.html' | grep -q 'Lantern Lane'; then break; fi
    sleep 0.2
  done
fi
open -a Firefox 'http://127.0.0.1:3166/'
