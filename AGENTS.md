# Portfólio — guia para agentes (Claude, Claude Code, Codex)

Atualizado em 09/12/2026. Lido automaticamente pelo Codex; o `CLAUDE.md` importa este arquivo.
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
  `support.js` (React via unpkg). Fragmentos importados: `Header.dc.html` e `SiteFooter.dc.html`.
- Conteúdo: `cases-data.js` (PT, fonte única) e `cases-data.en.js` (EN, sobrescreve campo a campo).
  Textos de interface: `i18n.js`.
- Imagens em `uploads/imagens/` (webp com srcset); ícones em `uploads/icones/`.

## 3. Design system: o Figma é a fonte da verdade

- Figma: "Portfólio - Library" — https://www.figma.com/design/q9qrCnbsgaIOZ2hP1Pzipp
  Páginas: Foundations (variáveis), Components, Templates (home e CaseDetail aplicados).
- `tokens.css`: todas as variáveis do Figma. Regra de nome: `grupo/nome` no Figma vira
  `--grupo-nome` no CSS (ex.: `color/bg` → `--color-bg`).
  - A coleção "Portfolio" tem os modos Desktop e Mobile. O modo Mobile é o bloco
    `@media (max-width: 1024px)` no fim do `tokens.css`. Mudam por modo: `layout/page-inset`,
    `layout/hero-inset`, `layout/media-inset`, `type/display`, `type/title`,
    `type/display-line` e `type/title-line`.
  - Botões `Size=Small` (48px) usam `size/control-small`.
  - Não há mais `clamp()` fluido: valores fixos por modo.
  - Seção "LEGADO": nomes antigos apontando para tokens do Figma. Ao redesenhar um componente,
    trocar pelo token do Figma e apagar o alias.
  - Faltou um token? Ele nasce no Figma primeiro. Nunca criar valores locais nas páginas.
- `components.css`: componentes da biblioteca, classes `ds-*` com o nome do componente no Figma
  (Button, Icon-Button, Title, Bullets-row, Text-block, Text - Ref, Header, Language switch,
  Hero-principal, Hero-caseDetail, Card-case, List item, Tabbar, Footer, Floating-bar).
- As páginas não têm `<style>` próprio: regra nova vai em `components.css`, e o CSS que deixar de ser usado é apagado.

## 4. Decisões já tomadas

- **Página de case é um template único.** Nenhum case recebe estilo próprio fora do conteúdo
  dos destaques (`caseClass` é sempre `case-template`). O que muda em um case muda em todos.
- Destaque (Figma: Templates > CaseDetail > Destaque1/2): fundo `color/surface-neutral`;
  Title → Text-block → Tabbar + painel (borda, raio 8, padding e gap 32). O resto da página usa
  `color/bg`. Situação, Tarefa, Ação, Resultados e cada destaque têm divider inferior de 1px.
- **Molde dos destaques (08/12), válido para todos os cases:** `section.case-feature-section` >
  `.validation-heading` (título + texto) > `.validation-tabs` (tabbar + painéis `.validation-panel`)
  ou imagem. A referência (`Text - Ref`) vem no fim do painel, ou depois da imagem quando não há
  abas. Destaque 1 é obrigatório, destaque 2 é opcional. Não criar markup próprio para um case:
  o CONAR tinha um e por isso divergia dos outros.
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
- **Hero da home (09/12):** overline "Product Designer & UX/UI Designer, Brasil"; título "Produtos
  digitais pensados no conjunto, desenhados nos detalhes."; subtítulo curto "Oiê, sou a Louise! Há
  mais de 6 anos levando ideias do primeiro problema até o produto no ar." (antes era um parágrafo
  de 4 linhas). Louise rejeitou subtítulos que repetem o cargo ou a abordagem, ou que a reduzem a uma
  função; o subtítulo traz tempo de atuação e o percurso. O texto em inglês foi traduzido pelo Claude.
- Cor de destaque é `#DA016A` (`color/accent`); o roxo antigo foi abandonado (09/12). Contraste WCAG 2.x:
  4,76:1 sobre `#F9F9FB` e 5,01:1 sobre `#FFFFFF`. Passa AA para texto normal, não passa AAA, e a folga
  é pequena (5,8% e 11%). Como texto, só sobre `color/bg` e branco: sobre `#E0DEE3` (3,75) e `#1A0F2E`
  (3,64) fica abaixo de 4,5:1. Foco e ícones só pedem 3:1 e passam.
