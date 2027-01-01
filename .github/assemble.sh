#!/usr/bin/env bash
# Run from the trusted checkout. Read the requested commit as data only.
set -euo pipefail
sha=$1
dest=$2
mkdir -p "$dest/assets"
copy_blob() {
  local file=$1
  [[ $(git ls-tree "$sha" -- "$file") == "100644 blob "* ]]
  git cat-file blob "$sha:$file" > "$dest/$file"
  test -s "$dest/$file"
}
for file in index.html style.css studio.css garden.css garden.js greenhouse.js bay.css bay.js voyage.js genetics.js game.js cats.js scene.js sound.js ui.js LICENSE assets/harbor.js assets/{fraunces,nunito,three}-LICENSE.txt assets/{fraunces,nunito}-latin-700-normal.woff2; do
  copy_blob "$file"
done

# Older open PRs may predate the tools. Production always keeps the original HTML.
if [[ ${3:-} == preview ]] && git cat-file -e "$sha:preview-tools.js" 2>/dev/null; then
  copy_blob preview-tools.js
  sed -i "/<\/head>/i\  <script defer src=\"preview-tools.js?v=$(git rev-parse "$sha:preview-tools.js")\"></script>" "$dest/index.html"
  grep -q 'src="preview-tools.js?' "$dest/index.html"
fi
