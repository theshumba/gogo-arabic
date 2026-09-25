#!/usr/bin/env bash
# BigSoundBank (CC0): searches each topic and downloads up to N mp3s per topic.
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)/asset-library/audio/bigsoundbank"
N=${N:-6}
TOPICS=${TOPICS:-"market crowd camel horse donkey goat sheep rooster chicken cat dog dove pigeon seagull hawk cricket frog cicada well fountain stream river harbour boat rope sea waves wind sandstorm rain thunder tent campfire fire door footsteps-sand footsteps-stone footsteps-wood chest coins fabric pottery water-pour sizzle hammer anvil saw digging fishing splash paper pages quill scroll library bird"}
mkdir -p "$ROOT"
for t in $TOPICS; do
  q=${t//-/+}
  mkdir -p "$ROOT/$t"
  for p in $(curl -sL "https://bigsoundbank.com/search?q=$q" | grep -o '[a-z0-9-]*-s[0-9]\+\.html' | sort -u | head -n "$N"); do
    id=$(echo "$p" | grep -o 's[0-9]\+\.html' | tr -dc 0-9)
    name=${p%-s*}
    [ -f "$ROOT/$t/$name-$id.mp3" ] || curl -sfL -o "$ROOT/$t/$name-$id.mp3" "https://bigsoundbank.com/UPLOAD/mp3/$id.mp3"
  done
  echo "$t: $(ls "$ROOT/$t" | wc -l)"
done
echo "Source: https://bigsoundbank.com (CC0)" > "$ROOT/SOURCE.txt"
