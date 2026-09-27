#!/usr/bin/env bash
# Downloads Quran recitation (per ayah, EveryAyah) and word-by-word audio (QuranCDN)
# into asset-library/audio/quran. Default scope is Al-Fatiha plus Juz Amma (surahs 78 to 114),
# because the disk is nearly full. Pass FULL=1 for all 114 surahs once space is freed.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)/asset-library/audio/quran"
RECITERS=${RECITERS:-"Husary_Muallim_128kbps Alafasy_128kbps"}
if [ "${FULL:-0}" = 1 ]; then SURAHS=$(seq 1 114); else SURAHS="1 $(seq 78 114)"; fi

# everyayah.com refuses connections since 2026-09-27, so verses come one by one from the
# quranicaudio mirror of the same files (same names, e.g. 002001.mp3).
COUNTS=$(curl -sfL https://api.quran.com/api/v4/chapters | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).chapters.map(c=>c.verses_count).join(" ")))')
for r in $RECITERS; do
  mkdir -p "$ROOT/ayah/$r"
  for s in $SURAHS; do
    f=$(printf '%03d' "$s")
    [ -f "$ROOT/ayah/$r/.done-$f" ] && continue
    n=$(echo $COUNTS | cut -d' ' -f"$s")
    seq 1 "$n" | while read -r a; do printf '%s%03d.mp3\n' "$f" "$a"; done |
      D="$ROOT/ayah/$r" R="$r" xargs -P 8 -I{} sh -c '[ -s "$D/{}" ] || curl -sfL --retry 3 -o "$D/{}" "https://mirrors.quranicaudio.com/everyayah/$R/{}"' || true
    [ "$(ls "$ROOT/ayah/$r" | grep -c "^$f")" -ge "$n" ] && touch "$ROOT/ayah/$r/.done-$f"
  done
  echo "ayah $r done"
done

# The full Alafasy word audio is in wbw-alafasy-hf (CC0), so SKIP_WBW=1 saves the disk.
[ "${SKIP_WBW:-0}" = 1 ] && exit 0
# Word by word: word counts per ayah come from the Quran.com public API.
mkdir -p "$ROOT/wbw"
for s in $SURAHS; do
  f=$(printf '%03d' "$s")
  [ -f "$ROOT/wbw/.done-$f" ] && continue
  curl -sfL "https://api.quran.com/api/v4/verses/by_chapter/$s?words=true&per_page=300&word_fields=audio_url,text_uthmani&fields=text_uthmani" -o "$ROOT/wbw/chapter-$f.json"
  node -e '
    const d=require(process.argv[1]);
    for (const v of d.verses) for (const w of v.words) if (w.audio_url) console.log(w.audio_url);
  ' "$ROOT/wbw/chapter-$f.json" | ROOT="$ROOT" xargs -P 8 -I{} sh -c 'out="$ROOT/wbw/$(basename "{}")"; [ -f "$out" ] || curl -sfL --retry 3 -o "$out" "https://audio.qurancdn.com/{}" || true'
  touch "$ROOT/wbw/.done-$f"
done
echo "wbw done"
