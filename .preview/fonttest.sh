#!/bin/zsh
cd "$(dirname "$0")/.."
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1000,720 --timeout=9000 --screenshot="$PWD/.preview/shots/fonttest-romantic.png" "file://$PWD/index.html?font=romantic&snow=0" >/dev/null 2>&1
echo FT-DONE
