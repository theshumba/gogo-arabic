#!/bin/zsh
# Build the revamp's sound effects from CC0 sources in asset-library/ (gitignored) into
# public/revamp/sfx/ as small mono AAC files. No music, ever: only effects and ambience.
# Sources and licences: scripts/asset-library/licences.json (Kenney RPG Audio CC0,
# OpenGameArt CC0, BigSoundBank CC0). Run from the repo root: zsh scripts/revamp/build-sfx.sh
set -eu
A=asset-library/audio
OUT=public/revamp/sfx
mkdir -p $OUT

shot() { # name source loudness
  ffmpeg -v error -y -i "$2" -t 2.5 -ac 1 -ar 44100 -af "silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=$3:TP=-2" -c:a aac -b:a 64k "$OUT/$1.m4a"
}
loop() { # name source seconds loudness
  ffmpeg -v error -y -i "$2" -t "$3" -ac 1 -ar 44100 -af "loudnorm=I=$4:TP=-2,afade=t=in:d=0.4,afade=t=out:st=$(( $3 - 0.4 )):d=0.4" -c:a aac -b:a 64k "$OUT/$1.m4a"
}

for i in 0 1 2 3 4; do shot step-$i $A/sfx/kenney/rpg-audio/Audio/footstep0$i.ogg -30; done
shot bump        $A/sfx/kenney/rpg-audio/Audio/dropLeather.ogg -22
shot door-open   $A/sfx/kenney/rpg-audio/Audio/doorOpen_1.ogg -22
shot door-close  $A/sfx/kenney/rpg-audio/Audio/doorClose_2.ogg -24
shot stairs      $A/bigsoundbank/footsteps-wood/step-wooden-staircase-1-3212.mp3 -24
shot book-open   $A/sfx/kenney/rpg-audio/Audio/bookOpen.ogg -22
shot page        $A/sfx/kenney/rpg-audio/Audio/bookFlip1.ogg -24
shot word-added  $A/sfx/kenney/rpg-audio/Audio/bookPlace1.ogg -24
shot goat        $A/bigsoundbank/goat/bleating-goat-1-0279.mp3 -28

loop fire        $A/bigsoundbank/fire/fireplace-2-0031.mp3 24 -26
loop birds-day   $A/bigsoundbank/bird/awakening-birds-0222.mp3 24 -30
loop birds-dusk  $A/bigsoundbank/bird/evening-birds-1859.mp3 24 -30
loop night       $A/bigsoundbank/night/nocturnal-insect-3-0426.mp3 24 -32
loop water       $A/ambient/oga-free-general-ambience-sounds/water_stream_-_i.mp3 24 -30
loop hens        $A/bigsoundbank/chicken/henhouse-0282.mp3 17 -32
ls $OUT
