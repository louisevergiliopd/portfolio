#!/bin/sh
# Publica o portfólio no Netlify sem as anotações internas.
# O `netlify deploy` não respeita o .netlifyignore, então copiamos
# só os arquivos do site para uma pasta temporária e publicamos ela.
set -e
cd "$(dirname "$0")"
out="$(mktemp -d)"
# placeholderimage-*.png: fora do ar até serem usados numa página (tirar daqui quando forem).
rsync -a \
  --exclude '.*' \
  --exclude '_internal/' \
  --exclude '*.md' \
  --exclude 'deploy.sh' \
  --exclude 'uploads/splashscreen-photo-*.png' \
  --exclude 'uploads/placeholderimage-*.png' \
  ./ "$out/"
npx -y netlify-cli deploy --prod --dir "$out" --message "${1:-Deploy $(date +%Y-%m-%d)}"
rm -rf "$out"
