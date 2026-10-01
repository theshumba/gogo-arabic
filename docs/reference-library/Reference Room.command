#!/bin/bash
cd "$(dirname "$0")/../review-tool" || exit 1
command -v node >/dev/null 2>&1 || { [ -s "$HOME/.nvm/nvm.sh" ] && source "$HOME/.nvm/nvm.sh"; }
export OPEN_REFERENCES=1
exec node server.mjs
