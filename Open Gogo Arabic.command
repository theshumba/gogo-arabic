#!/bin/zsh
set -eu
launcher_root="${0:A:h}"
launcher_node="$(command -v node 2>/dev/null || true)"
if [[ ! -x "$launcher_node" ]]; then
  launcher_node=''
  for node_candidate in /usr/local/bin/node /opt/homebrew/bin/node; do
    if [[ -x "$node_candidate" ]]; then
      launcher_node="$node_candidate"
      break
    fi
  done
fi
if [[ -z "$launcher_node" ]]; then
  print 'Node.js is needed to open the saved local game.'
  exit 1
fi
exec "$launcher_node" "$launcher_root/scripts/ownerFirefoxLocalLauncher.mjs" "$@"
