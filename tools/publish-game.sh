#!/bin/bash
# The whole way from the local game to the website, in one command. Run it on the Mac, with Unity closed, after
# testing the change in the local project (~/Documents/proiect_unity):
#
#   bash ~/Documents/valerols.github.io/tools/publish-game.sh "Game: gunpowder gauge"
#   BUILD_ONLY=1 bash ~/Documents/valerols.github.io/tools/publish-game.sh     # copy and build, do not publish
#
# 1. Copies the local project into the web project (~/Documents/proiect_unity_web), which is only ever a copy: never
#    edit it by hand. The web project keeps its own player settings and its smaller terrain textures.
# 2. Builds the web version into ~/Documents/fort_web_build/ (a few minutes; log in ~/Documents/webbuild.log).
# 3. Publishes it with tools/update-game.sh, only if the build succeeded.
#
# The on-screen texts are in Assets/Scripts/Texts.cs, in both languages: English on the web, Romanian on the computer.

set -euo pipefail

DOCS="$HOME/Documents"
LOCAL="$DOCS/proiect_unity"
WEB="$DOCS/proiect_unity_web"
BUILDER="$DOCS/proiect_unity_arhiva_dev/Editor_web/BuildWeb.cs"
LOG="$DOCS/webbuild.log"
SITE="$(cd "$(dirname "$0")/.." && pwd)"

stop() { echo "Stopped: $1" >&2; exit 1; }

# Takes the temporary build script out of the web project again, however the run ends.
cleanup() {
  rm -f "$WEB/Assets/Editor/BuildWeb.cs" "$WEB/Assets/Editor/BuildWeb.cs.meta"
  if rmdir "$WEB/Assets/Editor" 2>/dev/null; then rm -f "$WEB/Assets/Editor.meta"; fi
}

main() {
  # Everything must be in place before anything changes.
  [ -f "$LOCAL/Assets/FortScene.unity" ] || stop "the local game is not at $LOCAL."
  [ -f "$LOCAL/Assets/Scripts/Texts.cs" ] || stop "the local game has no Assets/Scripts/Texts.cs (both languages), so the web version would come out in Romanian."
  [ -f "$WEB/ProjectSettings/ProjectSettings.asset" ] || stop "the web project is not at $WEB."
  [ -f "$BUILDER" ] || stop "the build script is not at $BUILDER."
  local version unity
  version="$(sed -n 's/^m_EditorVersion: //p' "$LOCAL/ProjectSettings/ProjectVersion.txt")"
  unity="${UNITY:-/Applications/Unity/Hub/Editor/$version/Unity.app/Contents/MacOS/Unity}"
  [ -x "$unity" ] || stop "Unity $version is not installed at $unity."
  if pgrep -f 'Unity\.app/Contents/MacOS/Unity' >/dev/null; then stop "Unity is open. Save your work, close it and run this again."; fi
  if [ "${BUILD_ONLY:-0}" != "1" ]; then
    cd "$SITE"
    [ "$(git branch --show-current)" = "main" ] || stop "the site is not on the main branch (run: git switch main)."
    [ -z "$(git status --porcelain)" ] || { git status --short; stop "the site has uncommitted changes (listed above). Commit or undo them first."; }
  fi

  # 1. Local project -> web project. Files are compared by content, so Unity re-imports only what really changed.
  echo "1/3 Copying the local game into the web project..."
  trap cleanup EXIT
  rsync -rlt --checksum --delete \
    --exclude '.DS_Store' \
    --exclude '/Downloaded/Textures/aerial_grass_rock/*.jpg.meta' \
    --exclude '/Downloaded/Textures/aerial_rocks_02/*.jpg.meta' \
    --exclude '/Downloaded/Textures/coast_sand_rocks_02/*.jpg.meta' \
    --exclude '/Downloaded/Textures/rock_face_03/*.jpg.meta' \
    --exclude '/Downloaded/Textures/rocky_terrain_02/*.jpg.meta' \
    "$LOCAL/Assets/" "$WEB/Assets/"
  rsync -rlt --checksum --exclude '.DS_Store' "$LOCAL/Packages/" "$WEB/Packages/"
  rsync -rlt --checksum --exclude '.DS_Store' --exclude '/ProjectSettings.asset' "$LOCAL/ProjectSettings/" "$WEB/ProjectSettings/"

  # 2. Build.
  echo "2/3 Building the web version (a few minutes; please leave Unity closed)..."
  mkdir -p "$WEB/Assets/Editor"
  cp "$BUILDER" "$WEB/Assets/Editor/BuildWeb.cs"
  local awake="" ok=1
  if command -v caffeinate >/dev/null; then awake="caffeinate -i"; fi      # keeps the Mac awake meanwhile
  rm -f "$LOG"
  $awake "$unity" -batchmode -quit -projectPath "$WEB" -buildTarget WebGL -executeMethod BuildWeb.Run -logFile "$LOG" || ok=0
  if [ "$ok" = 0 ] || ! grep -q 'BUILD RESULT: Succeeded' "$LOG" 2>/dev/null; then
    grep -E 'error CS|BUILD RESULT|^Error' "$LOG" 2>/dev/null | sort -u | head -15 || true
    stop "the build failed, so nothing was published. Full log: $LOG"
  fi
  cleanup

  # 3. Publish.
  if [ "${BUILD_ONLY:-0}" = "1" ]; then echo "Built, not published. The build is in $DOCS/fort_web_build/."; return; fi
  echo "3/3 Publishing..."
  SOURCE="$DOCS/fort_web_build" bash "$SITE/tools/update-game.sh" "${1:-Game: new web build}"
}

main "$@"; exit
