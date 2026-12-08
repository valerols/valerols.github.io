#!/bin/bash
# Publish a new Unity web build of the game to the website.
#
# Copies the four files of ~/Documents/fort_web_build/Build/ into public/fort/Build/ (byte for byte, never Unity's
# index.html, which would bring back the template title), shows what changed, asks, then commits and pushes to main.
# GitHub then rebuilds the site; the update is live a minute or two later.
#
# Usage, from anywhere:
#   bash ~/Documents/valerols.github.io/tools/update-game.sh                 # asks before publishing
#   bash ~/Documents/valerols.github.io/tools/update-game.sh "Game: better water"   # with your own commit message
#   DRY_RUN=1 bash ~/Documents/valerols.github.io/tools/update-game.sh       # copy and show, no commit or push
#
# Another build folder:  SOURCE=/path/to/build bash .../update-game.sh

set -euo pipefail

SOURCE="${SOURCE:-$HOME/Documents/fort_web_build}"
MESSAGE="${1:-Game: new web build}"
FILES="fort_web_build.data.unityweb fort_web_build.framework.js.unityweb fort_web_build.loader.js fort_web_build.wasm.unityweb"

REPO="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="$REPO/public/fort/Build"
cd "$REPO"

stop() { echo "Stopped: $1" >&2; exit 1; }

# 1. The new build must be complete.
[ -d "$SOURCE/Build" ] || stop "no build found at $SOURCE/Build. Build the game in Unity first."
for f in $FILES; do
  [ -s "$SOURCE/Build/$f" ] || stop "$SOURCE/Build/$f is missing or empty. Is the build finished?"
done

# 2. The site copy must be on main, clean and up to date.
[ "$(git branch --show-current)" = "main" ] || stop "the site is not on the main branch (run: git switch main)."
[ -z "$(git status --porcelain)" ] || { git status --short; stop "the site has uncommitted changes (listed above). Commit or undo them first."; }
echo "Updating the site from GitHub..."
git pull --ff-only --quiet || stop "could not update from GitHub (git pull failed)."

# 3. Copy the four files, exactly as Unity made them.
for f in $FILES; do cp "$SOURCE/Build/$f" "$TARGET/$f"; done
for f in $FILES; do cmp -s "$SOURCE/Build/$f" "$TARGET/$f" || stop "copy of $f differs from the source."; done

if [ -z "$(git status --porcelain -- public/fort/Build)" ]; then
  echo "Nothing to publish: the site already has this build."
  exit 0
fi
echo
echo "Changed files:"
git status --short -- public/fort/Build
[ -z "$(git status --porcelain | grep -v ' public/fort/Build/' || true)" ] || stop "unexpected changes outside public/fort/Build/."

if [ "${DRY_RUN:-0}" = "1" ]; then
  echo
  echo "Dry run: files copied, nothing committed or pushed. To undo the copy: git restore public/fort/Build"
  exit 0
fi

# 4. Publish.
echo
read -r -p "Publish this build to valerols.github.io? [y/N] " answer
case "$answer" in
  y|Y|yes|YES) ;;
  *) git restore public/fort/Build; echo "Cancelled; the site copy is back as it was."; exit 0 ;;
esac
git add public/fort/Build
git commit --quiet -m "$MESSAGE"
git push --quiet
echo
echo "Published. The site rebuilds now and is live in a minute or two:"
echo "  progress: https://github.com/valerols/valerols.github.io/actions"
echo "  site:     https://valerols.github.io/#leisure  (reload with Cmd+Shift+R)"
