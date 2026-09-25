#!/usr/bin/env bash
# Downloads Quran recitation (per ayah, EveryAyah) and word-by-word audio (QuranCDN)
# into asset-library/audio/quran. Default scope is Al-Fatiha plus Juz Amma (surahs 78 to 114),
# because the disk is nearly full. Pass FULL=1 for all 114 surahs once space is freed.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)/asset-library/audio/quran"
RECITERS=${RECITERS:-"Husary_Muallim_128kbps Alafasy_128kbps"}
if [ "${FULL:-0}" = 1 ]; then SURAHS=$(seq 1 114); else SURAHS="1 $(seq 78 114)"; fi

for r in $RECITERS; do
  mkdir -p "$ROOT/ayah/$r"
  for s in $SURAHS; do
    f=$(printf '%03d' "$s")
    [ -f "$ROOT/ayah/$r/.done-$f" ] && continue
    curl -sfL --retry 3 -o "/tmp/gogo-$r-$f.zip" "https://everyayah.com/data/$r/zips/$f.zip"
    unzip -qo "/tmp/gogo-$r-$f.zip" -d "$ROOT/ayah/$r" && rm "/tmp/gogo-$r-$f.zip" && touch "$ROOT/ayah/$r/.done-$f"
  done
  echo "ayah $r done"
done

# Word by word: word counts per ayah come from the Quran.com public API.
mkdir -p "$ROOT/wbw"
for s in $SURAHS; do
  f=$(printf '%03d' "$s")
  [ -f "$ROOT/wbw/.done-$f" ] && continue
  curl -sfL "https://api.quran.com/api/v4/verses/by_chapter/$s?words=true&per_page=300&word_fields=audio_url,text_uthmani&fields=text_uthmani" -o "$ROOT/wbw/chapter-$f.json"
  node -e '
    const d=require(process.argv[1]);
    for (const v of d.verses) for (const w of v.words) if (w.audio_url) console.log(w.audio_url);
  ' "$ROOT/wbw/chapter-$f.json" | while read -r u; do
    out="$ROOT/wbw/$(basename "$u")"
    [ -f "$out" ] || curl -sfL --retry 3 -o "$out" "https://audio.qurancdn.com/$u" || true
  done
  touch "$ROOT/wbw/.done-$f"
done
echo "wbw done"
