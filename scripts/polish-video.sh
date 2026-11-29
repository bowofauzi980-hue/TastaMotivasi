#!/usr/bin/env bash
set -euo pipefail
INPUT="${1:?input mp4 required}"
OUTPUT="${2:-out/rasta-video-polished.mp4}"
mkdir -p "$(dirname "$OUTPUT")"
DURATION="$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$INPUT")"
FADE_OUT="$(awk -v d="$DURATION" 'BEGIN { x=d-1.2; if (x<0) x=0; printf "%.3f", x }')"
echo "Durasi sumber: ${DURATION}s"
# Poles ringan: kontras/warna sinematik, ketajaman tipis, vignette lembut,
# fade pembuka/penutup. Gerak, framing, dan audio sumber tetap dipertahankan.
ffmpeg -y -hide_banner -i "$INPUT" \
  -vf "eq=contrast=1.06:saturation=1.08:gamma=1.01,unsharp=5:5:0.30:5:5:0,vignette=PI/5,fade=t=in:st=0:d=0.45,fade=t=out:st=${FADE_OUT}:d=1.2" \
  -map 0:v:0 -map '0:a?' -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p \
  -c:a copy -movflags +faststart "$OUTPUT"
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of compact "$OUTPUT"
echo "Selesai: $OUTPUT"
