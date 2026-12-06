#!/bin/sh
# Publica uma PRÉVIA do portfólio no Netlify, sem tocar no site no ar.
# O link é fixo (https://redesign--<site>.netlify.app) e mostra o que estava
# na pasta no momento em que o script rodou: rode de novo após cada mudança.
# Mesmo filtro de arquivos do deploy.sh, mas SEM --prod.
set -e
cd "$(dirname "$0")"
out="$(mktemp -d)"
rsync -a \
  --exclude '.*' \
  --exclude '_internal/' \
  --exclude '*.md' \
  --exclude '*.sh' \
  --exclude 'uploads/splashscreen-photo-*.png' \
  --exclude 'uploads/placeholderimage-*.png' \
  ./ "$out/"
npx -y netlify-cli deploy --alias redesign --dir "$out" --message "Prévia $(git branch --show-current) $(date +%Y-%m-%d)"
rm -rf "$out"
