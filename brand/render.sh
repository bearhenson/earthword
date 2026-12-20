#!/bin/sh
# Render the brand PNGs from the SVGs with headless Chrome (transparent background).
# Usage: sh brand/render.sh   (run from the repo root after python3 brand/build.py)
set -e
CHROME="${CHROME:-google-chrome}"
cd "$(dirname "$0")"
shot() { # svg width height out.png
  printf '<!DOCTYPE html><html><body style="margin:0;overflow:hidden"><img src="%s" width="%s" height="%s"></body></html>' "$1" "$2" "$3" > _r.html
  "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars --default-background-color=00000000 \
    --window-size="$2,$3" --screenshot="$4" "file://$PWD/_r.html" >/dev/null 2>&1
}
shot logo.svg 1080 576 logo.png
shot mark.svg 512 512 mark.png
shot app-icon.svg 1024 1024 app-icon-1024.png
shot banner.svg 1200 630 banner.png
cp banner.png ../og.png
rm -f _r.html
echo "Rendered logo.png, mark.png, app-icon-1024.png, banner.png and ../og.png."
echo "Site icons: resize app-icon-1024.png to ../apple-touch-icon.png (180), ../icon-192.png and ../icon-512.png."
