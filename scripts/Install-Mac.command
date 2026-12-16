#!/usr/bin/env bash
# NanuCarousel 3D Studio — 1-Click macOS Double-Click Installer (All Intel & Apple Silicon M-Series Macs)
# Copyright (c) 2026 Nanu Panda (@dsurja651-tech). All rights reserved.
set -e

HERE="$(cd "$(dirname "$0")" && pwd)"
DST="$HOME/Library/Application Support/Adobe/CEP/extensions/com.nanucarousel.ppro"

if [ -f "$HERE/com.nanucarousel.ppro/CSXS/manifest.xml" ]; then
  mkdir -p "$DST"
  rm -rf "${DST:?}/"*
  cp -R "$HERE/com.nanucarousel.ppro/"* "$DST/"
  for v in 9 10 11 12 13 14 15; do
    defaults write "com.adobe.CSXS.$v" PlayerDebugMode 1
  done
  echo "✅ Installed NanuCarousel 3D Studio to: $DST"
else
  bash "$HERE/scripts/install-mac.sh"
fi

if command -v ffmpeg >/dev/null 2>&1 || [ -x /opt/homebrew/bin/ffmpeg ] || [ -x /usr/local/bin/ffmpeg ] || [ -x /opt/local/bin/ffmpeg ] || [ -x "$HOME/homebrew/bin/ffmpeg" ]; then
  echo "✅ FFmpeg detected."
else
  echo "⚠️  FFmpeg not found. Install it once via Terminal: brew install ffmpeg"
fi

echo "👉 Restart Adobe Premiere Pro / After Effects and open: Window > Extensions > NanuCarousel 3D Studio"
