#!/bin/sh
# Publica o portfólio no Netlify sem as anotações internas.
# O `netlify deploy` não respeita o .netlifyignore, então copiamos
# só os arquivos do site para uma pasta temporária e publicamos ela.
set -e
cd "$(dirname "$0")"
out="$(mktemp -d)"
rsync -a \
  --exclude '.*' \
  --exclude '_internal/' \
  --exclude '*.md' \
  --exclude '*.sh' \
  --exclude 'uploads/splashscreen-photo-*.png' \
  ./ "$out/"
npx -y netlify-cli deploy --prod --dir "$out" --message "${1:-Deploy $(date +%Y-%m-%d)}"
rm -rf "$out"