- Mobile (08/12): as setas do card trocam o case ali mesmo; descrições do card e da lista são
  cortadas com "..." de propósito; a floating bar continua no mobile.
- Mobile, conforme os frames revisados (08/12): títulos 48/56 (home) e 32/40 (card e hero do
  case); card da home é um carrossel com a ProjectCaseBar horizontal; marca "LOU VERGILIO"
  (`uploads/icones/brand-mobile.svg`); header do case visível desde o topo (saiu a revelação por
  scroll); hero antes da imagem; tabbar sem borda, 2 abas dividem a largura e 3 ou mais rolam;
  painel com padding 24. Quando a tabbar rola, os botões vão até as bordas da tela (frames
  "tabbar scroll", 131:6506 e 131:6539).
- Ajustes de 08/12 (segunda rodada): `layout/content-gap` é 16 no desktop e 8 no mobile; a tabbar
  não tem mais fundo (no desktop mantém a borda); no mobile os botões são `Size=Small` (48) no card,
  na lista, no footer e na Floating-bar. Na Floating-bar mobile os contatos ficam numa extremidade
  e o voltar ao topo na outra, com espaço automático; a barra mantém 8px de cada lado.
- Bordas não somam à altura (como no Figma): tabbar e Floating-bar têm 72 no desktop e 56 no
  mobile. A altura também está no JS de `Footer.dc.html`.
