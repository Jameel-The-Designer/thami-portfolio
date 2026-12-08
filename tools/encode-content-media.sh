#!/usr/bin/env bash
# Run from the repo root:  bash tools/encode-content-media.sh
# Re-encodes card loops (<4MB), modal videos (<12MB) and posters from source-media/ into assets/content-creation/.
# Needs ffmpeg/ffprobe on PATH and node.
# usage: encode.sh <list file> <source dir> <out dir>
# list line: slug|loopStartSeconds|relative source path
export PATH="$HOME/AppData/Local/Microsoft/WinGet/Links:$PATH"
LIST="${1:-tools/content-media.txt}"; SRC="${2:-source-media/content-creation/originals}"; OUT="${3:-assets/content-creation}"; mkdir -p "$OUT"
VF="scale=720:1280:force_original_aspect_ratio=decrease:flags=lanczos,pad=720:1280:(ow-iw)/2:(oh-ih)/2,setsar=1"
LOOP_MAX=$((4*1000*1000)); FULL_MAX=$((12*1000*1000))
while IFS="|" read -r -u 3 slug ss rel; do
  [ -z "$slug" ] && continue
  in="$SRC/$rel"; if [ ! -f "$in" ]; then echo "MISSING $slug: $rel"; continue; fi
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in" </dev/null)
  len=$(node -e "const d=$dur,s=$ss;console.log(Math.min(8,d-s).toFixed(2))")
  # card loop: muted, 8s, capped bitrate; retry lower if over 4MB
  for crf in 25 28 31; do
    ffmpeg -v error -y -ss "$ss" -t "$len" -i "$in" -vf "$VF,fps=30" -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow -crf $crf -maxrate 3500k -bufsize 7000k -an -movflags +faststart "$OUT/$slug-loop.mp4" </dev/null
    [ $(stat -c%s "$OUT/$slug-loop.mp4") -lt $LOOP_MAX ] && break
  done
  # poster: first frame of the loop
  ffmpeg -v error -y -ss "$ss" -i "$in" -frames:v 1 -vf "$VF" -c:v libwebp -quality 78 "$OUT/$slug.webp" </dev/null
  # modal: full length with audio (if any), bitrate budgeted to stay < 12MB
  hasA=$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$in" </dev/null | head -1)
  vbr=$(node -e "const d=$dur;console.log(Math.max(500,Math.min(2400,Math.floor(11.0*8000/d-(\"$hasA\"?110:0)))))")
  for f in 1.0 0.85 0.7; do
    b=$(node -e "console.log(Math.floor($vbr*$f))")
    if [ -n "$hasA" ]; then A="-c:a aac -b:a 96k -ac 2"; else A="-an"; fi
    ffmpeg -v error -y -i "$in" -vf "$VF" -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow -crf 23 -maxrate ${b}k -bufsize $((b*2))k $A -movflags +faststart "$OUT/$slug.mp4" </dev/null
    [ $(stat -c%s "$OUT/$slug.mp4") -lt $FULL_MAX ] && break
  done
  printf "%-34s loop %6sKB  full %6sKB  poster %4sKB  audio=%s\n" "$slug" $(( $(stat -c%s "$OUT/$slug-loop.mp4")/1024 )) $(( $(stat -c%s "$OUT/$slug.mp4")/1024 )) $(( $(stat -c%s "$OUT/$slug.webp")/1024 )) "${hasA:+yes}"
done 3< "$LIST"
