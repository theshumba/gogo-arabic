#!/usr/bin/env bash
# Word-level Quran data (Arabic, English meaning, transliteration, audio path) for all 114 surahs from the
# Quran.com public API, plus the Tanzil Uthmani text (CC BY 3.0, verbatim only, credit tanzil.net).
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)/asset-library/data/quran"
mkdir -p "$ROOT/words"
for s in $(seq 1 114); do
  f=$(printf '%03d' "$s"); out="$ROOT/words/chapter-$f.json"
  [ -s "$out" ] && continue
  page=1; echo '[' > "$out.tmp"
  while :; do
    j=$(curl -sfL "https://api.quran.com/api/v4/verses/by_chapter/$s?words=true&per_page=50&page=$page&word_fields=audio_url,text_uthmani&fields=text_uthmani")
    [ $page -gt 1 ] && echo ',' >> "$out.tmp"
    echo "$j" >> "$out.tmp"
    next=$(echo "$j" | node -pe 'JSON.parse(require("fs").readFileSync(0)).pagination.next_page || ""')
    [ -z "$next" ] && break; page=$next
  done
  echo ']' >> "$out.tmp" && mv "$out.tmp" "$out"
done
curl -sfL -o "$ROOT/quran-uthmani.txt" "https://tanzil.net/pub/download/index.php?quranType=uthmani&outType=txt-2&agree=true" || true
echo "Quran.com API v4 (display inside the app only, no redistribution) and tanzil.net (CC BY 3.0, verbatim)" > "$ROOT/SOURCE.txt"
echo done
