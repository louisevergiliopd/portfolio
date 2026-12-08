# Portfólio — guia para agentes (Claude, Claude Code, Codex)

Atualizado em 08/12/2026. Lido automaticamente pelo Codex; o `CLAUDE.md` importa este arquivo.
Notas privadas ficam em `_internal/` (fora do Git). Este repositório é público: não escrever
aqui nada que não possa ser lido por qualquer pessoa.

## 1. Publicação (regra de Louise)

- `main` é sempre igual ao site no ar. Trabalho novo acontece em branches.
- **Nenhum agente publica em produção por conta própria.** `deploy.sh` (que usa `--prod`)
  só roda quando Louise pedir explicitamente, com essas palavras.
  "Sobe", "subir" ou aprovar conteúdo significam aplicar ou preparar localmente.
- Prévia sem tocar no site no ar: `./preview.sh` publica em
  **https://redesign--louisevergilio.netlify.app**. O link é fixo, mas só mostra o que estava
  na pasta quando o script rodou: rodar de novo após cada mudança.
- O Netlify ainda **não** está conectado ao GitHub (pendência abaixo). Quando estiver,
  merge na `main` publica sozinho e cada branch ganha prévia automática.
- Merge na `main` só com aprovação de Louise depois de ver a prévia.
- Ao concluir uma tarefa: informar arquivos alterados e como foi conferido.

## 2. Como o site é feito

- Site estático, sem build. Páginas: `index.html` (home) e `Case.dc.html` (todos os cases,
  via `?case=<slug>`; `_redirects` mapeia `/case/*` e `/en/*`).
- Templates "DC": `<x-dc>`, `{{ }}`, `<sc-for>`, `<sc-if>`, `<dc-import>`; o runtime está em
  `support.js` (React via unpkg). Fragmentos importados: `Footer.dc.html` (footer + floating bar)
  e `ProjectList.dc.html` (outros projetos).
- Conteúdo: `cases-data.js` (PT, fonte única) e `cases-data.en.js` (EN, sobrescreve campo a campo).
  Textos de interface: `i18n.js`.
- Imagens em `uploads/imagens/` (webp com srcset); ícones em `uploads/icones/`.

## 3. Design system: o Figma é a fonte da verdade

- Figma: "Portfólio - Library" — https://www.figma.com/design/q9qrCnbsgaIOZ2hP1Pzipp
  Páginas: Foundations (variáveis), Components, Templates (home e CaseDetail aplicados).
- `tokens.css`: todas as variáveis do Figma. Regra de nome: `grupo/nome` no Figma vira
  `--grupo-nome` no CSS (ex.: `color/bg` → `--color-bg`).
  - Seção "Fluido": o valor do Figma é o máximo no desktop; `clamp()` reduz em telas menores.
  - Seção "LEGADO": nomes antigos apontando para tokens do Figma. Ao redesenhar um componente,
    trocar pelo token do Figma e apagar o alias.
  - Faltou um token? Ele nasce no Figma primeiro. Nunca criar valores locais nas páginas.
- `components.css`: componentes da biblioteca, classes `ds-*` com o nome do componente no Figma
  (Button, Icon-Button, Title, Bullets-row, Text-block, Text - Ref, Header, Language switch,
  Hero-principal, Hero-caseDetail, Card-case, List item, Tabbar, Footer, Floating-bar).
- `typography.css` e os `<style>` dentro de `index.html`/`Case.dc.html` ainda têm CSS antigo.
  No fim do `<style>` de `Case.dc.html` há o bloco "Skin do redesign", que sobrepõe o antigo.
  Ao mexer, preferir mover regras para `components.css` e apagar o antigo, não empilhar mais.

## 4. Decisões já tomadas

- **Página de case é um template único.** Nenhum case recebe estilo próprio fora do conteúdo
  dos destaques (`caseClass` é sempre `case-template`). O que muda em um case muda em todos.
- Destaque (Figma: Templates > CaseDetail > Destaque1/2): fundo `color/surface-neutral`;
  Title → Text-block → Tabbar + painel (borda, raio 8, padding e gap 32). O resto da página usa
  `color/bg`. Situação, Tarefa, Ação e Resultados têm divider inferior de 1px.
- Header da home (Primary) fica no topo e não acompanha o scroll; header do case (Secondary) é fixo.
- Floating bar: mesmo funcionamento de antes (vira footer com transição). O footer reserva a
  altura da barra (`min-height`); a altura da barra (74px) também está no JS de `Footer.dc.html`.
- Splash sem mudanças. Faixa de logos mantém a animação. "Outros projetos" sem animação de hover.
  Os cards da home ainda vão ganhar animação, feita por Louise.
- Card da home: imagem = imagem principal do case (`aberturaImageUrl`); tags (`cardAreas`, as
  mesmas do hero do case) e resumo (`cardSummary`: problema, necessidade, solução) vêm do doc
  "Portfólio — Cases selecionados" (https://claude.ai/artifact/J7Mz15dza1FWRRYqupy8g4).
  Rótulos: Problema / Necessidades / Solução. Ano (`heroYear`): CONAR 2026, CCR 2024,
  Junto 2024, AGF+ 2023, Potence 2025, Minha XBZ 2025.
- Cor de destaque é `#DA016A` (`color/accent`). O `_internal/Paleta.md` está desatualizado.

## 5. Pendências

- Blocos de destaque que Louise vai desenhar no Figma (hoje só com cores/tipografia novas):
  CONAR — sitemap, matriz e cards de decisão, apresentação progressiva, galeria de componentes;
  CCR — fluxo de validação em etapas e comparação; Junto — jornada solicitação/análise;
  AGF+ e CCR — métricas de resultado; nota em itálico no fim de Resultados.
- Revisar textos em inglês das tags e resumos dos cards (traduzidos pelo Claude).
- Renomear no Figma os ícones com nome do Iconify (`akar-icons:arrow-right` → `icon/arrow-right`).
- Conectar o Netlify ao GitHub (deploy da `main` + prévias por branch).
- Limpar CSS antigo e aliases do LEGADO conforme os componentes forem redesenhados.
- `cover-scroll.js` não tem mais alvo (era a animação das capas antigas).
- Mobile não existe no Figma; o responsivo atual é decisão do código e deve ser revisado.
- Zoom do AGF+: funciona nos testes; Louise relatou comportamento estranho na prévia, ainda sem
  descrição do problema.

## 6. Como conferir

- Antes de dizer que algo está pronto: rodar a página (prévia ou servidor local) e olhar
  desktop e mobile; comparar com o frame correspondente no Figma.
- Depois de gravar arquivos, conferir que o conteúdo novo está de fato no disco.
- Commits em português, descrevendo o que mudou e por quê.

## 7. Biblioteca compartilhada do styleguide (notas privadas)

- `_internal/Styleguide.md` e `_internal/Placeholder-Imagens.md` têm registros anteriores.
  Em conflito com o Figma, vale o Figma.
