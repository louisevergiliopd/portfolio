// Single source of truth for all case content — imported by Case.dc.html and Index.dc.html.
if (!window.CASES_DATA) {
var ORDER = ["agf", "conar", "junto", "potence", "minhaxbz", "ccr", "bauducco", "allie", "genial", "fabi"];

var CASES = {
    minhaxbz: {
      cardImageSrcSet: "./uploads/imagens/minhaxbz-thumbcard-4f852fca28-768.webp 768w, ./uploads/imagens/minhaxbz-thumbcard-4f852fca28-1536.webp 1536w, ./uploads/imagens/minhaxbz-thumbcard-4f852fca28-2688.webp 2688w",
      cardImage: "./uploads/imagens/minhaxbz-thumbcard-4f852fca28-2688.webp",
  "title": "Minha XBZ",
  "cardDescription": "Redesenho de plataforma B2B para desktop e mobile, com arquitetura da informação, perfis de acesso e fluxos de catálogo, pedidos, pagamentos e retirada.",
  "subtitle": "Projeto freelance · Plataforma B2B · Desktop e mobile",
  "cardAreas": ["Perfis e permissões", "Operações B2B em volume", "Design System"],
      cardSummary: {"problem": "Plataforma B2B white label legada, orientada a tabelas, com filtros sem hierarquia e pouca orientação para a ação. Era usada por cliente PJ, usuários internos, representantes, operação XBZ e motoristas.", "need": "Mostrar a cada perfil só o que ele pode ver e fazer (preços, saldos, cadastro de usuários), agilizar quem gerencia muitos pedidos e dar segurança à retirada da mercadoria.", "solution": "Mapeei permissões por perfil e capacidade e desenhei a jornada do catálogo ao acompanhamento: estoque já na listagem, seleção múltipla e ações em massa, retirada por cenário. A base foi uma biblioteca open source adaptada, com mais de 40 componentes documentados."},
      heroYear: "2025",
      aberturaImageUrl: "./uploads/imagens/minhaxbz-hero-desktop-a186a2a88b-3840.webp",
      aberturaImageSrcSet: "./uploads/imagens/minhaxbz-hero-desktop-a186a2a88b-768.webp 768w, ./uploads/imagens/minhaxbz-hero-desktop-a186a2a88b-1536.webp 1536w, ./uploads/imagens/minhaxbz-hero-desktop-a186a2a88b-2688.webp 2688w, ./uploads/imagens/minhaxbz-hero-desktop-a186a2a88b-3840.webp 3840w",
      aberturaImageWidth: 3840,
      aberturaImageHeight: 2160,
  "situacao": [
    "A Minha XBZ era uma plataforma B2B voltada a clientes recorrentes, já familiarizados com o catálogo e a forma de trabalho da XBZ. Seu papel era apoiar a rotina de pedidos, pagamentos e retirada dos produtos.",
    "A experiência precisava contemplar o acesso após aprovação do cadastro, o gerenciamento dos dados disponíveis para cada usuário e as modalidades de retirada própria, por terceiros e por transportadora.",
    "Nesse projeto freelance, trabalhei no redesenho da plataforma para desktop e mobile, articulando arquitetura da informação, fluxos, interfaces e componentes."
  ],
  "tarefa": [
    "Estruturar a navegação e os fluxos da plataforma considerando os diferentes perfis de acesso, suas permissões e as alternativas de retirada. Traduzir essa organização em interfaces e componentes para desktop e mobile."
  ],
  "actions": [
    {
      "title": "Arquitetura da informação",
      "text": "Estruturei a organização das áreas e os caminhos entre catálogo, pedidos, pagamentos e retirada. O objetivo era oferecer uma navegação relacionada às tarefas de compra e às necessidades de acompanhamento da operação."
    },
    {
      "title": "Gerenciamento de usuários e permissões",
      "text": "Desenhei a área de gerenciamento de usuários, na qual era possível definir quais dados cada pessoa poderia acessar. Essa configuração permitia diferenciar o acesso às informações conforme as responsabilidades de cada usuário, atendendo às necessidades de controle da empresa cliente."
    },
    {
      "title": "Solicitação de cadastro e acesso",
      "text": "Desenhei o fluxo até o envio da solicitação de cadastro. O acompanhamento da aprovação ocorria por e-mail. Caso a pessoa tentasse entrar antes da aprovação, a plataforma apresentava uma tela informando que o cadastro ainda estava em análise.\n\nEssa mensagem explicava por que o acesso ainda não estava disponível, mantendo a comunicação do estado do cadastro no momento da tentativa de login."
    },
    {
      "title": "Catálogo, pedidos e pagamentos",
      "text": "Desenhei os fluxos de consulta ao catálogo, pedidos e pagamentos, relacionando essas áreas na experiência B2B. A proposta busca dar continuidade às tarefas do comprador e organizar os pontos de interação com a operação."
    },
    {
      "title": "Modalidades de retirada",
      "text": "Estruturei os caminhos de retirada própria, por terceiros e por transportadora. A diferenciação entre essas modalidades busca orientar a escolha do usuário e representar as alternativas de retirada na jornada do pedido."
    },
    {
      "title": "Interfaces e componentes",
      "text": "Desenhei interfaces e componentes para desktop e mobile, considerando a apresentação das informações e das ações em diferentes tamanhos de tela. O trabalho traduz a estrutura e os fluxos em referências visuais para a experiência da plataforma."
    }
  ],
  "highlightBlocks": [
    {
      "placeholderLabel": "Imagem em breve — Gerenciamento de acesso por usuário",
      "eyebrow": "Gerenciamento de acesso por usuário",
      "title": "Gerenciamento de acesso por usuário",
      "text": "Além de organizar catálogo, pedidos, pagamentos e retirada, o redesenho contemplou o controle de acesso às informações da plataforma.\n\nNa área de gerenciamento de usuários, desenhei a configuração dos dados que cada pessoa poderia acessar. Para a empresa cliente, essa definição apoiava a distribuição de acesso conforme as responsabilidades de cada usuário. Para quem utilizava a plataforma, delimitava as informações disponíveis em seu contexto de trabalho."
    },
    {
      "placeholderLabel": "Imagem em breve — Da compra à retirada",
      "eyebrow": "Da compra à retirada",
      "title": "Da compra à retirada",
      "text": "O escopo reuniu catálogo, pedidos, pagamentos e modalidades de retirada. Desenhei esses fluxos considerando a continuidade da jornada e as alternativas de retirada própria, por terceiros e por transportadora.\n\nA contribuição está na estruturação dessas possibilidades e em sua tradução para interfaces desktop e mobile, oferecendo uma referência de design para as tarefas de compra e retirada."
    }
  ],
  "resultadoPara": [
    "O trabalho de design reuniu arquitetura da informação, fluxos, interfaces e componentes para desktop e mobile, contemplando diferentes perfis de acesso e as etapas de catálogo, pedidos, pagamentos e retirada.",
    "A evidência disponível sustenta esse escopo de contribuição, registrado no relato profissional e no Perfil-base. O valor da proposta está em organizar as tarefas dos usuários e representar as necessidades de acesso e retirada da operação. Não há confirmação de implementação do redesenho nem resultados de uso medidos."
  ],
  "tags": "Arquitetura da informação · Fluxos de usuário · Design de interface"
},
    agf: {
      cardImageSrcSet: "./uploads/imagens/agf-thumbcard-feb0d0c420-768.webp 768w, ./uploads/imagens/agf-thumbcard-feb0d0c420-1536.webp 1536w, ./uploads/imagens/agf-thumbcard-feb0d0c420-2688.webp 2688w",
      navigationTopics: [{ id: "destaque-1", label: "Identidade visual", labelEn: "Visual identity" }],
      heroZoom: {
  "enabled": true,
  "scale": 3,
  "image": "./uploads/imagens/agf-hero-desktop-a388891b18-9600.webp"
},
      heroMobileImage: "./uploads/imagens/agf-hero-mobile-e9f30f62dc-1125.webp",
      heroMobileSrcSet: "./uploads/imagens/agf-hero-mobile-e9f30f62dc-375.webp 375w, ./uploads/imagens/agf-hero-mobile-e9f30f62dc-750.webp 750w, ./uploads/imagens/agf-hero-mobile-e9f30f62dc-1125.webp 1125w",
      cardAreas: ["Identidade visual", "Visualização de dados", "Componentes de interface"],
      cardSummary: {"problem": "Um app de investimentos focado em dividendos precisava de uma nova experiência para pessoas com diferentes níveis de conhecimento, com dados financeiros complexos e espaço para futuros produtos.", "need": "Tornar os dados financeiros legíveis para iniciantes e experientes, aplicar uma identidade própria e manter a consistência entre os fluxos.", "solution": "Desenvolvi paleta e tipografia com o time (incluindo dark mode), desenhei gráficos e hierarquia com acesso progressivo aos detalhes de cada ativo e criei interfaces e componentes para onboarding, carteira e renda, comunidade e ativos."},
      heroYear: "2023",
      title: "Ações Garantem o Futuro - AGF+",
  shortTitle: "AGF+", // nome curto: botão de próximo case
      aberturaImageUrl: "./uploads/imagens/agf-hero-desktop-a388891b18-3840.webp",
      aberturaImageSrcSet: "./uploads/imagens/agf-hero-desktop-a388891b18-768.webp 768w, ./uploads/imagens/agf-hero-desktop-a388891b18-1536.webp 1536w, ./uploads/imagens/agf-hero-desktop-a388891b18-2688.webp 2688w, ./uploads/imagens/agf-hero-desktop-a388891b18-3840.webp 3840w",
      aberturaImageWidth: 3840,
      aberturaImageHeight: 2125,
      cardImage: "./uploads/imagens/agf-thumbcard-feb0d0c420-2688.webp",
      cardDescription: "UI e identidade visual para o app de investimentos AGF+, com interfaces para onboarding, acompanhamento de carteira e renda, comunidade e consulta de ativos.",
      resultList: ["Desenvolvi a paleta e a tipografia em conjunto com o time e apliquei a identidade visual nas interfaces.", "Desenhei a apresentação visual dos dados financeiros, com hierarquia de informações e acesso progressivo aos detalhes, a partir das discussões com UX.", "Desenhei interfaces e componentes reutilizáveis para as jornadas do aplicativo, com decisões e revisões compartilhadas entre os fluxos do time."],
      subtitle: "Redesign de app de investimentos · Fintech",
      tags: "Design de interface · Arquitetura da informação · Bibliotecas de componentes",
      metrics: [],
      situacao: [
        "A AGF (Ações Garantem o Futuro) é um app de investimentos baseado na metodologia do investidor Luiz Barsi Filho, voltado a pessoas físicas que querem construir renda passiva via ações pagadoras de dividendos.",
        "O redesign teve como objetivo desenvolver uma nova experiência para o app, ressaltando seus diferenciais, estruturando-o para a integração de futuros produtos, aprimorando a usabilidade e impulsionando a democratização do acesso à renda passiva — independentemente da origem ou do nível de conhecimento do usuário.",
      ],
      tarefa: ["Desenvolver interfaces, componentes e a aplicação da identidade visual do aplicativo, em um time de três designers de UI trabalhando com UX. O escopo abrangia onboarding, carteira e renda, comunidade e consulta de ativos. A produção era dividida por fluxos, com decisões e revisões compartilhadas entre os designers."],
      actions: [
        { title: "Construção conjunta entre UX e UI", text: "Desenhei interfaces em um time de três designers de UI, com produção dividida por fluxos e decisões e revisões compartilhadas com UX. Cada designer contribuía também nas jornadas desenvolvidas pelos colegas.\n\nMinha atuação combinou desenho de interfaces, discussão de alternativas e revisão das soluções do time. Essa dinâmica permitia considerar as relações entre as jornadas e alinhar os padrões do aplicativo durante a construção." },
        { title: "Apresentação progressiva das informações", text: "Desenhei a hierarquia visual das informações de cada ativo: dados essenciais no primeiro nível e acesso progressivo aos detalhes na mesma tela. A solução foi discutida com UX e aplicada nas interfaces apresentadas no destaque abaixo." },
        { title: "Identidade visual aplicada", text: "Desenvolvi cores e tipografia em conjunto com o time e apliquei a identidade visual nas interfaces, incluindo dark mode e a paleta BESST. Após a aprovação do cliente, o time conferiu contraste e percepção de cores com base em um estudo gerado por plugin." },
        { title: "Visualização de dados complexos", text: "Desenhei gráficos e hierarquias visuais para apresentar dados financeiros de diferentes níveis de complexidade. As discussões com UX orientaram a organização das informações; nas interfaces, trabalhei contraste, agrupamento e destaque dos dados para apoiar sua leitura." },
        { title: "Onboarding, carteira e comunidade", text: "Onboarding guiado com captura de documento e definição de meta de renda; dashboard de renda e carteira com histórico e metas (Meta 2024 / Meta 2040); feed de comunidade com ranqueamento de conteúdo e filtros de segmentação por setor." },
      ],
      highlightBlocks: [
  {
    "eyebrow": "Identidade visual aplicada",
    "summary": "Da paleta aprovada à aplicação nas interfaces: conferência de contraste e percepção de cores, adaptação para dark mode e paleta BESST nas visualizações de dados.",
    "layout": "tabs",
    "tabs": [
      {
        "label": "Paleta e verificação",
        "heading": "Paleta aprovada e conferência das cores",
        "text": "Desenvolvi cores e tipografia em conjunto com o time e apliquei a identidade visual nas interfaces e na biblioteca de componentes do AGF. A linguagem visual buscava preservar o reconhecimento da marca e apoiar a leitura de informações financeiras por meio de gráficos, cards e ilustrações.\n\nDepois da aprovação da paleta pelo cliente, o time conferiu as combinações de contraste e diferentes percepções de cor com base em um estudo gerado por plugin. Essas verificações serviram para avaliar a paleta já aprovada e apoiar sua aplicação no produto.\n\nTrabalhei a paleta BESST e sua aplicação nas visualizações de dados do aplicativo. As cores aparecem na composição da carteira e nos gráficos associados à estratégia, mantendo relação com a linguagem visual do produto.",
        "images": [
          {
            "label": "Paleta aprovada, cores BESST e verificação de contraste",
            "src": "./uploads/imagens/agf-paleta-desktop-db53a84dc9-3840.webp",
            "srcSet": "./uploads/imagens/agf-paleta-desktop-db53a84dc9-768.webp 768w, ./uploads/imagens/agf-paleta-desktop-db53a84dc9-1536.webp 1536w, ./uploads/imagens/agf-paleta-desktop-db53a84dc9-2688.webp 2688w, ./uploads/imagens/agf-paleta-desktop-db53a84dc9-3840.webp 3840w",
            "width": 3840,
            "height": 1737,
            "full": "./uploads/imagens/agf-paleta-desktop-db53a84dc9-3840.webp",
            "original": "agf-destaque1-paletaeverificação-desktop.png",
            "mobileImage": "./uploads/imagens/agf-paleta-mobile-2a3b2f7876-1125.webp",
            "mobileSrcSet": "./uploads/imagens/agf-paleta-mobile-2a3b2f7876-375.webp 375w, ./uploads/imagens/agf-paleta-mobile-2a3b2f7876-750.webp 750w, ./uploads/imagens/agf-paleta-mobile-2a3b2f7876-1125.webp 1125w"
          }
        ]
      },
      {
        "label": "Dark mode",
        "heading": "Adaptação para fundos escuros",
        "text": "Trabalhei a aplicação da identidade visual em dark mode em conjunto com o time, adaptando fundos, superfícies, textos e componentes para a interface escura. O estudo integra a mesma biblioteca de fundamentos e componentes da versão clara.",
        "images": [
          {
            "label": "Identidade visual em light e dark mode",
            "src": "./uploads/imagens/agf-darkmode-desktop-66fd852121-3840.webp",
            "srcSet": "./uploads/imagens/agf-darkmode-desktop-66fd852121-768.webp 768w, ./uploads/imagens/agf-darkmode-desktop-66fd852121-1536.webp 1536w, ./uploads/imagens/agf-darkmode-desktop-66fd852121-2688.webp 2688w, ./uploads/imagens/agf-darkmode-desktop-66fd852121-3840.webp 3840w",
            "width": 3840,
            "height": 2160,
            "full": "./uploads/imagens/agf-darkmode-desktop-66fd852121-3840.webp",
            "original": "agf-destaque1-darkmode-desktop.png",
            "mobileImage": "./uploads/imagens/agf-darkmode-mobile-9823f62ab1-1125.webp",
            "mobileSrcSet": "./uploads/imagens/agf-darkmode-mobile-9823f62ab1-375.webp 375w, ./uploads/imagens/agf-darkmode-mobile-9823f62ab1-750.webp 750w, ./uploads/imagens/agf-darkmode-mobile-9823f62ab1-1125.webp 1125w"
          }
        ]
      }
    ]
  },
  {
    "eyebrow": "Apresentação progressiva das informações",
    "text": "Desenhei as interfaces de consulta de ativos, organizando visualmente os dados essenciais no primeiro nível e o acesso progressivo aos detalhes na mesma tela. A estrutura e os comportamentos foram discutidos com UX; minha atuação incluiu o desenho da hierarquia visual, dos componentes e dos estados apresentados nessa jornada.",
    "layout": "full",
    "images": [
      {
        "label": "Apresentação progressiva das informações de ativos",
        "src": "./uploads/imagens/agf-progressiva-desktop-bcedc812fa-3840.webp",
        "srcSet": "./uploads/imagens/agf-progressiva-desktop-bcedc812fa-768.webp 768w, ./uploads/imagens/agf-progressiva-desktop-bcedc812fa-1536.webp 1536w, ./uploads/imagens/agf-progressiva-desktop-bcedc812fa-2688.webp 2688w, ./uploads/imagens/agf-progressiva-desktop-bcedc812fa-3840.webp 3840w",
        "width": 3840,
        "height": 2160,
        "full": "./uploads/imagens/agf-progressiva-desktop-bcedc812fa-3840.webp",
        "original": "agf-destaque2-apresentaçãoprogressiva-desktop.png",
        "mobileImage": "./uploads/imagens/agf-progressiva-mobile-50eb6d4a0e-1125.webp",
        "mobileSrcSet": "./uploads/imagens/agf-progressiva-mobile-50eb6d4a0e-375.webp 375w, ./uploads/imagens/agf-progressiva-mobile-50eb6d4a0e-750.webp 750w, ./uploads/imagens/agf-progressiva-mobile-50eb6d4a0e-1125.webp 1125w"
      }
    ]
  }
],
      imageLabel: "Telas do projeto — AGF+",
      resultadoPara: ["Desenvolvi interfaces e componentes para o novo aplicativo e trabalhei a identidade visual em conjunto com o time. As entregas abrangeram onboarding, carteira e renda, comunidade e consulta de ativos, com produção dividida entre três designers de UI e decisões e revisões compartilhadas com UX."],
      resultMetrics: [],
      note: "",
    },

    conar: {
      cardImageSrcSet: "./uploads/imagens/conar-thumbcard-c0a684cfad-768.webp 768w, ./uploads/imagens/conar-thumbcard-c0a684cfad-1536.webp 1536w, ./uploads/imagens/conar-thumbcard-c0a684cfad-2688.webp 2688w",
      architectureResearch: {"note": "Referências: GOV.UK — Understand users and their needs; MeasuringU — First Choice (2013/2017): em oito estudos de navegação sem busca, sucesso médio de 80% após a primeira escolha ideal, contra 14% após outra escolha; NN/g — Progressive Disclosure (2006), para aprofundamento do básico ao técnico. Fundamentação externa, sem resultados medidos no CONAR."},
      progressiveDisclosure: {
  "flows": [
    {
      "title": "Consulta de uma decisão — desktop",
      "text": "Da listagem com filtros aos dados e ao resumo de uma decisão, com acesso à decisão na íntegra. A proposta oferece uma entrada inicial e permite aprofundar a consulta conforme a necessidade, atendendo diferentes níveis de familiaridade com o assunto e estruturando o acesso ao acervo do CONAR.",
      "src": "./uploads/imagens/conar-decisoes-desktop-7b503774b4-2688.webp",
      "srcSet": "./uploads/imagens/conar-decisoes-desktop-7b503774b4-768.webp 768w, ./uploads/imagens/conar-decisoes-desktop-7b503774b4-1536.webp 1536w, ./uploads/imagens/conar-decisoes-desktop-7b503774b4-2688.webp 2688w, ./uploads/imagens/conar-decisoes-desktop-7b503774b4-3840.webp 3840w",
      "alt": "Três telas desktop: listagem de decisões com filtros, dados e resumo de uma decisão e decisão na íntegra.",
      "width": 7680,
      "height": 2441
    },
    {
      "title": "Estatísticas das decisões — mobile",
      "text": "Da visão anual ao detalhamento por ano e às informações adicionais organizadas por tema, como desfechos, perfil das queixas e características da publicidade. A proposta permite partir de uma visão geral e aprofundar a consulta sobre a atuação do CONAR.",
      "note": "Os números apresentados pertencem ao conteúdo das telas e não representam resultados do redesign.",
      "src": "./uploads/imagens/conar-estatisticas-mobile-b90b3a0c61-2688.webp",
      "srcSet": "./uploads/imagens/conar-estatisticas-mobile-b90b3a0c61-768.webp 768w, ./uploads/imagens/conar-estatisticas-mobile-b90b3a0c61-1536.webp 1536w, ./uploads/imagens/conar-estatisticas-mobile-b90b3a0c61-2688.webp 2688w, ./uploads/imagens/conar-estatisticas-mobile-b90b3a0c61-3840.webp 3840w",
      "alt": "Cinco telas mobile: visão anual, detalhamento do ano e informações adicionais sobre desfechos, perfil das queixas e características da publicidade.",
      "width": 7680,
      "height": 3420
    }
  ]
},
      navigationTopics: [{ id: "destaque-1", label: "Arquitetura da informação", labelEn: "Information architecture" }],
      "heroYear": "2026",
      "heroMobileImage": "./uploads/imagens/conar-hero-mobile-34dcecc526-1125.webp",
      "heroMobileSrcSet": "./uploads/imagens/conar-hero-mobile-34dcecc526-375.webp 375w, ./uploads/imagens/conar-hero-mobile-34dcecc526-750.webp 750w, ./uploads/imagens/conar-hero-mobile-34dcecc526-1125.webp 1125w",
      cardAreas: ["Definição do problema", "Arquitetura da informação", "Jornada de serviço"],
      cardSummary: {"problem": "O pedido era só modernizar o visual de um site com conteúdo institucional, normativo, educativo e de serviço para três tipos de público. A navegação não mostrava onde cada pessoa acharia o que precisava, e a reclamação dependia de um formulário extenso.", "need": "Organizar o conteúdo pelo que cada público precisa encontrar ou fazer e orientar quem quer registrar uma reclamação.", "solution": "Propus ampliar o escopo para um redesign estrutural: arquitetura por intenção de uso, jornada de queixas com triagem, etapas e ajuda contextual, e UI com componentes reutilizáveis. A proposta foi aprovada internamente sem alterações."},
      "title": "Conselho Nacional de Autorregulamentação Publicitária - CONAR",
  "shortTitle": "CONAR",
      "cardImage": "./uploads/imagens/conar-thumbcard-c0a684cfad-2688.webp",
      "subtitle": "Redesign de portal institucional · Regulação publicitária",
      tags: "Investigação e definição de problemas · Arquitetura da informação · Design de interface · IA aplicada ao design",
      "hasSituacaoVideo": false,
      "situacaoVideoUrl": "",
      "aberturaImageUrl": "./uploads/imagens/conar-hero-desktop-6a79e54424-3840.webp",
      "aberturaImageSrcSet": "./uploads/imagens/conar-hero-desktop-6a79e54424-768.webp 768w, ./uploads/imagens/conar-hero-desktop-6a79e54424-1536.webp 1536w, ./uploads/imagens/conar-hero-desktop-6a79e54424-2688.webp 2688w, ./uploads/imagens/conar-hero-desktop-6a79e54424-3840.webp 3840w",
      "aberturaImageWidth": 3840,
      "aberturaImageHeight": 2160,
      "highlightBlocks": [
        {
          "eyebrow": "Arquitetura da Informação",
          "summary": "Compare o sitemap anterior com a proposta de navegação por intenção de uso e conheça as decisões de arquitetura que orientaram a reorganização dos conteúdos e das jornadas do CONAR.",
          "text": "O pedido inicial era modernizar visualmente o site do CONAR. Antes de redefinir a arquitetura, realizei desk research interno e externo, análise de concorrentes, benchmarking e análise dos perfis de público. Identifiquei necessidades de organização e navegação que uma atualização visual, por si só, não resolveria e propus ampliar o redesign.\n\nOrganizei a arquitetura da informação considerando o que cada pessoa precisava encontrar ou fazer. A proposta distinguiu caminhos para conhecer o CONAR, consultar regras, acessar materiais de apoio, fazer uma reclamação e consultar decisões. Código reuniu a consulta normativa; Materiais ganhou uma entrada própria; Queixas passou a reunir o serviço e suas orientações; e Suporte concentrou contatos e relacionamento.\n\nPara o público, a intenção era oferecer caminhos relacionados aos seus objetivos. Para o CONAR, estruturar o acesso aos conteúdos institucionais, normativos, educativos e de serviço. O comparativo entre os sitemaps evidencia os agrupamentos e caminhos propostos.",
          "layout": "grid2",
          "images": [
            {
              "label": "Antes: Estrutura por áreas e acervos",
              "src": "./uploads/imagens/conar-sitemap01-bdfc34d126-3840.webp",
              "srcSet": "./uploads/imagens/conar-sitemap01-bdfc34d126-768.webp 768w, ./uploads/imagens/conar-sitemap01-bdfc34d126-1536.webp 1536w, ./uploads/imagens/conar-sitemap01-bdfc34d126-2688.webp 2688w, ./uploads/imagens/conar-sitemap01-bdfc34d126-3840.webp 3840w"
            },
            {
              "label": "Depois: Arquitetura por intenção",
              "src": "./uploads/imagens/conar-sitemap02-8bdfd00ec6-3840.webp",
              "srcSet": "./uploads/imagens/conar-sitemap02-8bdfd00ec6-768.webp 768w, ./uploads/imagens/conar-sitemap02-8bdfd00ec6-1536.webp 1536w, ./uploads/imagens/conar-sitemap02-8bdfd00ec6-2688.webp 2688w, ./uploads/imagens/conar-sitemap02-8bdfd00ec6-3840.webp 3840w"
            }
          ]
        },
        {
          "eyebrow": "Decisões de arquitetura",
          "title": "",
          "text": "As cinco decisões abaixo explicam como defini o papel de Queixas, Código, Materiais, Decisões e Suporte na nova arquitetura. Para cada uma, apresento o contexto identificado, a mudança proposta e o impacto esperado na navegação.",
          "layout": "text",
          "decisionLabels": {
            "context": "Contexto",
            "decision": "Decisão",
            "impact": "Impacto esperado"
          },
          "decisions": [
            {
              "category": "Serviço",
              "title": "Queixas virou jornada",
              "context": "No sitemap antigo, a reclamação aparecia principalmente como uma ação direta, conectada ao formulário.",
              "decision": "Transformar Queixas em uma seção com Faça uma reclamação, Entenda o processo, Onde atuamos, FAQ e Regimento.",
              "impact": "Orientar o usuário antes da ação principal e reduzir dúvidas sobre quando e como reclamar."
            },
            {
              "category": "Normativo",
              "title": "Código concentrou consulta normativa",
              "context": "Conteúdos de regra e orientação apareciam distribuídos entre Código, Legislação, Regimento, Súmulas, Provimentos, Rito Processual e Notas Técnicas.",
              "decision": "Reorganizar Código como área de consulta normativa, reunindo Código, Súmulas, Notas Técnicas e Legislação.",
              "impact": "Tornar a consulta de regras mais previsível e reduzir caminhos concorrentes."
            },
            {
              "category": "Material",
              "title": "Materiais ganhou ponto de entrada próprio",
              "context": "Guias, apresentações, vídeos, artigos, documentos e outros conteúdos de apoio apareciam espalhados entre áreas como Sobre o CONAR, Código e Referências.",
              "decision": "Criar Materiais como área própria para Guias, Apresentações e Conteúdos do CONAR.",
              "impact": "Melhorar a descoberta de conteúdos de apoio sem misturá-los com normas, notícias ou páginas institucionais."
            },
            {
              "category": "Acervo",
              "title": "Decisões: entrada pelo básico e aprofundamento técnico",
              "context": "Fazer uma reclamação e consultar casos, decisões ou estatísticas são intenções diferentes. A consulta também precisa atender pessoas com diferentes níveis de familiaridade com o assunto.",
              "decision": "Mantive a consulta a Decisões separada da ação de fazer uma reclamação e organizei a apresentação do conteúdo do básico ao técnico, oferecendo uma entrada inicial e caminhos de aprofundamento conforme a necessidade de consulta.",
              "impact": "Essa apresentação progressiva buscava atender quem precisava de informações iniciais e quem procurava conteúdo técnico. Para o CONAR, a proposta estruturava o acesso ao acervo considerando essas diferentes necessidades de consulta."
            },
            {
              "category": "Utilitário · Relacionamento",
              "title": "Suporte organizou relacionamento e utilitários",
              "context": "Links, contato, membros europeus, membros não europeus, CONARED e outros caminhos de relacionamento apareciam em áreas utilitárias ou dispersas.",
              "decision": "Agrupar contatos e relações institucionais em uma lógica de Suporte.",
              "impact": "Dar um caminho mais claro para usuários que precisam de contato, direcionamento ou informações de relacionamento institucional."
            }
          ]
        }
      ],
      "situacao": [
        "O site do CONAR reunia conteúdo institucional, normativo, educativo, editorial e de serviço para consumidores, anunciantes, agências, veículos, associados e imprensa. O pedido inicial era modernizar sua apresentação visual.",
        "Antes de redefinir a arquitetura, realizei desk research interno e externo, benchmarks e análise dos perfis de público. Identifiquei necessidades de organização e navegação que uma atualização visual, por si só, não resolveria e propus ampliar o redesign.",
        "O trabalho teve uma janela aproximada de três semanas. A investigação, o raciocínio estrutural, os fluxos e as interfaces evoluíram de forma articulada. A atualização da marca orientou a aplicação da identidade visual."
      ],
      "tarefa": [
        "Conduzir o redesign de ponta a ponta: investigar o contexto, redefinir a arquitetura da informação e a navegação, reorganizar conteúdos, redesenhar a jornada de queixas e entregar a UI final. Desenvolvi componentes reutilizáveis e alinhei seus comportamentos com Engenharia, registrando variações e estados nas próprias telas."
      ],
      "actions": [
        {
          "title": "Investigação e definição do problema",
          "text": "Analisei o conteúdo e a navegação do site, referências internas e externas e os perfis de público. Usei esse cruzamento para questionar o escopo inicial e propor uma arquitetura baseada no que cada pessoa precisava encontrar ou fazer."
        },
        {
          "title": "Arquitetura, UI e padrões reutilizáveis",
          "text": "Reorganizei hubs, páginas de detalhe, listas, conteúdo normativo e jornadas de serviço enquanto desenhava a interface. Criei componentes agnósticos ao conteúdo de uma página específica, com variações e estados nas telas, para apoiar manutenção e novas composições. Os comportamentos foram alinhados com Engenharia em reuniões."
        },
        {
          "title": "IA como apoio à análise e às alternativas",
          "text": "Usei o ChatGPT para apoiar pesquisa, síntese, organização de conteúdo, exploração de alternativas de arquitetura e microcopy. Confrontei as sugestões com o contexto e os perfis de público, contestei agrupamentos, defini os critérios e refinei as decisões que deram origem à proposta."
        },
        {
  "title": "Jornada de queixas: triagem, etapas e ajuda contextual",
  "text": "Redesenhei a jornada que antes concentrava o preenchimento em um formulário extenso. Organizei a entrada com uma triagem de três perguntas em uma única tela, direcionando a pessoa ao formulário pertinente. Distribuí o preenchimento em etapas e integrei materiais de apoio e ajuda contextual ao fluxo.\n\nPara o público, a proposta oferece orientação sobre como iniciar e preencher a reclamação. Para o CONAR, estrutura o encaminhamento e a coleta das informações necessárias ao serviço.",
  "researchNote": "Referência: NN/g — Progressive Disclosure e Onboarding Tutorials vs. Contextual Help. Apoio à organização em etapas e à ajuda contextual, sem resultado medido no CONAR."
},
        {
          "title": "Reclamação em destaque ao longo do site",
          "text": "A ação “Fazer reclamação” aparece em blocos recorrentes nas páginas institucionais e de suporte. No rodapé, recebe o mesmo peso visual de “Sobre” e “Decisões”, criando pontos de acesso à jornada em diferentes áreas do site."
        },
        {
  "title": "Navegação e leitura de conteúdos extensos",
  "text": "Na proposta de design, defini leitura por capítulos, índice lateral adaptado para um painel recolhível no mobile e barra de progresso, para apoiar a localização de trechos e a orientação no acervo normativo. Esses recursos ficaram fora do MVP.",
  "researchNote": "Referência: NN/g — Table of Contents, para acesso direto a seções de textos longos."
},
        {
          "title": "Organização das áreas de suporte e notícias",
          "text": "Na área de suporte, organizei os contatos em cards padronizados, com formulário integrado à página. Para notícias, estruturei a listagem por categoria e as páginas de detalhe."
        }
      ],
      "imageLabel": "Telas do projeto — CONAR",
      "gallery": {
  "overviewImage": "./uploads/imagens/conar-components-desktop-f9d0fbd0b5-3840.webp",
  "overviewSrcSet": "./uploads/imagens/conar-components-desktop-f9d0fbd0b5-768.webp 768w, ./uploads/imagens/conar-components-desktop-f9d0fbd0b5-1536.webp 1536w, ./uploads/imagens/conar-components-desktop-f9d0fbd0b5-2688.webp 2688w, ./uploads/imagens/conar-components-desktop-f9d0fbd0b5-3840.webp 3840w",
  "researchNote": "Referência: Figma — Measuring the value of design systems (2019): tarefas de design concluídas 34% mais rapidamente com um DS atualizado e adequado à tarefa.",
  "overviewCaption": "A interface combina headers para diferentes contextos, botões e campos com variações e estados. Criei componentes reutilizáveis, registrei seus estados nas telas e alinhei comportamentos com Engenharia para apoiar a manutenção e a composição de novas páginas.",
  "overviewAlt": "Componentes e variantes da interface do CONAR",
  "queixasConsolidado": {
    "desktopPrincipais": "https://res.cloudinary.com/yifv9ona/image/upload/v1784757859/Fluxo_queixas_desktop_-_principais_w5mk4u.png",
    "mobilePrincipais1": "https://res.cloudinary.com/yifv9ona/image/upload/v1784756535/Fluxo_queixas_mobile_-_principais_1_e5uduk.png",
    "mobilePrincipais2": "https://res.cloudinary.com/yifv9ona/image/upload/v1784756536/Fluxo_queixas_mobile_-_principais_2_xfoevw.png"
  },
  "block5Headers": [
    {
      "name": "Header Primário",
      "note": "exclusivo home",
      "desktop": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746925/Header_Prima%CC%81rio_-_Desktop_r0jb6b.png",
      "mobile": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746926/Header_Prima%CC%81rio_-_Mobile_w2slt3.png"
    },
    {
      "name": "Header Secundário",
      "note": "páginas internas",
      "desktop": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746926/Header_Secunda%CC%81rio_-_Desktop_wisvl0.png",
      "mobile": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746927/Header_Secunda%CC%81rio_-_Mobile_wftk4l.png"
    },
    {
      "name": "Header Especial",
      "note": "páginas de serviço",
      "desktop": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746925/Header_Especial_-_Desktop_exhwit.png",
      "mobile": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746925/Header_Especial_-_Mobile_of2wqa.png"
    }
  ],
  "headersCaption": "Três headers construídos para contextos distintos — home, páginas internas e páginas de serviço — mantendo a mesma base de identidade visual.",
  "buttonsImg": "https://res.cloudinary.com/yifv9ona/image/upload/v1784747377/ButtonsExamples_empyao.png",
  "buttonsCaption": "Variantes primary, secondary, ghost e outline, com opção de ícone à esquerda/direita, tamanho medium (mobile)/large (desktop) e estado default/disabled. Componente construído com properties do tipo boolean, text, instance swap e variants.",
  "inputs": [
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747876/Desktop_-_Active_zik07f.png",
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747877/Desktop_-_Helper-Inactive_gzxnfk.png",
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747877/Mobile_-_Active_fpe4n7.png",
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747878/Mobile_-_Inactive_crssc2.png"
  ],
  "inputsCaption": "Estados de campo com helper contextual — ativo (com orientação visível) e inativo — o mesmo padrão usado nos helpers da jornada de Queixas (ex.: instrução do modo\"meio de comunicação\").",
  "block6CapituloDesktop": "https://res.cloudinary.com/yifv9ona/image/upload/v1784763635/Fluxo_capitulo_1_sgl9hu.png",
  "block6CapituloCaption": "Barra de progresso azul no topo da página, logo abaixo do título do capítulo, indicando o avanço da leitura.",
  "block6Capitulo01Mobile": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746891/Mobile_-_Capi%CC%81tulo_01_oaiskp.png",
  "block6IndiceMobile": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746891/Mobile_-_I%CC%81ndice_osrjkm.png",
  "block6IndiceCaption": "Navegação lateral de capítulos e anexos adaptada para drawer no mobile.",
  "overviewMobileImage": "./uploads/imagens/conar-components-mobile-1fb13706ad-1125.webp",
  "overviewMobileSrcSet": "./uploads/imagens/conar-components-mobile-1fb13706ad-375.webp 375w, ./uploads/imagens/conar-components-mobile-1fb13706ad-750.webp 750w, ./uploads/imagens/conar-components-mobile-1fb13706ad-1125.webp 1125w",
  "overviewWidth": 3840,
  "overviewHeight": 2160
},
      "resultadoPara": [
        "Entreguei a proposta de arquitetura orientada por intenção de uso, a jornada de queixas em etapas e a UI final em cerca de três semanas. A proposta foi aprovada internamente sem solicitação de alterações e encaminhada ao cliente. O case apresenta minha proposta de design; durante a implementação, a equipe ajustou partes da arquitetura e dos fluxos ao prazo de desenvolvimento."
      ],
      "resultList": [
  "Investiguei o contexto e propus uma mudança estrutural além da atualização visual inicialmente solicitada.",
  "Reorganizei conteúdos normativos, institucionais, materiais de apoio e caminhos de serviço por intenção de uso.",
  "Redesenhei a jornada de queixas com triagem, etapas e ajuda contextual.",
  "Propus um leitor de textos longos com capítulos, índice e progresso, adaptado para mobile; ficou fora do MVP.",
  "Criei componentes reutilizáveis para facilitar a manutenção e a composição de novas páginas, com variações e estados registrados nas telas."
],
      "note": "",
      "cardDescription": "Do pedido de atualização visual à redefinição da arquitetura: investigação, jornada de queixas guiada e UI com padrões reutilizáveis para conteúdo complexo."
    },

    junto: {
      cardImageSrcSet: "./uploads/imagens/juntoseguros-thumbcard-16bf833319-768.webp 768w, ./uploads/imagens/juntoseguros-thumbcard-16bf833319-1536.webp 1536w, ./uploads/imagens/juntoseguros-thumbcard-16bf833319-2688.webp 2688w",
      heroMobileSrcSet: "./uploads/imagens/juntoseguros-hero-mobile-7d0532f436-375.webp 375w, ./uploads/imagens/juntoseguros-hero-mobile-7d0532f436-750.webp 750w, ./uploads/imagens/juntoseguros-hero-mobile-7d0532f436-1125.webp 1125w",
      heroMobileImage: "./uploads/imagens/juntoseguros-hero-mobile-7d0532f436-1125.webp",
      "navigationTopics": [
        {
          "id": "destaque-1",
          "label": "Ação e feedback",
          "labelEn": "Action and feedback"
        }
      ],
      "journeyHighlight": {
  "title": "Padrão de ação e feedback entre funcionalidades",
  "intro": "Criei no design de interface um padrão recorrente: ações à esquerda; ajuda, status e orientações à direita. Apliquei essa organização em cotação, apólices e endossos. A cotação mostra o padrão no preenchimento em etapas, organizado com UX; o acompanhamento da análise mostra sua aplicação aos status e às orientações do processo.",
  "requestLabel": "Solicitar uma cotação",
  "analysisLabel": "Padrão de ação e feedback",
  "requestTitle": "De um formulário extenso a uma jornada em etapas",
  "requestIntro": "O fluxo original concentrava as informações da cotação em um formulário único e extenso. Em conjunto com UX, organizamos o preenchimento em etapas e a ajuda ao longo do percurso. Desenhei as interfaces aplicando o padrão de ação e feedback que criei para a plataforma.",
  "requestPoints": [
    {
      "title": "Preenchimento em etapas",
      "text": "As informações exigidas para a cotação foram distribuídas ao longo de uma sequência, permitindo apresentar os campos conforme o avanço no fluxo."
    },
    {
      "title": "Ajuda no contexto da tarefa",
      "text": "Explicações de termos técnicos, como “tomador”, aparecem no momento do preenchimento, sem exigir que o usuário saia da jornada para buscar orientação."
    },
    {
      "title": "Ação e feedback no mesmo padrão",
      "text": "Concentrei as ações na coluna esquerda e a ajuda e as orientações na direita, mantendo a posição de cada tipo de informação ao longo das telas."
    }
  ],
  "requestImage": "./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-3840.webp",
  "requestSrcSet": "./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-768.webp 768w, ./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-1536.webp 1536w, ./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-2688.webp 2688w, ./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-3840.webp 3840w",
  "requestAlt": "Telas da jornada de cotação da Junto Seguros, com preenchimento em etapas e ajuda contextual.",
  "analysisResearchNote": "Referência: NN/g — Consistency and Standards. Apoio qualitativo à consistência de padrões e posições entre telas. A pesquisa não mede os efeitos desse padrão na Junto Seguros.",
  "analysisTitle": "Uma referência comum para agir e acompanhar",
  "analysisIntro": "Criei o padrão de ação e feedback considerando a densidade e a linguagem técnica do conteúdo da Junto Seguros. Mesmo organizado em etapas com UX, o preenchimento da cotação continuava exigindo várias informações. Mantive as ações à esquerda e a ajuda, os status e as orientações à direita para oferecer uma referência estável de onde agir e onde consultar apoio.\n\nApliquei essa organização também em apólices e endossos. A intenção era que, ao revisar, editar ou acompanhar uma solicitação, o usuário pudesse reconhecer onde encontrar cada tipo de informação, preservando familiaridade entre tarefas.",
  "analysisPoints": [
    {
      "title": "Posições recorrentes para o usuário",
      "text": "As ações ficam à esquerda; a ajuda, os status e as orientações, à direita. Essa repetição oferece uma referência de localização entre funcionalidades, com conteúdos adequados a cada tarefa."
    },
    {
      "title": "O padrão no acompanhamento da análise",
      "text": "Trabalhei com UX na definição dessa experiência e desenhei os estados visuais do acompanhamento da cotação. As etapas e os status apresentam o andamento da análise, com orientações correspondentes a cada situação."
    },
    {
      "title": "Referência para a organização",
      "text": "A estrutura comum pode orientar a coerência entre funcionalidades e os ajustes de interface. Após a entrega da proposta de redesign, permaneci como única designer alocada durante a implementação, acompanhando ajustes e articulando cliente e agência."
    }
  ],
  "analysisImage": "./uploads/imagens/juntoseguros-analise-desktop-098fd93198-3840.webp",
  "analysisSrcSet": "./uploads/imagens/juntoseguros-analise-desktop-098fd93198-768.webp 768w, ./uploads/imagens/juntoseguros-analise-desktop-098fd93198-1536.webp 1536w, ./uploads/imagens/juntoseguros-analise-desktop-098fd93198-2688.webp 2688w, ./uploads/imagens/juntoseguros-analise-desktop-098fd93198-3840.webp 3840w",
  "analysisAlt": "Interfaces de cotação, apólice e endosso, com ações à esquerda e orientações e status à direita.",
  "requestMobileImage": "./uploads/imagens/juntoseguros-solicitacao-mobile-96fdf3c9d5-1125.webp",
  "requestMobileSrcSet": "./uploads/imagens/juntoseguros-solicitacao-mobile-96fdf3c9d5-375.webp 375w, ./uploads/imagens/juntoseguros-solicitacao-mobile-96fdf3c9d5-750.webp 750w, ./uploads/imagens/juntoseguros-solicitacao-mobile-96fdf3c9d5-1125.webp 1125w",
  "analysisMobileImage": "./uploads/imagens/juntoseguros-analise-mobile-b406691207-1125.webp",
  "analysisMobileSrcSet": "./uploads/imagens/juntoseguros-analise-mobile-b406691207-375.webp 375w, ./uploads/imagens/juntoseguros-analise-mobile-b406691207-750.webp 750w, ./uploads/imagens/juntoseguros-analise-mobile-b406691207-1125.webp 1125w",
  "analysisWidth": 3840,
  "analysisHeight": 1220
},
      cardAreas: ["Padrões de interação", "Fluxos complexos", "Acompanhamento da implementação"],
      cardSummary: {"problem": "Plataforma de seguro garantia B2B com informações contratuais densas, termos técnicos e processos com muitos estados (cotação, análise, emissão, endossos).", "need": "Orientar o preenchimento, comunicar em que etapa cada processo está e manter a coerência entre funcionalidades.", "solution": "Com UX, reorganizei a cotação em etapas com ajuda contextual e desenhei os estados de acompanhamento, apólices, endossos e dashboard. Criei um padrão de ação e feedback (ações à esquerda; ajuda e status à direita) para que o usuário reconhecesse, em todas as funcionalidades, onde agir e onde consultar apoio."},
      heroYear: "2024",
      "title": "Junto Seguros",
      "cardImage": "./uploads/imagens/juntoseguros-thumbcard-16bf833319-2688.webp",
      "subtitle": "Plataforma de seguro garantia B2B · Insurtech",
      tags: "Design de interface · Design de interação · Acompanhamento da implementação",
      "aberturaImageUrl": "./uploads/imagens/juntoseguros-hero-desktop-bbc3b1fb2e-3840.webp",
      "aberturaImageSrcSet": "./uploads/imagens/juntoseguros-hero-desktop-bbc3b1fb2e-768.webp 768w, ./uploads/imagens/juntoseguros-hero-desktop-bbc3b1fb2e-1536.webp 1536w, ./uploads/imagens/juntoseguros-hero-desktop-bbc3b1fb2e-2688.webp 2688w, ./uploads/imagens/juntoseguros-hero-desktop-bbc3b1fb2e-3840.webp 3840w",
      "aberturaImageWidth": 3840,
      "aberturaImageHeight": 2160,
      "imageBlocks": [],
      "highlightBlocks": [],
      "situacao": [
        "A Junto Seguros é especializada em seguro garantia B2B. A plataforma atende profissionais que precisam cotar, acompanhar análises, gerenciar apólices e solicitar endossos, lidando com informações contratuais e terminologia técnica.",
        "A Try foi contratada para redesenhar a jornada na plataforma. O desafio era organizar informações densas, orientar o preenchimento e comunicar os diferentes estados dos processos de cotação, análise e emissão."
      ],
      "tarefa": [
        "Desenvolver o design de interface e apoiar as decisões de UX, colaborando com UX na organização das jornadas da plataforma. Após a entrega da proposta de redesign pela Try, continuar como única designer alocada durante a implementação, acompanhando ajustes de UX/UI e articulando demandas e decisões entre cliente e agência."
      ],
      "actions": [
  {
    "title": "Tour guiado para apresentar a plataforma",
    "text": "Desenhei as interfaces do tour guiado, com tooltips e overlays associados às funcionalidades, para oferecer ao usuário uma introdução aos recursos e aos pontos-chave da plataforma na primeira utilização."
  },
  {
    "title": "Ajuda contextual no preenchimento",
    "text": "Desenhei a ajuda contextual ao longo do preenchimento, com explicações de termos técnicos, como “tomador”, disponíveis no ponto da tarefa. Assim, o usuário pode consultar o significado durante a cotação, sem sair da jornada para buscar essa orientação."
  },
  {
    "title": "Padrão de ação e feedback entre funcionalidades",
    "text": "Criei e apliquei no design de interface um padrão de ação e feedback: ações à esquerda; ajuda, status e orientações à direita. Em cotação, apólices e endossos, essa organização oferece posições recorrentes para o usuário reconhecer onde agir e onde consultar informações de apoio. Para a organização, estabelece uma referência comum que pode orientar a coerência entre funcionalidades e os ajustes de interface."
  },
  {
    "title": "Cotação organizada em etapas",
    "text": "Em conjunto com UX, reorganizamos o formulário extenso de cotação em uma jornada de etapas. Desenhei as interfaces de preenchimento e ajuda contextual, aplicando o padrão de ação e feedback que criei para a plataforma. A sequência distribui a entrada de dados ao longo do percurso, apresentando os campos e as orientações de cada etapa para apoiar a solicitação de cotação."
  },
  {
    "title": "Acompanhamento da análise da cotação",
    "text": "Trabalhei com UX na definição da experiência de acompanhamento e desenhei os diferentes estados do painel, com etapas da análise, status e orientações correspondentes a cada situação. A interface reúne informações para o usuário consultar o andamento e identificar a próxima ação quando houver."
  },
  {
    "title": "Informações e documentação da apólice",
    "text": "Organizei os dados da apólice — tomador, reclamante, modalidade, cobertura, vigência e valores — em uma interface com status do processo e acesso à documentação. Essa organização reúne informações contratuais relacionadas para consulta pelo usuário."
  },
  {
    "title": "Gerenciamento de endossos",
    "text": "Desenhei a interface de gerenciamento de endossos, com listagem consolidada, status de cada solicitação e acompanhamento das etapas de análise e emissão. Essa organização permite distinguir as solicitações e consultar seu andamento, apoiando a gestão dos endossos pelo usuário."
  },
  {
    "title": "Dashboard — visão geral da conta",
    "text": "Desenhei o dashboard com os principais números e status da conta, incluindo estados vazios e preenchidos. A interface reúne uma visão geral da conta para o usuário, contemplando o início do uso e o acompanhamento de cotações e apólices em andamento."
  },
  {
    "title": "Continuidade durante a implementação",
    "text": "Após a entrega da proposta de redesign pela Try, permaneci como única designer alocada para acompanhar a implementação. Resolvi ajustes de UX/UI, como o Dashboard, revisei a aplicação dos padrões visuais aprovados e articulei demandas e decisões entre Junto Seguros e agência. Esse acompanhamento deu continuidade ao trabalho de design durante o desenvolvimento, com foco em preservar a intenção das interações e a coerência entre as interfaces."
  }
],
      "imageLabel": "",
      "resultadoPara": [
  "Desenvolvi interfaces para cotação, acompanhamento da análise, apólices e endossos, apoiando as decisões de UX e colaborando com UX na organização das jornadas. Criei um padrão de ação e feedback entre funcionalidades, com posições recorrentes para ações, ajuda, status e orientações. Após a entrega da proposta de redesign, permaneci como única designer alocada durante a implementação, acompanhando ajustes — incluindo o dashboard — e articulando cliente e agência para preservar a intenção das interações."
],
      "resultList": [
  "Referência comum entre funcionalidades: apliquei o padrão de ação e feedback em cotação, apólices e endossos, oferecendo ao usuário posições recorrentes e à organização uma referência para a coerência das interfaces.",
  "Preenchimento e acompanhamento estruturados: desenhei interfaces com etapas, ajuda contextual e estados de acompanhamento, em colaboração com UX, para apresentar as informações necessárias em cada momento da jornada.",
  "Continuidade entre design e implementação: acompanhei o desenvolvimento e os ajustes de UX/UI, articulando demandas e decisões entre Junto Seguros e Try."
],
      "note": "Projeto realizado via Try, com continuidade na alocação junto à Junto Seguros durante a implementação. A plataforma está em operação.",
      "cardDescription": "Redesign de uma plataforma de seguro garantia B2B: interfaces e decisões conjuntas com UX para cotação, apólices e endossos, com continuidade no acompanhamento da implementação a pedido do cliente."
    },

    potence: {
      cardImageSrcSet: "./uploads/imagens/potence-thumbcard-daf66444e0-768.webp 768w, ./uploads/imagens/potence-thumbcard-daf66444e0-1536.webp 1536w, ./uploads/imagens/potence-thumbcard-daf66444e0-2688.webp 2688w",
      navigationTopics: [{ id: "destaque-1", label: "Solicitação de orçamento", labelEn: "Quote request" }],
      heroMobileSrcSet: "./uploads/imagens/potence-hero-mobile-1f4dc851de-375.webp 375w, ./uploads/imagens/potence-hero-mobile-1f4dc851de-750.webp 750w, ./uploads/imagens/potence-hero-mobile-1f4dc851de-1125.webp 1125w",
      heroMobileImage: "./uploads/imagens/potence-hero-mobile-1f4dc851de-1125.webp",
      aberturaImageHeight: 2160,
      aberturaImageWidth: 3840,
      aberturaImageSrcSet: "./uploads/imagens/potence-hero-desktop-4172862229-768.webp 768w, ./uploads/imagens/potence-hero-desktop-4172862229-1536.webp 1536w, ./uploads/imagens/potence-hero-desktop-4172862229-2688.webp 2688w, ./uploads/imagens/potence-hero-desktop-4172862229-3840.webp 3840w",
      aberturaImageUrl: "./uploads/imagens/potence-hero-desktop-4172862229-3840.webp",
      cardAreas: ["Arquitetura da informação", "Fluxo de orçamento B2B", "Benchmark"],
      cardSummary: {"problem": "Uma empresa de brindes corporativos que vende por orçamento não tinha e-commerce, e atende tanto compradores experientes quanto pessoas pouco familiarizadas com esse mercado.", "need": "Um catálogo fácil de navegar e um caminho claro da escolha do produto até a solicitação de orçamento ao comercial.", "solution": "A partir de benchmark competitivo e proto-personas, defini a taxonomia do catálogo, com categorias, subcategorias e navegação facetada (filtros combináveis, como material). Desenhei o fluxo de RFQ com faixas de quantidade e preço por faixa na PDP, no carrinho e no painel de orçamento, e entreguei UI e biblioteca de componentes com variantes e estados; o e-commerce foi desenvolvido."},
      heroYear: "2025",
      title: "Potence",
      cardDescription: "E-commerce B2B de brindes corporativos: pesquisa de mercado, arquitetura da informação, solicitação de orçamento para diferentes quantidades e UI final.",
      cardImage: "./uploads/imagens/potence-thumbcard-daf66444e0-2688.webp",
      subtitle: "E-commerce B2B de brindes corporativos · Freela",
      tags: "Pesquisa de mercado · Arquitetura da informação · Design de interface",
      situacao: [
  "A Potence precisava de um e-commerce B2B de brindes corporativos para apresentar o catálogo, permitir a seleção de opções de personalização e encaminhar solicitações de orçamento ao comercial. A experiência precisava atender tanto compradores habituados a esse mercado quanto pessoas com menos familiaridade com a compra de brindes.",
  "No projeto freelance, conduzi a pesquisa de referências, a arquitetura da informação, os fluxos, os wireframes e o desenho das interfaces."
],
      tarefa: [
  "Estruturar a experiência do e-commerce, da descoberta dos produtos à solicitação de orçamento, e desenvolver a UI e a biblioteca de componentes para a entrega ao desenvolvimento."
],
      actions: [
  {
    "title": "Pesquisa de referências e hipóteses de público",
    "text": "Analisei concorrentes do nicho e grandes e-commerces. Na comparação das homepages, mapeei a função e a sequência de blocos como banners comerciais, diferenciais, categorias e prova social. Estruturei também proto-personas como hipóteses sobre os perfis de compradores B2B para orientar a arquitetura e os fluxos."
  },
  {
    "title": "Arquitetura da informação",
    "text": "Reorganizei os itens da navegação de referência em categorias e subcategorias, agrupando produtos relacionados e separando categorias de atributos, como material, tratado como filtro."
  },
  {
    "title": "Solicitação de orçamento para diferentes quantidades",
    "text": "Desenhei o fluxo para o comprador informar diferentes quantidades de um produto e enviá-las ao comercial para orçamento. Trabalhei a apresentação dessas opções na página de produto, no carrinho e no painel de orçamento."
  },
  {
    "title": "Padronização das imagens de produto",
    "text": "Defini um padrão de apresentação das imagens na listagem de produtos, com o objetivo de dar consistência ao catálogo e facilitar a comparação entre os itens."
  },
  {
    "title": "UI e biblioteca de componentes",
    "text": "Desenvolvi as interfaces com a paleta amarela e preta do projeto e organizei componentes com variantes e estados para a entrega ao desenvolvimento."
  }
],
      highlightBlocks: [
  {
    "eyebrow": "Solicitação de orçamento para diferentes quantidades",
    "title": "Diferentes quantidades em uma mesma solicitação de orçamento",
    "text": "Compradores de brindes corporativos podem precisar de propostas para diferentes volumes do mesmo produto. Desenhei uma solicitação em que essas quantidades são informadas antes do envio ao comercial, responsável por preparar os valores.\n\nNa página de produto, organizei as opções de personalização e as quantidades de interesse. No carrinho e no painel de orçamento, mantive a identificação dessas alternativas para dar continuidade à solicitação. A solução reúne as informações para o atendimento comercial preparar a proposta.",
    "layout": "labeled",
    "images": [
      {
        "label": "Página de produto e painel de orçamento: personalização e quantidades alternativas para envio ao comercial",
        "src": "./uploads/imagens/potence-orcamento-desktop-0a103fd3d3-3840.webp",
        "srcSet": "./uploads/imagens/potence-orcamento-desktop-0a103fd3d3-768.webp 768w, ./uploads/imagens/potence-orcamento-desktop-0a103fd3d3-1536.webp 1536w, ./uploads/imagens/potence-orcamento-desktop-0a103fd3d3-2688.webp 2688w, ./uploads/imagens/potence-orcamento-desktop-0a103fd3d3-3840.webp 3840w",
        "width": 3840,
        "height": 1482,
        "mobileImage": "./uploads/imagens/potence-orcamento-mobile-75a02a85a7-1125.webp",
        "mobileSrcSet": "./uploads/imagens/potence-orcamento-mobile-75a02a85a7-375.webp 375w, ./uploads/imagens/potence-orcamento-mobile-75a02a85a7-750.webp 750w, ./uploads/imagens/potence-orcamento-mobile-75a02a85a7-1125.webp 1125w"
      }
    ]
  },
  {
    "eyebrow": "Arquitetura da Informação",
    "title": "De uma lista de produtos para uma navegação hierárquica",
    "text": "A navegação de referência reunia itens específicos de produto no mesmo nível. Reorganizei essa estrutura em categorias mais amplas e subcategorias, agrupando produtos relacionados e separando categorias de atributos usados como filtros.\n\nA proposta foi orientada pela análise de concorrentes do nicho e de grandes e-commerces. A comparação abaixo mostra a mudança na organização do catálogo; a estrutura é uma proposta de design, sem validação com usuários registrada neste case.",
    "layout": "full",
    "fullImage": {
      "label": "Navegação anterior e proposta: categorias de produtos reorganizadas em uma hierarquia",
      "src": "./uploads/imagens/potence-arquitetura-desktop-389827d947-3840.webp",
      "srcSet": "./uploads/imagens/potence-arquitetura-desktop-389827d947-768.webp 768w, ./uploads/imagens/potence-arquitetura-desktop-389827d947-1536.webp 1536w, ./uploads/imagens/potence-arquitetura-desktop-389827d947-2688.webp 2688w, ./uploads/imagens/potence-arquitetura-desktop-389827d947-3840.webp 3840w",
      "width": 3840,
      "height": 2160,
      "mobileImage": "./uploads/imagens/potence-arquitetura-mobile-d0abc728fc-1125.webp",
      "mobileSrcSet": "./uploads/imagens/potence-arquitetura-mobile-d0abc728fc-375.webp 375w, ./uploads/imagens/potence-arquitetura-mobile-d0abc728fc-750.webp 750w, ./uploads/imagens/potence-arquitetura-mobile-d0abc728fc-1125.webp 1125w"
    }
  }
],
      imageLabel: "Telas do projeto — Potence",
      resultadoPara: [
  "Desenvolvi a proposta de e-commerce, da pesquisa de referências à UI, articulando a organização do catálogo com o fluxo de solicitação de orçamento ao comercial."
],
      resultList: [
  "Estruturei a navegação em categorias e subcategorias, distinguindo tipos de produto de atributos usados como filtros.",
  "Desenhei a solicitação de orçamento com quantidades alternativas, apresentada na página de produto, no carrinho e no painel de orçamento.",
  "Defini o padrão de apresentação das imagens do catálogo e organizei a biblioteca de componentes com variantes e estados."
],
      note: "Projeto freelance de e-commerce B2B: pesquisa de referências, arquitetura da informação, fluxos e UI.",
    },

    ccr: {
      cardImageSrcSet: "./uploads/imagens/ccr-thumbcard-b60d829709-768.webp 768w, ./uploads/imagens/ccr-thumbcard-b60d829709-1536.webp 1536w, ./uploads/imagens/ccr-thumbcard-b60d829709-2688.webp 2688w",
      heroMobileSrcSet: "./uploads/imagens/ccr-hero-mobile-0651b264ba-375.webp 375w, ./uploads/imagens/ccr-hero-mobile-0651b264ba-750.webp 750w, ./uploads/imagens/ccr-hero-mobile-0651b264ba-1125.webp 1125w",
      heroMobileImage: "./uploads/imagens/ccr-hero-mobile-0651b264ba-1125.webp",
      heroYear: "2024",
      gallery: {
  "overviewImage": "./uploads/imagens/ccr-components-desktop-22421a8998-3840.webp",
  "overviewSrcSet": "./uploads/imagens/ccr-components-desktop-22421a8998-768.webp 768w, ./uploads/imagens/ccr-components-desktop-22421a8998-1536.webp 1536w, ./uploads/imagens/ccr-components-desktop-22421a8998-2688.webp 2688w, ./uploads/imagens/ccr-components-desktop-22421a8998-3840.webp 3840w",
  "title": "Padrões compartilhados e componentes de Aeroportos",
  "overviewCaption": "O painel de voos exemplifica a relação entre as quatro camadas: tokens globais, componentes core, biblioteca de Aeroportos e arquivos dos sites. A base compartilhada sustenta os padrões comuns, enquanto a biblioteca reúne componentes específicos da frente.\n\nNo exemplo de campos, propriedades e documentação apresentam tipos de entrada, versões desktop e mobile, fundos claros e escuros, estados, labels e textos de apoio. Essas definições orientam a reutilização e a adaptação dos componentes pelos times, com o objetivo de preservar padrões de apresentação e comportamento para os usuários.",
  "researchNote": "Referência externa: Figma — Measuring the value of design systems (2019). Em um experimento publicado pela Figma em 2019, participantes concluíram tarefas de design 34% mais rapidamente com um Design System atualizado e diretamente adequado às tarefas. O estudo contextualiza o potencial da reutilização; esse percentual não foi medido no projeto CCR.",
  "overviewAlt": "Biblioteca de Aeroportos: painel de voos mostrando a relação entre tokens globais, core, biblioteca de Aeroportos e arquivo da unidade; 15 novos componentes; exemplo de campos com propriedades, variantes e documentação.",
  "overviewMobileImage": "./uploads/imagens/ccr-components-mobile-a8d8dce8dd-1125.webp",
  "overviewMobileSrcSet": "./uploads/imagens/ccr-components-mobile-a8d8dce8dd-375.webp 375w, ./uploads/imagens/ccr-components-mobile-a8d8dce8dd-750.webp 750w, ./uploads/imagens/ccr-components-mobile-a8d8dce8dd-1125.webp 1125w",
  "overviewWidth": 3840,
  "overviewHeight": 2160
},
      navigationTopics: [{ id: "destaque-1", label: "Validação", labelEn: "Validation" }],
      validationHighlight: {
  "images": [
    {
      "src": "./uploads/imagens/ccr-validacao-desktop-4705f0889b-3840.webp",
      "srcSet": "./uploads/imagens/ccr-validacao-desktop-4705f0889b-768.webp 768w, ./uploads/imagens/ccr-validacao-desktop-4705f0889b-1536.webp 1536w, ./uploads/imagens/ccr-validacao-desktop-4705f0889b-2688.webp 2688w, ./uploads/imagens/ccr-validacao-desktop-4705f0889b-3840.webp 3840w",
      "width": 3840,
      "height": 1396,
      "label": "Homes de Bacacheri e Curitiba",
      "alt": "Comparação das homes: Bacacheri à esquerda, com navegação enxuta, atalhos de negócios e conteúdo institucional; Curitiba à direita, com Voos, Guia para viajar e painel de partidas e chegadas.",
      "caption": "À esquerda, Bacacheri apresenta um header mais enxuto e uma home voltada a negócios, com Solicitar voo, Terminais de carga e conteúdo institucional. À direita, Curitiba reúne Voos e Guia para viajar na navegação, atalhos de chegada, mapa e serviços, além do painel de partidas e chegadas. A comparação mostra como a estrutura compartilhada foi adaptada a diferentes contextos de operação.",
      "full": "./uploads/imagens/ccr-validacao-desktop-4705f0889b-3840.webp",
      "original": "ccr-destaque1-negóciosecomercial-desktop.png",
      "mobileImage": "./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-1125.webp",
      "mobileSrcSet": "./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-375.webp 375w, ./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-750.webp 750w, ./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-1125.webp 1125w"
    }
  ],
  "title": "Alinhamento e validação das entregas",
  "intro": "Coordenei os retornos de validação de quatro frentes do projeto, organizando demandas e articulando ajustes com stakeholders, Design e Conteúdo. Em Bacacheri, o alinhamento direto com o responsável pela unidade ajudou a adequar a estrutura das páginas às particularidades de um aeroporto de negócios.",
  "flowLabel": "Fluxo de validação",
  "caseLabel": "Caso Bacacheri",
  "flowIntro": "A planilha era o documento de referência para acompanhar as demandas de validação. Quando os comentários exigiam esclarecimentos sobre a operação de uma unidade, o fluxo incluía um alinhamento direto com o stakeholder antes dos ajustes.",
  "steps": [
    {
      "title": "Registrar e organizar",
      "text": "Concentrava os retornos na planilha de validação e organizava as demandas para acompanhar os ajustes necessários."
    },
    {
      "title": "Esclarecer e encaminhar",
      "text": "Alinhava dúvidas com os stakeholders e encaminhava os pontos aos responsáveis. Em Bacacheri, a quantidade de questões sobre a estrutura das páginas levou a uma conversa direta com o responsável pela unidade."
    },
    {
      "title": "Articular os ajustes",
      "text": "Depois do alinhamento de Bacacheri, conversei com a responsável por UX Writing. Ela ajustou os textos, e eu ajustei a interface conforme as informações esclarecidas."
    },
    {
      "title": "Atualizar e validar",
      "text": "Registramos as atualizações na planilha para uma nova avaliação. O stakeholder aprovou os ajustes de Bacacheri, permitindo dar sequência à entrega."
    }
  ],
  "caseTitle": "Bacacheri: estrutura adequada à operação da unidade",
  "caseIntro": "Bacacheri, um aeroporto de negócios, precisava de uma estrutura de páginas diferente da usada nos aeroportos comerciais. Alinhei com o stakeholder quais informações e serviços se aplicavam à unidade e articulei os ajustes com a responsável por UX Writing: ela revisou os textos e eu adaptei a interface.\n\nA adequação buscava representar a oferta real do aeroporto e evitar caminhos para informações e serviços que não se aplicavam à unidade. As atualizações foram registradas na planilha de validação e aprovadas pelo responsável pelo aeroporto.",
  "changes": [
    {
      "title": "Navegação principal",
      "text": "A estrutura de Bacacheri não incluía Guia para o viajante nem Painel de voos, áreas presentes no header de outras unidades."
    },
    {
      "title": "Área “O aeroporto”",
      "text": "A navegação institucional era mais enxuta, sem as áreas de Turismo, Salas VIP e Conexões e destinos."
    },
    {
      "title": "Página “Como chegar e sair”",
      "text": "A página não incluía os blocos de informações sobre transporte público, táxi e aluguel de veículos previstos na estrutura de outras unidades."
    }
  ]
},
      cardAreas: ["Design System multibrand", "Gestão de validação", "Automação de conteúdo com IA"],
      cardSummary: {"problem": "Lançar duas novas frentes digitais, Aeroportos (17 sites) e Mobilidade, em 2 meses, sobre uma base legada no Adobe CMS, com módulos fixos e componentes amarrados aos blocos do CMS. O conteúdo vinha de outro time, e as entregas de quatro frentes dependiam de validação da CCR.", "need": "Escalar a criação de telas desktop e mobile dentro das restrições do CMS, aplicar o conteúdo sem preenchimento manual e dar rastreabilidade à validação até o go-live.", "solution": "Desenhei os 17 sites de Aeroportos e a biblioteca do time no Design System multibrand em camadas (tokens → core → times → sites), definindo com Engenharia o que adaptar e o que virar componente novo. Automatizei a aplicação de conteúdo com Gemini e Google Sheets após um piloto por tela e centralizei a validação das quatro frentes num tracker com responsável, tipo de revisão e histórico."},
      "title": "Grupo CCR (atual Motiva)",
  "shortTitle": "Grupo CCR",
      "cardImage": "./uploads/imagens/ccr-thumbcard-b60d829709-2688.webp",
      "aberturaImageUrl": "./uploads/imagens/ccr-hero-desktop-1f5f09dc7b-3840.webp",
      "aberturaImageSrcSet": "./uploads/imagens/ccr-hero-desktop-1f5f09dc7b-768.webp 768w, ./uploads/imagens/ccr-hero-desktop-1f5f09dc7b-1536.webp 1536w, ./uploads/imagens/ccr-hero-desktop-1f5f09dc7b-2688.webp 2688w, ./uploads/imagens/ccr-hero-desktop-1f5f09dc7b-3840.webp 3840w",
      "aberturaImageWidth": 3840,
      "aberturaImageHeight": 2160,
      "resultList": [
        "Criei e documentei a biblioteca de Aeroportos na hierarquia tokens → core → times → sites, apoiando a reutilização pelos times e a consistência das interfaces.",
        "Automatizei parte da aplicação dos textos e construí padrões com Conteúdo nas telas piloto para acomodar as informações nos componentes.",
        "Coordenei a validação das quatro frentes com stakeholders, Design, Conteúdo e Engenharia, articulando esclarecimentos, ajustes e liberação para desenvolvimento."
],
      "subtitle": "Redesign da presença digital · Infraestrutura",
      tags: "Design Systems · Validação com stakeholders · Documentação de design · IA aplicada ao design",
      "metrics": [],
      "situacao": [
        "O redesign da presença digital da CCR articulava quatro frentes: Rodovias, Aeroportos, Mobilidade e o institucional do grupo. Era necessário compartilhar padrões e, ao mesmo tempo, atender às necessidades específicas de cada contexto.",
        "Na frente de Aeroportos, a interface reunia informações operacionais, painel de voos, áreas de negócios e conteúdo institucional. A aplicação dos conteúdos nas estruturas compartilhadas também exigia alinhamento entre Design e Conteúdo."
      ],
      "tarefa": [
        "Fui responsável pelas interfaces e pela biblioteca de Aeroportos e coordenei a revisão, os ajustes e a validação das entregas das quatro frentes. Também mantive e evoluí os padrões compartilhados do Design System."
],
      "actions": [
        {
          "title": "Interfaces de Aeroportos",
          "text": "Desenhei interfaces para informações operacionais, painel de voos, áreas de negócios e conteúdo institucional. O trabalho articulava padrões compartilhados com as necessidades da frente de Aeroportos para apoiar a consulta de voos e o acesso às informações e aos serviços de cada unidade.\n\nAs diferenças entre as homes de Curitiba e Bacacheri exemplificam essa adaptação: o aeroporto comercial apresenta partidas e chegadas e orientações para viajar; o aeroporto de negócios destaca informações e serviços pertinentes à sua operação."
        },
        {
          "title": "Biblioteca de Aeroportos no Design System em camadas",
          "text": "Criei a biblioteca de Aeroportos sobre a base compartilhada do Design System construído pelo time. Trabalhei na hierarquia: tokens → core → times → sites, combinando padrões comuns com componentes específicos da operação dos aeroportos.\n\nEssa estrutura apoiava a consistência visual e de interação entre os sites e a reutilização pelos times, com espaço para adaptações às necessidades de cada unidade. Também contribuí para a manutenção e evolução do sistema e documentei propriedades, variações, estados e comportamentos para orientar o uso e o ajuste dos componentes."
        },
        {
          "title": "Aplicação de conteúdo e padrões nas telas piloto",
          "text": "Automatizei parte da aplicação de conteúdo às interfaces: usei o Gemini para converter textos prontos de Google Docs em planilhas, organizei as camadas do Figma conforme os campos e apliquei os textos por plugin, substituindo parte do preenchimento manual das telas.\n\nEm parceria com Conteúdo, testei a aplicação nas telas piloto e estabeleci padrões de conteúdo adequados aos componentes. Esse trabalho articulava texto e interface para acomodar as informações nas estruturas compartilhadas, com revisão antes da liberação."
        },
        {
          "title": "Gestão do fluxo de validação",
          "text": "Coordenei a validação com stakeholders das quatro frentes — Aeroportos, Mobilidade, Rodovias e Institucional —, articulando Design, Conteúdo e Engenharia. Centralizei os retornos, esclareci demandas, realizei ajustes e alinhei a viabilidade técnica antes da liberação para desenvolvimento.\n\nEsse acompanhamento organizava as pendências e as decisões necessárias para adequar as entregas às operações representadas nos sites e dar continuidade ao desenvolvimento."
        },
        {
          "title": "Relacionamento com cliente",
          "text": "Mantive contato direto com stakeholders para esclarecer demandas, negociar ajustes e comunicar prazos ao longo da validação das entregas."
        }
      ],
      "imageBlocks": [],
      "imageLabel": "Telas do projeto — CCR Aeroportos",
      "resultadoPara": [
        "Entreguei as interfaces e a biblioteca de Aeroportos e coordenei a validação das quatro frentes com stakeholders da CCR, Design, Conteúdo e Engenharia. Os sites de Aeroportos foram publicados, hoje sob a marca Motiva.",
        "A Try divulgou os indicadores abaixo como resultados do projeto coletivo de redesign da presença digital da CCR. Fonte: https://www.try.com.br/work/ccr"
],
      "resultMetrics": [
        {
          "value": "+57%",
          "label": "Crescimento na adoção de novos usuários nos primeiros 30 dias, segundo o case da Try."
        },
        {
          "value": "+43%",
          "label": "Crescimento do engajamento nas jornadas do site, segundo o case da Try."
        }
      ],
      "note": "",
      "cardDescription": "Biblioteca de Aeroportos em um Design System em camadas, aplicação de conteúdo com apoio de IA e coordenação da validação de quatro frentes com stakeholders e Engenharia."
    },

    bauducco: {
      cardAreas: ["Arquitetura da informação", "Design de interface", "Design QA"],
      "title": "Bauducco",
      "subtitle": "Redesign de e-commerce em VTEX · Varejo",
      tags: "Arquitetura da informação · Design de interface · Design QA",
      "situacao": [
        "A Bauducco estava reformulando seu e-commerce em VTEX, com navegação, descoberta de produtos, páginas institucionais e diferentes momentos da jornada de compra.",
        "Assumi o trabalho após a saída da profissional de UX responsável. O material inicial incluía aproximadamente três telas de wireframe e um key visual criado por outro designer. Analisei o site existente e desenvolvi o raciocínio estrutural junto das interfaces finais."
      ],
      "tarefa": [
        "Conduzir o design de ponta a ponta do e-commerce: compreender o contexto, redefinir navegação e fluxos, desenhar a UI e acompanhar o handoff, a implementação e o QA. Nas jornadas de Carrinho, Checkout e Minha conta, os fluxos eram fixos da VTEX e minha atuação se concentrava na apresentação visual, basicamente via CSS."
      ],
      "actions": [
        {
          "title": "Análise, navegação e UI em paralelo",
          "text": "Analisei o site existente e estruturei a navegação e os fluxos enquanto desenhava as telas finais. Não houve uma etapa separada de wireframes próprios; o raciocínio de experiência e a construção da interface avançaram juntos."
        },
        {
          "title": "Descoberta de produtos e páginas do e-commerce",
          "text": "Trabalhei nas interfaces de menu, home, hub de produtos, páginas de categoria e produto, busca, institucional e atendimento, considerando as relações entre as páginas e suas versões desktop e mobile."
        },
        {
          "title": "Continuidade da descoberta na página 404",
          "text": "Propus apresentar sugestões de produtos na página de erro, em vez de oferecer apenas o retorno à home, para dar uma alternativa de descoberta após uma navegação malsucedida."
        },
        {
          "title": "Conteúdo e interface do menu",
          "text": "Refinei as descrições do menu institucional para acomodar o conteúdo ao espaço dos componentes, buscando textos curtos que preservassem o significado e a legibilidade."
        },
        {
          "title": "Restrições específicas da VTEX",
          "text": "Em Carrinho, Checkout e Minha conta, adaptei a apresentação visual aos fluxos já amarrados pela plataforma. Essa restrição era específica dessas jornadas e não definia todo o escopo do projeto."
        },
        {
          "title": "Handoff, implementação e QA",
          "text": "Acompanhei as entregas para desenvolvimento e revisei a implementação das interfaces, incluindo a experiência mobile. Diferenciei os ajustes de QA da inserção de conteúdo e acompanhei as correções com o time."
        }
      ],
      "imageLabel": "Telas do projeto — Bauducco",
      "resultadoPara": [
        "Entreguei o design do e-commerce combinando decisões de navegação e fluxos com a UI final e acompanhei o trabalho até a implementação e o QA. A atuação incluiu tanto páginas de descoberta e informação quanto a adaptação visual das jornadas com fluxo fixo na VTEX."
      ],
      "resultList": [
        "Assumi a continuidade do projeto a partir de uma base inicial limitada e conduzi o raciocínio de UX junto da construção da UI.",
        "Desenhei interfaces para navegação, descoberta de produtos e conteúdo institucional em desktop e mobile.",
        "Propus uma alternativa de descoberta de produtos na página 404 e refinei a microcopy do menu.",
        "Acompanhei handoff, implementação e QA, respeitando as restrições específicas da VTEX."
      ],
      "note": "",
      "cardDescription": "Design de ponta a ponta do e-commerce Bauducco: análise do site existente, navegação e fluxos desenvolvidos junto da UI, handoff, implementação e QA."
    },

    allie: {
      "cardAreas": [
        "Definição de problemas",
        "Fluxos de usuário",
        "Design de interação"
      ],
      "cardDescription": "Design challenge para a gestão de escalas em comunidades de senior living: regras de tempo para confirmar turnos, substituição por ranking e os fluxos de quem organiza e de quem cumpre a escala.",
      "title": "AllieHealth",
      "subtitle": "Design challenge · Escalas de cuidadores em senior living · Mobile",
      "tags": "Definição de problemas · Fluxos de usuário · Design de interação",
      "heroYear": "2024",
      "aberturaImageUrl": "./uploads/imagens/alliehealth-hero-desktop-6c986fc06e-3840.webp",
      "aberturaImageSrcSet": "./uploads/imagens/alliehealth-hero-desktop-6c986fc06e-768.webp 768w, ./uploads/imagens/alliehealth-hero-desktop-6c986fc06e-1536.webp 1536w, ./uploads/imagens/alliehealth-hero-desktop-6c986fc06e-2688.webp 2688w, ./uploads/imagens/alliehealth-hero-desktop-6c986fc06e-3840.webp 3840w",
      "aberturaImageWidth": 3840,
      "aberturaImageHeight": 2160,
      "navigationTopics": [
        {
          "id": "destaque-1",
          "label": "Regras de tempo",
          "labelEn": "Timing rules"
        },
        {
          "id": "destaque-2",
          "label": "Visão do scheduler",
          "labelEn": "Scheduler view"
        }
      ],
      "situacao": [
        "A AllieHealth, startup da área de saúde, desenvolvia uma ferramenta de escalas para comunidades de senior living: residências para pessoas acima de 65 anos, onde cuidadores contratados por hora apoiam a rotina dos moradores. Em um processo seletivo para designer, a empresa propôs um design challenge a partir de um briefing.",
        "O briefing descrevia dois perfis. Os schedulers, da equipe administrativa, montam as escalas sem informação confiável sobre a disponibilidade dos cuidadores, o que gera falhas de cobertura e horas extras. Os caregivers costumam ter um segundo emprego, responsabilidades familiares, pouco conforto com tecnologia e muitas mudanças de última hora.",
        "Trabalhei sozinha, a partir do briefing. Não houve pesquisa com usuários nem validação. As personas são hipóteses construídas sobre os dados fornecidos pela empresa."
      ],
      "tarefa": [
        "Propor uma solução mobile para coletar e validar a disponibilidade dos caregivers para turnos regulares e adicionais, com o objetivo de reduzir horas extras e falhas de cobertura. O briefing pedia wireframes de baixa fidelidade e considerações de UX, a serem apresentados e defendidos na entrevista."
      ],
      "actions": [
        {
          "title": "Recorte do problema em duas perguntas",
          "text": "Transformei o problema do briefing em duas perguntas que orientaram o restante do trabalho: como conseguir a confirmação de um turno adicional e como garantir que o caregiver esteja disponível no turno que confirmou. A primeira trata da capacidade extra. A segunda trata da confiabilidade da escala já montada."
        },
        {
          "title": "Personas como critério de decisão",
          "text": "Estruturei proto-personas de scheduler e caregiver a partir dos dados do briefing. Para o caregiver, elas orientaram ações binárias (aceitar ou cancelar) e alertas que funcionam sem abrir o aplicativo. Para o scheduler, orientaram a visibilidade do estado de cada turno."
        },
        {
          "title": "Ecossistema por momentos e janelas de tempo",
          "text": "Para cada pergunta, mapeei as ações do scheduler, do caregiver, do caregiver substituto e do sistema ao longo de momentos e janelas de tempo (24h, 4h, 2h, 1h). Uma linha de melhorias registrou o que o sistema precisaria oferecer: notificações push temporizadas, ranking de caregivers e um status de disponibilidade para turnos de última hora."
        },
        {
          "title": "Da dúvida sobre prazos a uma premissa",
          "text": "Nos primeiros estudos de jornada, os lembretes para convites pendentes mudavam conforme a distância até o turno (24h–12h, 12h–6h, 6h–3h). Registrei a dúvida sobre a antecedência com que o scheduler marca os turnos. Na versão seguinte, fixei uma premissa: turnos inseridos 24h antes, com 4h para resposta. Com ela, as regras de lembrete, cancelamento e substituição passaram a ter momentos definidos."
        },
        {
          "title": "Disponibilidade para turnos de última hora",
          "text": "Incluí no app do caregiver um controle \"disponível para turnos de última hora\". Ele responde à pergunta do briefing sobre capacidade extra e define quem entra no ranking quando um turno fica sem cobertura."
        },
        {
          "title": "Wireframes e conceito visual",
          "text": "Desenhei wireframes mobile para os dois perfis e um conceito em alta fidelidade: convite com contagem regressiva, notificação ao vivo na tela de bloqueio (Live Activities no iOS), card de turno que continua visível depois da confirmação, painel do scheduler por janela de turno e perfil do caregiver. Usei a tipografia Manrope e o roxo #7715F7 como cor de destaque."
        }
      ],
      "highlightBlocks": [
        {
          "eyebrow": "Regras de tempo",
          "title": "Quatro horas para confirmar, com a substituição preparada antes do fim do prazo",
          "text": "Cada convite de turno abre uma janela de 4 horas. Se o caregiver aceita nas duas primeiras horas, o turno entra na escala. Se não responde, o sistema insiste em etapas: notificação push, primeiro alerta sonoro e, uma hora depois, um segundo alerta com um aviso sobre o que acontece se o turno não for confirmado.\n\nDurante os alertas, o sistema já começa a ranquear caregivers disponíveis, com critérios como horas trabalhadas no mês e distância. Quando o prazo termina, o turno é cancelado automaticamente e a substituição sugerida está pronta para o scheduler aprovar ou trocar. A decisão final continua com o scheduler. O sistema reduz o intervalo entre a falta de resposta e a nova cobertura.\n\nOs tempos são premissas do exercício, e as regras são uma proposta de design sem validação com usuários.",
          "placeholderLabel": "Imagem em breve — Telas do caregiver na janela de 4 horas"
        },
        {
          "eyebrow": "Visão do scheduler",
          "title": "O estado de cada turno no centro do painel",
          "text": "Parti da pergunta que o briefing atribuía ao scheduler: quais turnos estão garantidos e quais ainda dependem de resposta. Organizei a tela inicial por janela de turno (07h–15h, 15h–23h, 23h–07h). Cada janela mostra caregivers em turno, turnos confirmados, convites pendentes e substituições a aprovar.\n\nOs estados que as regras de tempo produzem no app do caregiver aparecem aqui como pendências do scheduler. Uma área de substituições reúne os turnos sem cobertura e a sugestão do sistema, que o scheduler pode seguir ou trocar.",
          "placeholderLabel": "Imagem em breve — Painel do scheduler por janela de turno"
        }
      ],
      "imageLabel": "Telas do projeto — AllieHealth",
      "resultadoPara": [
        "Apresentei a proposta na entrevista com a equipe da AllieHealth. Por ser um exercício de processo seletivo, não houve implementação, uso real nem validação com usuários. O trabalho se concentra na definição das regras e dos estados que conectam os dois perfis."
      ],
      "resultList": [
        "Recortei o problema do briefing em duas perguntas: confirmação de turnos adicionais e confiabilidade dos turnos confirmados.",
        "Defini regras de tempo para convite, lembretes, cancelamento automático e substituição por ranking.",
        "Desenhei wireframes dos dois perfis e um conceito em alta fidelidade para o app do caregiver e o painel do scheduler."
      ],
      "note": "Design challenge de processo seletivo, feito a partir do briefing da empresa. Proposta de design, sem pesquisa, validação ou implementação."
    },

    genial: {
      cardAreas: ["Design de interface", "Bibliotecas de componentes", "Documentação de design"],
      cardDescription: "Interfaces para site institucional e experiência trader, biblioteca de componentes e construção em equipe do blog editorial.",
      title: "Genial",
      subtitle: "Site institucional, versão trader e blog · Corretora",
      tags: "Design de interface · Bibliotecas de componentes · Documentação de design",
      situacao: [
        "A Genial Investimentos é uma corretora com posicionamento voltado à democratização dos investimentos — do investidor iniciante ao trader experiente. A empresa precisava de uma presença digital estruturada que atendesse simultaneamente a dois perfis muito distintos.",
        "O projeto contemplava o site institucional, uma experiência dedicada à audiência trader e uma biblioteca de componentes construída do zero. Depois, com o crescimento editorial da empresa, surgiu a demanda de estruturar o blog — canal de altíssimo volume e diversidade de formatos.",
      ],
      tarefa: ["Atuar como designer de UI cobrindo a interface do site institucional (com foco em acessibilidade para iniciantes), a versão trader (para usuários avançados), a criação de uma biblioteca de componentes do zero e o UX/UI do blog."],
      actions: [
        { title: "Site institucional — duas audiências", text: "Interface para atender iniciantes e experientes sem perder credibilidade: navegação por tipo de produto, seção educativa 'Como investir' como porta de entrada, simulador de investimentos e destaque para o cartão vinculado à conta." },
        { title: "Espaço Trader", text: "Experiência separada, com linguagem própria — corretagem zero, plataformas profissionais sem custo e ferramentas para mercado futuro e alta frequência — comunicando eficiência e especialização, sem o tom didático da versão institucional." },
        { title: "Design library — do zero", text: "Sistema de cores, tipografia, ícones, estados, padrões de layout e documentação para handoff — trabalho técnico denso que serviu de base para a consistência de todos os produtos." },
        { title: "Blog — conteúdo denso e diverso", text: "Taxonomia por categoria e por tipo de produto financeiro, diferenciação visual entre formatos (artigo, vídeo, podcast, live), hierarquia de home sem sobrecarga e experiência de leitura adequada a conteúdo longo." },
      ],
      imageLabel: "Telas do projeto — Genial Investimentos",
      resultadoPara: ["Por ser o primeiro emprego, em posição júnior, o resultado documentável é qualitativo — sem acesso a métricas do período."],
      resultList: [
        "Site institucional e blog publicados e em operação (genialinvestimentos.com.br).",
        "Dois produtos com posicionamentos distintos — institucional e trader — com identidade consistente.",
        "Biblioteca de UI construída do zero, documentada e pronta para uso.",
        "Blog com estrutura editorial capaz de suportar múltiplos formatos e alta densidade de conteúdo.",
      ],
      note: "Início da trajetória profissional (~2021–2022). O valor no portfólio está nos fundamentos técnicos construídos desde cedo.",
    },

    fabi: {
      cardAreas: ["Fluxos de usuário", "Design de interface", "Design Systems"],
      cardDescription: "UX/UI de uma plataforma de delivery para pequenos negócios: gestão de pedidos, importação de cardápio, configuração de PIX e relatórios financeiros.",
      title: "Fabi Delivery",
      subtitle: "Plataforma SaaS de delivery para pequenos negócios",
      tags: "Fluxos de usuário · Design de interface · Design Systems",
      situacao: [
        "A Fabapp era uma startup de soluções de delivery para pequenos e médios negócios. O Fabi Delivery era uma plataforma SaaS com app e painel web, que permitia ao lojista gerenciar cardápio, pedidos, entrega e recebimentos por PIX.",
        "O perfil de usuário era desafiador: proprietários de pequenos negócios, com pouca familiaridade com ferramentas digitais e sem suporte de TI. O produto precisava ser simples o bastante para ser adotado sem onboarding assistido, mas completo o suficiente para substituir processos manuais.",
      ],
      tarefa: ["Projetar a UX e a UI das funcionalidades principais — telas operacionais do painel, importação de cardápio, configuração de pagamentos e relatórios financeiros — além das páginas da landing page do produto."],
      actions: [
        { title: "Gestão de pedidos", text: "Tela central de operação do lojista: acompanhamento e gestão dos pedidos em tempo real, com status imediato e ações rápidas para o contexto de alto fluxo do food service." },
        { title: "Importação de cardápio via planilha", text: "Onboarding para reduzir a fricção do cadastro inicial — um dos principais pontos de abandono: upload do arquivo, identificação automática de campos, mapeamento coluna a coluna e importação direta com confirmação visual." },
        { title: "Listagem e definição de produtos", text: "Gestão do cardápio — listagem, edição de item e estado de carregamento — pensada para facilitar edições pontuais no dia a dia." },
        { title: "Configuração de PIX", text: "Dashboard de chave PIX com múltiplos estados, transmitindo segurança e clareza de instrução para um usuário não técnico." },
        { title: "Relatórios e valores", text: "Dashboard financeiro com relatório de recebimentos, extrato por período e visão de resultados via PIX, apoiando a decisão do pequeno empresário." },
        { title: "Landing page", text: "Páginas Principal, Funcionalidades, Casos de Uso, Depoimentos e Footer, com foco em conversão para o pequeno empresário." },
      ],
      imageLabel: "Telas do projeto — Fabi Delivery",
      resultadoPara: ["Por se tratar do primeiro emprego, em startup em estágio inicial, não há métricas de negócio. O resultado está no escopo entregue e no raciocínio de produto que ele representa."],
      resultList: [
        "Plataforma publicada e disponível nas lojas de aplicativos.",
        "Importação via planilha entregue como solução de ativação — eliminando o principal ponto de fricção do cadastro.",
        "Cobertura completa de produto: pedidos, cardápio, PIX, relatórios e landing page.",
        "Primeira experiência com lógica de SaaS: usuário final ≠ pagante, com impacto em ativação e retenção.",
      ],
      note: "Primeiro emprego formal como designer de produto. Evidência de raciocínio de produto desde o início da carreira.",
    },
  };

function getCoverImage(c) {
  if (c.aberturaImageUrl) return c.aberturaImageUrl;
  if (c.situacaoVideoUrl) return c.situacaoVideoUrl;
  return "";
}

function getCoverType(c) {
  if (c.aberturaImageUrl) return "image";
  if (c.situacaoVideoUrl) return "video";
  return "";
}

// Lista "Projetos selecionados" (v4): a mesma ordem vale para a home, o footer e o próximo case.
var SELECTED = ["conar", "ccr", "junto", "agf", "potence", "minhaxbz", "allie"];

window.CASES_DATA = { ORDER, SELECTED, CASES, getCoverImage, getCoverType };

}
