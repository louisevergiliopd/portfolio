#!/bin/sh
# Publica uma PRÉVIA do portfólio no Netlify, sem tocar no site no ar.
# Gera um link próprio (draft URL) para revisar antes de publicar de verdade.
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
npx -y netlify-cli deploy --dir "$out" --message "Prévia $(git branch --show-current) $(date +%Y-%m-%d)"
rm -rf "$out"
