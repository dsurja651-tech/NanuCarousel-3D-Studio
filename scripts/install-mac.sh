#!/usr/bin/env bash
# NanuCarousel 3D Studio — macOS Installer (All Macs: Intel & Every Apple Silicon M-Series)
# Copyright (c) 2026 Nanu Panda (@dsurja651-tech). All rights reserved.
set -e

SRC="$(cd "$(dirname "$0")/.." && pwd)"
DST="$HOME/Library/Application Support/Adobe/CEP/extensions/com.nanucarousel.ppro"

mkdir -p "$DST"
rm -rf "${DST:?}/"*
cp -R "$SRC/CSXS" "$SRC/js" "$SRC/jsx" "$SRC/vendor" "$SRC/index.html" "$SRC/styles.css" "$SRC/LICENSE" "$SRC/README.md" "$DST/"

for v in 9 10 11 12 13 14 15; do
  defaults write "com.adobe.CSXS.$v" PlayerDebugMode 1
done

if command -v ffmpeg >/dev/null 2>&1 || [ -x /opt/homebrew/bin/ffmpeg ] || [ -x /usr/local/bin/ffmpeg ] || [ -x /opt/local/bin/ffmpeg ] || [ -x "$HOME/homebrew/bin/ffmpeg" ]; then
  echo "✅ FFmpeg detected."
else
  echo "⚠️  FFmpeg not found. For Insert to Timeline export, install it with: brew install ffmpeg"
fi

echo "✅ Installed NanuCarousel 3D Studio to: $DST"
echo "👉 Restart Adobe Premiere Pro / After Effects and open: Window > Extensions > NanuCarousel 3D Studio"
