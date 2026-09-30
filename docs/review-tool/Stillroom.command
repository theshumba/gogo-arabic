#!/bin/bash
cd "$(dirname "$0")" || exit 1
command -v node >/dev/null 2>&1 || { [ -s "$HOME/.nvm/nvm.sh" ] && source "$HOME/.nvm/nvm.sh"; }
echo "Starting Stillroom, the Gogo Arabic review tool..."
exec node server.mjs