- A página de case não tem mais limite de 1366px; o limite agora é o de 1920 descrito acima.
- Footer desktop: voltar ao topo sempre na direita, na home e no case.
- Logos: cor `color/border` (#E0DEE3). `color/muted` não existe mais.
- Hero do case, bullets empilhados: os de posição par têm divisor dos dois lados (o Figma só
  desenha o caso de 3 itens).
- A imagem de abertura no mobile é a mesma arte horizontal do desktop, em 374×210, como no
  Figma. As artes retrato (`heroMobileImage` nos dados) não são mais usadas na abertura.
- **Sempre 3 bullets** em hero, card e listas (`cardAreas` com 3 itens, em PT e EN).
- "Outros projetos" é o título da seção também na página de case. Título: no desktop, 64 em cima
  (home e case; Louise corrigiu o frame de 1440 em 10/12, o de 1920 ainda mostra 32); `color/accent` só na página de
  case, `color/ink` na home; no mobile, 48 e `color/ink`.
- List item no mobile: bullets empilhados com divisor à esquerda, como no card. O frame mostra
  uma linha só, que não cabe com os textos reais.
- **Breakpoints (09/12), conforme os frames de Templates:** 390 (mobile), 1440, 1920 e > 1920.
  Tablet não tem frame: por enquanto usa o layout mobile. O corte é `max-width: 1024px` (mobile e
  tablet) / `min-width: 1025px` (desktop), em todo CSS e nos `matchMedia` de `Footer.dc.html` e
  `Case.dc.html`. Para mudar, trocar 1024/1025 em todos os arquivos de uma vez.
- **Conteúdo trava centralizado em 1920** (`--layout-max-width`), sem esticar. Vale para header da
  home, hero, seção de cards, "Outros projetos", footer, abertura e seções Situação/Tarefa/Ação/
  Resultados (cada uma com o próprio divisor de 1px). Vão de ponta a ponta: a faixa de logos, o fundo
  dos destaques e o header fixo do case (fundo e linha de ponta a ponta, conteúdo travado, via
  `--layout-edge`; o Figma desenha o header com 1920). Nos destaques o conteúdo interno tem 1824.
- Largura do texto (`--layout-text-max`): 668 no frame de 1440, 912 no de 1920 (Text-block, Title,
  referências). A virada é em 1680px, no meio entre os dois frames. Ainda não existe variável no
  Figma para essas larguras (`--layout-max-width`, `--layout-text-max`): nascem como constantes em
  `tokens.css`.
- Card da home: a altura vem do conteúdo (coluna Infos), nunca da imagem. No desktop a imagem fica
  solta na coluna (`position: absolute`) e preenche o que sobra com `object-fit: cover`; a coluna da
  imagem tem 47,2% até 680px e não passa disso. No mobile/tablet a imagem volta ao fluxo, com
  proporção 374/284.
- **Cards da home se sobrepõem no scroll (09/12), só no desktop** (≥1025px, e desligado com
  `prefers-reduced-motion`): `position: sticky` em cada `.ds-case-card`, menos o último (scroll
  normal, só chega por cima do anterior); o seguinte sobe por cima. `index.html`
  (`componentDidMount`) grava `--card-stick-top` em cada card: 0, ou negativo quando o card é mais
  alto que a tela. Louise pediu que o 05 encaixasse no topo e o 06 viesse depois, sem passar por cima,
  mas ao ver essa versão (cards em dois grupos) preferiu voltar a esta. O efeito ainda vai ser
  refinado.
- **Home: seções Sobre e Experiência (10/12), entre "Projetos selecionados" e "Outros projetos".** Textos em
  `i18n.js` (`home.about`, `home.experience`, PT e EN). Componentes em `components.css`: `.ds-about`,
  `.ds-bullets--tags` (divisor depois do item, porque a lista quebra de linha) e `.ds-experience-row`
  (no Figma ainda se chama "Experience-row (proposta)"). Desktop: rótulo de 632 + espaço de 40 + conteúdo que preenche o resto
  (672 em 1440, 1152 em 1920; igual nos dois frames, abaixo de 1440 os dois encolhem juntos), Sobre alinhada pela
  base; Experiência tem divisor em cima e embaixo. Mobile/tablet: coluna única, divisor embaixo de cada
  seção. Os textos mobile de Sobre aparecem inteiros (Louise corrigiu o corte no Figma em 10/12). A frase de destaque usa
  tracking −2% (−0,96 em 48, −0,64 em 32), que no Figma está digitado no texto, sem variável.
- Card da home (10/12): o padding-top do título no desktop passou de 40 para 56 e depois para 64 (`space/64`). No mobile o
  texto de cada bloco mostra 3 linhas com "..." em caixa de 104 de altura (antes eram 2 linhas).
- **AllieHealth (10/12):** case reescrito e publicado em "Outros projetos", em primeiro lugar (único item da lista com link; os demais
  seguem com o aviso de "não publicado", na ordem Bauducco, Genial, Fabi). Usa o molde dos destaques (slug `allie` incluído nas listas de
  `standardHighlights` em `Case.dc.html`); destaque 2 (visão do scheduler) é opcional. Imagens dos destaques ainda são
  placeholders; a abertura entrou em 10/12. Fonte: briefing da empresa e arquivos do Figma; o case não cita feedback da empresa nem o motivo do fim do processo.
- Única regra própria sem frame: título do card em 32px entre 1025 e 1240px, porque nomes longos
  não cabem em 48px com o card em duas colunas.

- **Teste "Outros projetos" no PostHog (10/12):** `other-projects.js` agora marca `test_version: "other-projects-v2"` e rastreia
  também o AllieHealth (link), com `published: true`. Nomes de evento e `position` (1 a 4, contando todos os cards) seguem
  iguais ao v1, então v1 e v2 se comparam por `case_slug` e `position`. No v1 a ordem era Bauducco, AllieHealth, Genial, Fabi;
  no v2, AllieHealth, Bauducco, Genial, Fabi. Só envia da produção (`louisevergilio.netlify.app`).

## 4b. Redesign v4 (publicado em 16/12)

Arquivo do Figma: "Portfólio v4" — https://www.figma.com/design/MLOZsilT7vhewmTaVu78uE (página Templates).
Mistura componentes da "Portfólio - Library" com componentes novos. As notas de Louise estão nas
**anotações nativas do Figma** (Dev Mode), não em camadas de texto: ler com `node.annotations`.
As seções 3 e 4 foram escritas para o site anterior: onde houver conflito, vale esta seção.

- Organização do canvas: bloco da esquerda mostra tamanhos de tela (1440 - Default/Hover, 1920, > 1920,
  splashes); bloco do meio, as telas desktop (1440: Default/Hover, Desktop-Sobre, Desktop-CaseDetail,
  Header-scroll); bloco da direita, mobile (Mobile-Home, Mobile-Menu, Mobile-Menu-caseDetail,
  Mobile-Sobre, Mobile-CaseDetail). "Testes" e "Page 2" são exploração.
- **Só tema escuro (16/12).** A library foi evoluída, não substituída (versão salva antes:
  "v3 — site no ar (10/12/2026)"). Variáveis na "Portfólio - Library":
  - Valor substituído, nome mantido: `color/bg` = `#1A0F2E`; `color/ink` = `#FFFFFF` (única cor clara de texto, decisão de Louise; a v4 misturava `#FFFFFF` e `#F9F9FB`); `color/border` =
    `color/border-strong` a `opacity/subtle` (16%); `color/state-selected` → `color/accent`; `color/backdrop` = `color/bg` a `opacity/backdrop`, que passou de 48 para 72.
  - Criadas: `color/border-strong` (`#E0DEE3`), `color/state-hover` (`color/accent` a `opacity/subtle`),
    `opacity/subtle` (16). Não existe cor de texto secundária: overline e introdução também usam `color/ink`
    (os `#D3D0D8` dos frames da v4 viram branco).
  - Sem mudança: `color/accent`, `color/surface-neutral` (branco: ícones sobre botões cheios),
    `color/surface-opacity` (agora `#1A0F2E` a 80%, só na Floating-bar, que sai na v4).
  - Icon-Button: traço religado de `color/border` para `color/border-strong`.
  - Componentes ajustados à v4: Button Default com contorno accent e label branca; Select e Icon-Button
    Selected com contorno igual ao fundo; Button ganhou `State=Hover` (`color/state-hover`); Tabbar com
    botões sem contorno e labels brancas; separador do Language switch em `color/border-strong`. O idioma
    ativo usa a variante `.Language-button/Type=Hover` (nome antigo; na prática é o selecionado).
  - `color/surface-neutral` só aparece em pinturas ocultas nos componentes: não gera caixa branca.
  - Fundo das páginas: `color/bg` liso. O degradê de `color/state-hover` que ficava por cima saiu em 18/12, a pedido de Louise
    (home, Sobre e case); o desfoque do Header-scroll e do Menu continua.
  - **Etapa 1 (16/12): `tokens.css` já tem o tema escuro**, conferido na library. Junto, só o que a troca deixaria ilegível:
    - SVGs de `uploads/icones/` com a cor gravada passaram de `#1A0F2E` para branco (`color/ink`).
    - Button, Icon-Button, Tabbar e Language switch com os estados da library (hover `color/state-hover`, selecionado
      `color/state-selected`, contorno do Icon-Button em `color/border-strong`).
    - Destaques do case sem fundo branco; títulos de seção em `color/ink` (accent não entra em texto pequeno).
    - Linha "Decisão" da matriz do CONAR em `color/state-hover`.
    - Provisório: fundo branco atrás dos dois sitemaps do CONAR, que são imagens transparentes com rótulos escuros. Sai quando
      houver arte para fundo escuro.
  - No arquivo da v4 (16/12), as cores em hex da página Templates foram ligadas a essas variáveis. Ficaram
    fora, de propósito: as três estrelas `#D3D0D8` dentro da marca (desenho do logo), os frames de splash,
    o fundo cinza das fotos e o degradê do fundo.
- **Tamanhos: só os da library (decisão de Louise, 16/12).** Os textos dos frames da v4 são camadas soltas com números digitados;
  valem os tokens existentes: título da home 65 → 64/76 (mobile 40 → 48/56), cargo 21 → 16, introdução 18 e 15 → 16, nomes dos
  projetos 18 → 16, títulos de seção 13 → 14/20; espaços 14 → 16, 25 → 24, 80 e 128 → 88.
- **Etapa 2 (16/12): home pronta**, aprovada por Louise na prévia.
  - `Header.dc.html` é o header novo, compartilhado (home e Sobre; o case entra na etapa 4). Até 1024px vira marca + hambúrguer, que
    abre o Menu (`<dialog>` nativo: foco preso, Esc fecha).
  - Lista: ordem em `CASES_DATA.SELECTED` (`cases-data.js`), a mesma que vale para o footer e o próximo case. O hover também funciona
    com foco de teclado. A lista é apoiada na base: o item aberto cresce para cima. Em tela baixa a prévia encolhe para não criar
    rolagem, e some abaixo de 720px de altura.
  - As quebras de linha do título ficam no `i18n.js` (`\n`) e valem a partir de 1346px; abaixo disso o texto quebra sozinho.
  - Efeito de ruído (NOISE) dos itens e do menu não foi aplicado: não tem token.
  - Saíram da home o CSS antigo (hero, cards, faixa de logos) e o teste do PostHog. `other-projects.js` e `cover-scroll.js` não são
    mais carregados pela home.
- **Etapa 3 (16/12): página Sobre e footer novo prontos**, aprovados por Louise na prévia.
  - `Sobre.dc.html`, endereços `/sobre` e `/en/about` (`_redirects`). Mesma grade da home (494 em 1440, 741 em 1920); o conteúdo
    ocupa a primeira tela e o footer vem depois. Sem frame de 1920: usa os mesmos espaços da home nesse tamanho.
  - `SiteFooter.dc.html` é o footer novo. Fora do case lista todos os projetos; com `?case=` na URL, todos menos o atual. Em
    "Conheça", o E-mail copia o endereço e avisa ao lado.
  - Header com `sticky="{{ true }}"` acompanha o scroll e vira Header-scroll: `color/backdrop` com desfoque e seta que leva à home.
    No mobile muda só o fundo, sem a seta (não há frame).
  - Linhas de Experiência com 32 de recuo e o título com 24, como no frame.
  - O bloco Sobre tem divider embaixo, no desktop e no mobile (pedido de Louise em 16/12; os frames ainda não mostram).
- **Etapa 4 (16/12): página de case pronta**, aprovada por Louise na prévia.
  - `Case.dc.html` foi reescrito: sem `<style>` próprio (tudo em `components.css`, `.ds-case*`, `.ds-navigate*`, `.ds-tab*`) e sem
    `typography.css`. Textos e imagens comparados com a versão anterior nos cases, em PT e EN: iguais.
  - Um molde só para todos os destaques: `highlightData()` transforma os dados em título, texto e painéis. Conteúdo novo entra ali,
    nunca como marcação de um case.
  - "Navegue": lateral de 339 (363 a partir de 1680px, para alinhar com o footer), fixa no scroll. Usa o nome curto de
    `navigationTopics`; sem ele, o título do destaque. Agora lista também o segundo destaque. A seção atual fica em peso 600 (não há
    frame). Até 1024px as âncoras ficam no Menu.
  - Próximo case: ordem de `SELECTED`; depois do AllieHealth volta ao CONAR. O botão usa `shortTitle` (CONAR, Grupo CCR, AGF+), porque
    o nome completo não cabe; o leitor de tela recebe o nome completo.
  - Header do case: seta para a home desde o topo no desktop (`back`). No mobile não há seta, como no frame.
  - Tabbar no mobile: pílula com contorno, que rola até a borda da tela.
  - Footer mobile: o ano aparece no case e não aparece em Sobre, como nos frames.
  - Saíram: `Footer.dc.html` (floating bar), `ProjectList.dc.html` e "Outros projetos" no case (o footer lista os projetos).
  - O evento `case_section_navigation` do PostHog continua, com `navigation_position` igual a `sidebar` ou `menu`.
- **Ajustes no case depois da publicação (16/12)**, aprovados por Louise na prévia:
  - Mobile e tablet: depois de Resultados, a seção "Outros projetos" com 3 cards iguais aos da home, no lugar do botão de próximo case.
    São os 3 seguintes na ordem de `SELECTED`, voltando ao começo da lista. No desktop o próximo case continua na lateral.
  - Desktop: "Copiar e-mail" na lateral "Navegue", embaixo do próximo case; o aviso de copiado aparece embaixo dele.
  - Copiar e-mail mora em `contact.js`, usado pelo footer e pela lateral (`contact_position` igual a `footer` ou `sidebar` no PostHog).
  - Ícones que mudaram de cor são chamados com `?v=4`. Ao mudar o desenho ou a cor de um ícone, subir esse número: sem isso, o
    navegador pode mostrar o arquivo antigo.
- **Etapa 5 (16/12): splash com as cores novas pronta**, aprovada por Louise na prévia. Só mudou a cor, em `splash.css`: o cinza-claro
  virou accent. Animação, tempos, foto e sequência iguais; como a sequência termina na cor da primeira etapa, a última também é accent (versão B, confirmada por Louise).
  Os dois valores ficam escritos em `splash.css` porque a splash aparece antes de o `tokens.css` carregar.
- Prévia de imagem no hover da lista: é a abertura do case (`aberturaImageUrl`), a mesma arte do frame do CONAR; os 7
  projetos da lista têm uma.
- Home: uma tela só, **sem footer** (confirmado por Louise em 16/12). Apresentação à esquerda (mesmo texto do hero atual); "Projetos selecionados" à
  direita, em lista. No hover o item abre os 3 bullets (`cardAreas`) e uma prévia de imagem. Saíram da
  home, de propósito: faixa de logos, cards Problema/Necessidades/Solução, Sobre, Experiência e
  "Outros projetos". No mobile, card exclusivo, sem foto e sem hover (bullets sempre visíveis).
- Header: marca, menu Sobre / LinkedIn, pílula PT/EN. Acompanha o scroll em Sobre e no case; depois do
  primeiro scroll vira o estado "Header-scroll" (5:3337). Mobile: hambúrguer abre o MENU (overlay com
  fundo desfocado); há uma variação para o case.
- Página nova "Sobre": blocos Sobre + Experiência atuais com a nova identidade. Tag nova:
  "Inteligência Artificial".
- Case: lateral "Navegue" (âncoras Situação, Tarefa, Ação, Destaques, Resultados + botão de próximo
  case) acompanha o scroll e substitui a floating bar. Próximo case segue a ordem da lista
  (CONAR → CCR → …). Tabbar nova: selecionado (accent), hover (accent 16%), default.
- Footer: marca, ano, lista de projetos, "Conheça" (Sobre, LinkedIn), voltar ao topo. Em Sobre mostra
  todos os projetos; no case, todos menos o atual.
- Splash: nova cor da primeira etapa (fundo accent, nome em `#1A0F2E`); etapa escura com o nome em
  accent. Nos dois casos o contraste é 3,64:1, o que só serve para texto grande (é o caso).
- Bullets de Minha XBZ e AllieHealth nos frames são marcação: usar os de `cases-data.js`.
- Decisões de Louise (16/12), todas implementadas:
  - E-mail (copiar) entra em "Conheça", no footer, junto de Sobre e LinkedIn; os frames não mostram (feito na etapa 3).
  - Floating bar sai no desktop e no mobile (feito na etapa 4; a lateral "Navegue" a substitui).
  - Mobile: botão de próximo case na página do case (feito na etapa 4; trocado depois pelos 3 cards de "Outros projetos").
  - Bauducco, Genial e Fabi saem da home (feito na etapa 2). O teste "Outros projetos" do PostHog termina, sem substituto.

- **Marca (17/12):** no header, no footer e no menu a marca é só o logotipo (LOUISE VERGILIO no desktop, LOUVERGILIO no
  mobile, `brand.svg` / `brand-mobile.svg`). A flor (`flower.svg`) só fica no favicon: saiu da apresentação da home em 18/12, a
  pedido de Louise. No Figma, o componente Brand da library esconde a flor, e os frames Mobile-Menu e Mobile-Menu-caseDetail da v4
  também (flor oculta, não apagada).
- **Footer (17/12):** ao lado da marca, "São Paulo, Brasil · UTC−3 · ano" (`footer.place` em `i18n.js` + ano atual), 12/20 com
  tracking de section-label. No mobile aparece por último, depois do voltar ao topo, em Sobre e no case (antes só no case).
- **Sem travessão (—) no texto visível (17/12, pedido de Louise):** vale para cases (PT e EN), `i18n.js` e títulos de aba.
  Referências usam vírgula ("NN/g, Progressive Disclosure"), rótulos usam dois-pontos ("Telas do projeto: CONAR"), incisos usam
  parênteses ou vírgulas, títulos de aba usam "|" e os períodos de Experiência usam "2025 a 2026" / "Desde 2020". Intervalos de
  horário com meia-risca (24h–12h) continuam. No Figma, a Experience-row ainda mostra "2025 — 2026".
- **Conteúdo dos cases (17/12):** revisão para enxugar sem perder escopo, aplicada em PT e EN. Saíram repetições entre
  seções, frases genéricas e os bullets de Resultados que repetiam a Ação. Depois, Situação e Ação ganharam tom direto e formal, com títulos de card que afirmam algo,
  sem dramatização nem coloquialismos. Em Resultados, um parágrafo "Resultado esperado … Para medir, eu
  acompanharia …" (expectativa, sem números), amarrado ao problema do case. Não entra na CCR (tem métricas da Try) nem no Junto
  (decisão de Louise). Registro e perguntas pendentes em `_internal/Pente-fino-cases-2026-12-17.md`.

- **Limpeza (19/12):** Bauducco, Genial e Fabi saíram de `cases-data.js` e `cases-data.en.js`. Não têm mais rota: `?case=bauducco`
  mostra "projeto não encontrado". Voltam ao arquivo só quando forem publicados (os textos estão no histórico do Git). Saíram também
  `cover-scroll.js`, `other-projects.js`, `ORDER`, `getCoverImage`/`getCoverType`, os ícones `arrow-back.svg` e `arrow-up-right.svg`
  e as imagens `placeholderimage-*.png` (com a exclusão delas em `deploy.sh` e `preview.sh`).
- **Fotos originais da splash (19/12):** `splashscreen-photo-*.png` saíram do repositório (ficam só no computador de Louise, fora desta
  pasta) e entraram no `.gitignore`. O site usa as versões em `uploads/imagens/splash-*.webp`. A exclusão em `deploy.sh` e `preview.sh`
  continua, como proteção.

## 5. Pendências

- Blocos de destaque que Louise vai desenhar no Figma (hoje só com cores/tipografia novas):
  CONAR — sitemap, matriz e cards de decisão, apresentação progressiva, galeria de componentes;
  CCR — fluxo de validação em etapas e comparação; Junto — jornada solicitação/análise;
  AGF+ e CCR — métricas de resultado; nota em itálico no fim de Resultados.
- Renomear no Figma os ícones com nome do Iconify (`akar-icons:arrow-right` → `icon/arrow-right`).
- Conectar o Netlify ao GitHub (deploy da `main` + prévias por branch).
- Limpar CSS antigo e aliases do LEGADO conforme os componentes forem redesenhados.
- `typography.css` só é carregado pela home e por Sobre, e quase todas as regras apontam para classes que não existem mais.
  Conferir na prévia se tirá-lo muda algo na home e em Sobre (ele também tem regras genéricas para `h1`–`h6` e `button`) e apagar.
- Logo da Bauducco fora da faixa de logos da home desde 10/12 (era imagem e a cor não batia com os outros). Louise vai enviar o
  SVG; quando chegar, voltar em `index.html` (símbolo `logo-bauducco` e um `<li>` por grupo `.proof__group`, são 4).
- Auditoria de 08/12 em `_internal/Auditoria-Figma-2026-12-08-rodada2.md`. Falta cobrir versão
  em inglês, hover e foco, animações, Safari e aparelho real (tablet usa o layout mobile, sem frame
  próprio; no card a imagem fica grande em 1024px de largura).
- Tracking do título do hero do case no mobile: −1,92 em 32px (−6%; no desktop é −3%). Sugerido
  −0,96; aguarda decisão de Louise (o token nasce no Figma).
- Se um vídeo voltar a um case, precisa de alternativa textual (`aria-label` ou legenda).
- Refazer a checagem básica de acessibilidade (teclado, foco visível com o accent, tabs, leitor de tela)
  no site redesenhado; a de 30/10 era da interface antiga e foi descartada.
- Zoom do AGF+: funciona nos testes; Louise relatou comportamento estranho na prévia, ainda sem
  descrição do problema.

## 6. Como conferir

- Antes de dizer que algo está pronto: rodar a página (prévia ou servidor local) e olhar
  desktop e mobile; comparar com o frame correspondente no Figma.
- Depois de gravar arquivos, conferir que o conteúdo novo está de fato no disco.
- Commits em português, descrevendo o que mudou e por quê.

## 7. Notas privadas (`_internal/`, fora do Git)

- `Regras-editoriais.md`: pessoas e créditos, textos, referências.
- `Auditoria-Figma-2026-12-08-rodada2.md`: última auditoria site × Figma.
- `Zoom-Hero.md`: regras da lupa do hero. `AGF-Revisao-Autoria.md`, `Posicionamento-2026-11-03.md` e
  `Potence-Contexto.md`: fontes e decisões de conteúdo.
- Notas antigas (paleta, styleguide, estrutura de cases, barra de contato, to-do) foram apagadas em
  09/12: o Figma, o `tokens.css` e este arquivo as substituem. Em conflito com o Figma, vale o Figma.
