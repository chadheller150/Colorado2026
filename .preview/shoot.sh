#!/bin/zsh
# Renders preview screenshots of each design option into ./.preview/shots
cd "$(dirname "$0")/.."
OUT="$PWD/.preview/shots"; mkdir -p "$OUT"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
shoot() { # name query
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1000,720 \
    --virtual-time-budget=8000 --screenshot="$OUT/$1.png" "file://$PWD/.preview/index.html?$2&snow=0" >/dev/null 2>&1
  echo "done $1"
}
for p in alpine pine glacier aspen alpenglow midnight; do shoot "palette-$p" "palette=$p"; done
for f in classic editorial modern rustic romantic; do shoot "font-$f" "font=$f"; done
for s in mountains pines topo aurora minimal; do shoot "scene-$s" "scene=$s"; done
shoot "scene-aurora-midnight" "scene=aurora&palette=midnight"
echo ALL-DONE
