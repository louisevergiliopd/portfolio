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
    "A Minha XBZ é a plataforma B2B dos clientes recorrentes da XBZ, já familiarizados com o catálogo e a forma de trabalho da empresa. Por meio dela, realizam pedidos, pagamentos e a retirada dos produtos.",
    "A plataforma atende perfis bem diferentes: cliente PJ, usuários internos, representantes, a operação da XBZ e motoristas. Cada perfil precisa de dados diferentes, a entrada na plataforma depende da aprovação do cadastro e a retirada pode ser própria, por terceiros ou por transportadora.",
    "Neste projeto freelance, redesenhei a plataforma para desktop e mobile, incluindo arquitetura da informação, fluxos, interfaces e componentes."
  ],
  "tarefa": [
    "Estruturar a navegação e os fluxos da plataforma considerando os diferentes perfis de acesso, suas permissões e as alternativas de retirada. Traduzir essa organização em interfaces e componentes para desktop e mobile."
  ],
  "actions": [
    {
      "title": "Arquitetura da informação",
      "text": "Estruturei as áreas da plataforma e a navegação entre catálogo, pedidos, pagamentos e retirada."
    },
    {
      "title": "Acesso aos dados conforme o perfil",
      "text": "Mapeei as permissões de cada perfil e desenhei a área de gerenciamento de usuários, na qual a empresa cliente define quais dados cada pessoa acessa, como preços e saldos."
    },
    {
      "title": "Feedback de status do cadastro",
      "text": "Desenhei o fluxo de solicitação de cadastro. A aprovação é comunicada por e-mail; se a pessoa tenta entrar antes disso, uma tela informa que o cadastro ainda está em análise."
    },
    {
      "title": "Operação em volume",
      "text": "Desenhei os fluxos de catálogo, pedidos e pagamentos para quem gerencia muitos pedidos, com estoque visível na listagem, seleção múltipla e ações em massa."
    },
    {
      "title": "Um fluxo para cada modalidade de retirada",
      "text": "Retirada própria, por terceiros ou por transportadora: cada cenário tem um fluxo específico, para dar segurança à retirada da mercadoria."
    },
    {
      "title": "Dashboard com hierarquia clara",
      "text": "Desenhei o dashboard com o saldo de compras em destaque (boleto, vale e cheque) e, em segundo plano, últimos pedidos, alertas e os produtos mais comprados."
    },
    {
      "title": "IA no processo",
      "text": "A partir das regras de negócio e de permissões, usei IA para explorar o fluxo de cadastro de usuários, os campos do formulário e o UX Writing das mensagens, que revisei e ajustei."
    },
    {
      "title": "Interfaces e componentes",
      "text": "Desenhei interfaces e componentes para desktop e mobile com base em uma biblioteca open source adaptada, com mais de 40 componentes documentados."
    }
  ],
  "highlightBlocks": [
    {
      "placeholderLabel": "Imagem em breve: Gerenciamento de acesso por usuário",
      "eyebrow": "Gerenciamento de acesso por usuário",
      "title": "Gerenciamento de acesso por usuário",
      "text": "Na área de gerenciamento de usuários, desenhei a configuração dos dados que cada pessoa pode acessar. Para a empresa cliente, essa definição apoia a distribuição de acesso conforme as responsabilidades de cada usuário. Para quem utiliza a plataforma, delimita as informações disponíveis em seu contexto de trabalho."
    },
    {
      "placeholderLabel": "Imagem em breve: Da compra à retirada",
      "eyebrow": "Da compra à retirada",
      "title": "Da compra à retirada",
      "text": "O escopo reuniu catálogo, pedidos, pagamentos e modalidades de retirada. Desenhei esses fluxos considerando a continuidade da jornada e as alternativas de retirada própria, por terceiros e por transportadora."
    }
  ],
  "resultadoPara": [
    "O trabalho de design reuniu arquitetura da informação, fluxos, interfaces e componentes para desktop e mobile, contemplando diferentes perfis de acesso e as etapas de catálogo, pedidos, pagamentos e retirada.",
    "O redesenho foi implementado e a plataforma está no ar.",
    "Resultado esperado: menos tempo para operar grandes volumes de pedidos e maior agilidade na retirada. Essa agilidade vem de dois pontos: o cadastro de usuários, na área administrativa, registra as restrições e os documentos de cada ator de retirada; e a plataforma é segmentada, de modo que cada perfil vê apenas o que lhe interessa. Para medir, eu acompanharia o tempo para processar um lote de pedidos, o tempo de retirada e as ocorrências no processo de retirada, como retiradas recusadas por falta de documento ou de autorização."
  ],
  "tags": "Arquitetura da informação · Fluxos de usuário · Design de interface · IA aplicada ao design"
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
      cardSummary: {"problem": "Um app de investimentos focado em dividendos precisava de uma nova experiência para pessoas com diferentes níveis de conhecimento, com dados financeiros complexos e espaço para futuros produtos.", "need": "Tornar os dados financeiros legíveis para iniciantes e experientes, aplicar uma identidade própria e manter a consistência entre os fluxos.", "solution": "Desenvolvi paleta e tipografia com o time (incluindo dark mode), desenhei gráficos e a hierarquia visual, com progressive disclosure dos detalhes de cada ativo, e criei interfaces e componentes para onboarding, carteira e renda, comunidade e ativos."},
      heroYear: "2023",
      title: "Ações Garantem o Futuro (AGF+)",
  shortTitle: "AGF+", // nome curto: botão de próximo case
      aberturaImageUrl: "./uploads/imagens/agf-hero-desktop-a388891b18-3840.webp",
      aberturaImageSrcSet: "./uploads/imagens/agf-hero-desktop-a388891b18-768.webp 768w, ./uploads/imagens/agf-hero-desktop-a388891b18-1536.webp 1536w, ./uploads/imagens/agf-hero-desktop-a388891b18-2688.webp 2688w, ./uploads/imagens/agf-hero-desktop-a388891b18-3840.webp 3840w",
      aberturaImageWidth: 3840,
      aberturaImageHeight: 2125,
      cardImage: "./uploads/imagens/agf-thumbcard-feb0d0c420-2688.webp",
      cardDescription: "UI e identidade visual para o app de investimentos AGF+, com interfaces para onboarding, acompanhamento de carteira e renda, comunidade e consulta de ativos.",
      resultList: [],
      subtitle: "Redesign de app de investimentos · Fintech",
      tags: "Design de interface · Visualização de dados · Bibliotecas de componentes",
      metrics: [],
      situacao: [
    "A AGF (Ações Garantem o Futuro) é um app de investimentos baseado na metodologia do investidor Luiz Barsi Filho, voltado a pessoas físicas que querem construir renda passiva por meio de ações pagadoras de dividendos.",
    "O redesign tinha objetivos simultâneos: evidenciar os diferenciais do app, prepará-lo para novos produtos e melhorar a usabilidade. Todos partiam da mesma intenção: tornar a renda passiva acessível a pessoas de qualquer nível de conhecimento."
  ],
      tarefa: ["Desenvolver interfaces, componentes e a aplicação da identidade visual para onboarding, carteira e renda, comunidade e consulta de ativos, em um time de três designers de UI que trabalhava com UX."],
      actions: [
        { title: "Três designers com padrões alinhados", text: "A produção era dividida por fluxos. Além de desenhar as minhas jornadas, eu discutia alternativas e revisava as dos colegas, o que manteve os padrões alinhados entre elas." },
        { title: "Informações essenciais primeiro, detalhes na mesma tela", text: "Na consulta de ativos, desenhei a hierarquia visual: dados essenciais no primeiro nível e acesso progressivo aos detalhes, sem sair da tela." },
        { title: "Identidade visual para os modos claro e escuro", text: "Em conjunto com o time, desenvolvi cores e tipografia e apliquei a identidade nas interfaces, incluindo o dark mode e a paleta BESST." },
        { title: "Legibilidade de dados financeiros", text: "Os dados financeiros variavam do simples ao complexo. As discussões com UX orientaram a organização; nas interfaces, desenhei gráficos e hierarquias e trabalhei contraste, agrupamento e destaque para facilitar a leitura." },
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
        "text": "A linguagem visual buscava preservar o reconhecimento da marca e apoiar a leitura de informações financeiras por meio de gráficos, cards e ilustrações.\n\nDepois da aprovação da paleta pelo cliente, o time conferiu as combinações de contraste e diferentes percepções de cor com base em um estudo gerado por plugin. Essas verificações serviram para avaliar a paleta já aprovada e apoiar sua aplicação no produto.\n\nTrabalhei a paleta BESST e sua aplicação nas visualizações de dados do aplicativo. As cores aparecem na composição da carteira e nos gráficos associados à estratégia, mantendo relação com a linguagem visual do produto.",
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
    "eyebrow": "Progressive disclosure na consulta de ativos",
    "text": "Os dados essenciais ficam no primeiro nível, e os detalhes são revelados na mesma tela. A estrutura foi discutida com UX; eu desenhei a hierarquia visual, os componentes e os estados.",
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
      imageLabel: "Telas do projeto: AGF+",
      resultadoPara: [
    "Em conjunto com o time, entreguei interfaces e componentes para o novo aplicativo e apliquei a identidade visual.",
    "Resultado esperado: novos produtos entrando no app com menos retrabalho, já que identidade, dark mode e componentes formam uma base comum. Para medir, eu acompanharia o tempo de criação de novas telas, funcionalidades e áreas e o reaproveitamento de componentes nelas."
  ],
      resultMetrics: [],
      note: "",
    },

    conar: {
      cardImageSrcSet: "./uploads/imagens/conar-thumbcard-c0a684cfad-768.webp 768w, ./uploads/imagens/conar-thumbcard-c0a684cfad-1536.webp 1536w, ./uploads/imagens/conar-thumbcard-c0a684cfad-2688.webp 2688w",
      architectureResearch: {"note": "Referências: GOV.UK, Understand users and their needs; MeasuringU, First Choice (2013/2017): em oito estudos de navegação sem busca, sucesso médio de 80% após a primeira escolha ideal, contra 14% após outra escolha; NN/g, Progressive Disclosure (2006), para aprofundamento do básico ao técnico. Fundamentação externa, sem resultados medidos no CONAR."},
      progressiveDisclosure: {
  "flows": [
    {
      "title": "Consulta de uma decisão (desktop)",
      "text": "Da listagem com filtros aos dados e ao resumo de uma decisão, com acesso à decisão na íntegra. A proposta oferece uma entrada inicial e permite aprofundar a consulta conforme a necessidade, atendendo diferentes níveis de familiaridade com o assunto e estruturando o acesso ao acervo do CONAR.",
      "src": "./uploads/imagens/conar-decisoes-desktop-7b503774b4-2688.webp",
      "srcSet": "./uploads/imagens/conar-decisoes-desktop-7b503774b4-768.webp 768w, ./uploads/imagens/conar-decisoes-desktop-7b503774b4-1536.webp 1536w, ./uploads/imagens/conar-decisoes-desktop-7b503774b4-2688.webp 2688w, ./uploads/imagens/conar-decisoes-desktop-7b503774b4-3840.webp 3840w",
      "alt": "Três telas desktop: listagem de decisões com filtros, dados e resumo de uma decisão e decisão na íntegra.",
      "width": 7680,
      "height": 2441
    },
    {
      "title": "Estatísticas das decisões (mobile)",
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
      cardSummary: {"problem": "O pedido era só modernizar o visual de um site com conteúdo institucional, normativo, educativo e de serviço para seis públicos. A navegação não mostrava onde cada pessoa acharia o que precisava, e a reclamação dependia de um formulário extenso.", "need": "Organizar o conteúdo pelo que cada público precisa encontrar ou fazer e orientar quem quer registrar uma reclamação.", "solution": "Propus ampliar o escopo para um redesign estrutural: arquitetura por intenção de uso, jornada de queixas com triagem, etapas e ajuda contextual, e UI com componentes reutilizáveis. A proposta foi aprovada internamente sem alterações."},
      "title": "Conselho Nacional de Autorregulamentação Publicitária (CONAR)",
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
          "eyebrow": "Arquitetura da informação",
          "summary": "Compare o sitemap anterior com a proposta de navegação por intenção de uso e conheça as decisões de arquitetura que orientaram a reorganização dos conteúdos e das jornadas do CONAR.",
          "text": "Organizei a arquitetura da informação considerando o que cada pessoa precisava encontrar ou fazer. A proposta distinguiu caminhos para conhecer o CONAR, consultar regras, acessar materiais de apoio, fazer uma reclamação e consultar decisões. Código reuniu a consulta normativa; Materiais ganhou uma entrada própria; Queixas passou a reunir o serviço e suas orientações; e Suporte concentrou contatos e relacionamento.",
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
          "text": "Cinco decisões definiram o papel de cada área na nova arquitetura.",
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
              "impact": "Orientar o usuário pontual antes da ação principal e reduzir dúvidas sobre quando e como reclamar."
            },
            {
              "category": "Normativo",
              "title": "Código concentrou a consulta normativa",
              "context": "Conteúdos de regra e orientação apareciam distribuídos entre Código, Legislação, Regimento, Súmulas, Provimentos, Rito Processual e Notas Técnicas.",
              "decision": "Reorganizar Código como área de consulta normativa, reunindo Código, Súmulas, Notas Técnicas e Legislação.",
              "impact": "Tornar a consulta de regras mais previsível para o heavy user e reduzir caminhos concorrentes."
            },
            {
              "category": "Material",
              "title": "Materiais ganhou ponto de entrada próprio",
              "context": "Guias, apresentações, vídeos, artigos, documentos e outros conteúdos de apoio apareciam espalhados entre áreas como Sobre o CONAR, Código e Referências.",
              "decision": "Criar Materiais como área própria para Guias, Apresentações e Conteúdos do CONAR.",
              "impact": "Melhorar, para quem consome materiais, a descoberta de conteúdos de apoio sem misturá-los com normas, notícias ou páginas institucionais."
            },
            {
              "category": "Acervo",
              "title": "Decisões: entrada pelo básico e aprofundamento técnico",
              "context": "Fazer uma reclamação e consultar casos, decisões ou estatísticas são intenções diferentes. A consulta também precisa atender do usuário pontual ao heavy user, com diferentes níveis de familiaridade com o assunto.",
              "decision": "Separar a consulta a Decisões da ação de reclamar e organizar o conteúdo do básico ao técnico.",
              "impact": "Atender quem busca uma informação inicial e quem procura o detalhe técnico."
            },
            {
              "category": "Utilitário · Relacionamento",
              "title": "Suporte organizou relacionamento e utilitários",
              "context": "Links, contato, membros europeus, membros não europeus, CONARED e outros caminhos de relacionamento apareciam em áreas utilitárias ou dispersas.",
              "decision": "Agrupar contatos e relações institucionais em uma lógica de Suporte.",
              "impact": "Dar ao usuário pontual um caminho mais claro quando precisa de contato, direcionamento ou informações de relacionamento institucional."
            }
          ]
        }
      ],
      "situacao": [
    "O pedido inicial era modernizar o visual do site do CONAR. O site reunia conteúdo institucional, normativo, educativo e de serviço para seis públicos, de consumidores a agências e imprensa. No entanto, estava organizado por áreas e acervos, e não pelas tarefas de cada público; uma atualização apenas visual manteria esse problema.",
    "Antes de desenhar, investiguei quem usava o site e com qual objetivo, por meio de desk research interno e externo, benchmarks e análise dos perfis de público. A análise também separou três perfis de uso: o usuário pontual, que chega para uma tarefa específica, como fazer uma reclamação ou encontrar um contato; quem consome materiais de apoio; e o heavy user, que consulta normas e decisões com frequência e profundidade. Com base nesses resultados, propus ampliar o redesign para a arquitetura da informação.",
    "Investigação, arquitetura, fluxos e interfaces avançaram em paralelo, e a identidade visual seguiu a atualização da marca."
  ],
      "tarefa": [
        "Conduzir o redesign de ponta a ponta: investigar o contexto, redefinir a arquitetura da informação e a navegação, reorganizar conteúdos, redesenhar a jornada de queixas e entregar a UI final."
      ],
      "actions": [
        {
          "title": "A investigação ampliou o escopo",
          "text": "Cruzei o conteúdo e a navegação do site, referências internas e externas e os perfis de público. Essa análise fundamentou o questionamento do pedido inicial e a proposta de uma arquitetura baseada no que cada pessoa precisava encontrar ou fazer."
        },
        {
          "title": "Arquitetura e interface desenvolvidas em conjunto",
          "text": "Reorganizei hubs, páginas de detalhe, listas, conteúdo normativo e jornadas de serviço ao longo do desenho da interface. Os componentes são independentes do conteúdo de cada página, com variações e estados registrados nas telas e comportamentos alinhados com Engenharia."
        },
        {
          "title": "IA como apoio, com critérios definidos por mim",
          "text": "Utilizei o ChatGPT em pesquisa, síntese, organização de conteúdo, alternativas de arquitetura e microcopy. Cada sugestão foi confrontada com o contexto e os perfis de público: contestei agrupamentos, defini os critérios e refinei as decisões da proposta."
        },
        {
  "title": "Reclamação iniciada por triagem, não por formulário",
  "text": "A jornada anterior levava diretamente a um formulário extenso. Redesenhei a entrada com três perguntas de triagem em uma única tela, que direcionam ao formulário adequado. O preenchimento foi distribuído em etapas, com materiais de apoio e ajuda contextual.",
  "researchNote": "Referência: NN/g, Progressive Disclosure e Onboarding Tutorials vs. Contextual Help. Apoio à organização em etapas e à ajuda contextual, sem resultado medido no CONAR."
},
        {
          "title": "Acesso à reclamação em todo o site",
          "text": "Blocos recorrentes com a ação “Fazer reclamação” aparecem nas páginas institucionais e de suporte. No rodapé, a ação tem o mesmo peso visual de “Sobre” e “Decisões”, o que cria pontos de acesso à jornada em diferentes áreas do site."
        },
        {
  "title": "Leitura orientada para textos normativos extensos",
  "text": "Para o acervo normativo, propus leitura por capítulos, índice lateral (em painel recolhível no mobile) e barra de progresso, para facilitar a localização de trechos e a orientação durante a leitura. Esses recursos ficaram fora do MVP.",
  "researchNote": "Referência: NN/g, Table of Contents, para acesso direto a seções de textos longos."
},
        {
          "title": "Estrutura própria para suporte e notícias",
          "text": "Na área de suporte, organizei os contatos em cards padronizados, com formulário integrado à página. Em notícias, estruturei a listagem por categoria e as páginas de detalhe."
        }
      ],
      "imageLabel": "Telas do projeto: CONAR",
      "gallery": {
  "overviewImage": "./uploads/imagens/conar-components-desktop-f9d0fbd0b5-3840.webp",
  "overviewSrcSet": "./uploads/imagens/conar-components-desktop-f9d0fbd0b5-768.webp 768w, ./uploads/imagens/conar-components-desktop-f9d0fbd0b5-1536.webp 1536w, ./uploads/imagens/conar-components-desktop-f9d0fbd0b5-2688.webp 2688w, ./uploads/imagens/conar-components-desktop-f9d0fbd0b5-3840.webp 3840w",
  "researchNote": "Referência: Figma, Measuring the value of design systems (2019): tarefas de design concluídas 34% mais rapidamente com um DS atualizado e adequado à tarefa.",
  "overviewCaption": "A biblioteca reúne headers para diferentes contextos, além de botões e campos com variações e estados, reutilizáveis na composição de novas páginas.",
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
  "headersCaption": "Três headers construídos para contextos distintos (home, páginas internas e páginas de serviço), com a mesma base de identidade visual.",
  "buttonsImg": "https://res.cloudinary.com/yifv9ona/image/upload/v1784747377/ButtonsExamples_empyao.png",
  "buttonsCaption": "Variantes primary, secondary, ghost e outline, com opção de ícone à esquerda/direita, tamanho medium (mobile)/large (desktop) e estado default/disabled. Componente construído com properties do tipo boolean, text, instance swap e variants.",
  "inputs": [
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747876/Desktop_-_Active_zik07f.png",
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747877/Desktop_-_Helper-Inactive_gzxnfk.png",
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747877/Mobile_-_Active_fpe4n7.png",
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747878/Mobile_-_Inactive_crssc2.png"
  ],
  "inputsCaption": "Estados de campo com helper contextual, ativo (com orientação visível) e inativo. É o mesmo padrão usado nos helpers da jornada de Queixas, como a instrução do modo “meio de comunicação”.",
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
    "Entreguei a proposta de arquitetura orientada por intenção de uso, a jornada de queixas em etapas e a UI final em cerca de três semanas. A proposta foi aprovada internamente sem solicitação de alterações e encaminhada ao cliente. O case mostra a proposta completa. Na implementação, eu mesma repriorizei a arquitetura e os fluxos para caber no tempo de desenvolvimento disponível, e o site foi ao ar em 2026.",
    "Resultado esperado: como a nova arquitetura organiza o site pelo que cada público vem fazer, e não por áreas e acervos, a expectativa é que cada público encontre o caminho certo já na primeira escolha. Na jornada de queixas, a triagem e o preenchimento em etapas devem reduzir as dúvidas sobre quando e como reclamar e levar mais pessoas ao formulário adequado. Para medir, eu aplicaria testes de navegação com tarefas de cada público, observando o sucesso na primeira escolha e o tempo até encontrar o conteúdo. Nas reclamações, compararia com o formulário anterior a taxa de conclusão das reclamações iniciadas e o abandono durante o preenchimento, para validar se a ajuda contextual é suficiente."
  ],
      "resultList": [],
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
  "intro": "Ações à esquerda; ajuda, status e orientações à direita. Criei esse padrão e o apliquei em cotação, apólices e endossos.",
  "requestLabel": "Solicitar uma cotação",
  "analysisLabel": "Padrão de ação e feedback",
  "requestTitle": "De um formulário extenso a uma jornada em etapas",
  "requestIntro": "O fluxo original concentrava as informações da cotação em um formulário único e extenso. Em conjunto com UX, organizamos o preenchimento em etapas, com ajuda ao longo do percurso. Desenhei as interfaces.",
  "requestPoints": [
    {
      "title": "Preenchimento em etapas",
      "text": "As informações exigidas para a cotação foram distribuídas ao longo de uma sequência, permitindo apresentar os campos conforme o avanço no fluxo."
    },
    {
      "title": "Ajuda no contexto da tarefa",
      "text": "Explicações de termos técnicos, como “tomador”, aparecem no momento do preenchimento, sem exigir que o usuário saia da jornada para buscar orientação."
    }
  ],
  "requestImage": "./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-3840.webp",
  "requestSrcSet": "./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-768.webp 768w, ./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-1536.webp 1536w, ./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-2688.webp 2688w, ./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-3840.webp 3840w",
  "requestAlt": "Telas da jornada de cotação da Junto Seguros, com preenchimento em etapas e ajuda contextual.",
  "analysisResearchNote": "Referência: NN/g, Consistency and Standards. Apoio qualitativo à consistência de padrões e posições entre telas. A pesquisa não mede os efeitos desse padrão na Junto Seguros.",
  "analysisTitle": "Uma referência comum para agir e acompanhar",
  "analysisIntro": "Criei o padrão de ação e feedback considerando a densidade e a linguagem técnica do conteúdo da Junto Seguros. Mesmo organizado em etapas com UX, o preenchimento da cotação continuava exigindo várias informações. Mantive as ações à esquerda e a ajuda, os status e as orientações à direita para oferecer uma referência estável de onde agir e onde consultar apoio.\n\nApliquei essa organização também em apólices e endossos. A intenção era que, ao revisar, editar ou acompanhar uma solicitação, o usuário pudesse reconhecer onde encontrar cada tipo de informação, preservando a familiaridade entre as tarefas.",
  "analysisPoints": [
    {
      "title": "O padrão no acompanhamento da análise",
      "text": "Trabalhei com UX na definição dessa experiência e desenhei os estados visuais do acompanhamento da cotação. As etapas e os status apresentam o andamento da análise, com orientações correspondentes a cada situação."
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
    "A Junto Seguros é especializada em seguro garantia B2B. Na plataforma, profissionais realizam cotações, acompanham análises, gerenciam apólices e solicitam endossos, lidando com informações contratuais e terminologia técnica.",
    "A Try foi contratada para redesenhar essa jornada. O desafio era organizar informações densas, orientar o preenchimento e comunicar com clareza o estado de cada cotação, análise e emissão."
  ],
      "tarefa": [
        "Desenvolver o design de interface e colaborar com UX nas decisões e na organização das jornadas da plataforma. Após a entrega da proposta de redesign pela Try, continuar como única designer alocada durante a implementação, acompanhando ajustes de UX/UI e articulando demandas e decisões entre cliente e agência."
      ],
      "actions": [
  {
    "title": "Onboarding com product tour",
    "text": "No primeiro acesso, um product tour apresenta os recursos e os pontos-chave da plataforma. Desenhei as interfaces, com tooltips e overlays associados às funcionalidades."
  },
  {
    "title": "Posições fixas para ações e informações de apoio",
    "text": "Criei um padrão aplicado a todas as funcionalidades: ações à esquerda; ajuda, status e orientações à direita. Em cotação, apólices e endossos, o usuário encontra sempre no mesmo lugar onde agir e onde consultar apoio."
  },
  {
    "title": "Cotação organizada em etapas",
    "text": "Em conjunto com UX, dividimos o formulário extenso de cotação em etapas. Desenhei as interfaces de preenchimento, com explicações de termos técnicos, como “tomador”, no momento em que aparecem."
  },
  {
    "title": "Visibilidade sobre o andamento da análise",
    "text": "Em conjunto com UX, definimos a experiência de acompanhamento da análise. Desenhei os estados do painel, com etapas, status e orientações para cada situação, para que o usuário saiba o andamento e a próxima ação."
  },
  {
    "title": "Dados da apólice reunidos em uma tela",
    "text": "Reuni tomador, reclamante, modalidade, cobertura, vigência e valores em uma interface com o status do processo e acesso à documentação."
  },
  {
    "title": "Gestão consolidada de endossos",
    "text": "Desenhei o gerenciamento de endossos com listagem consolidada, status de cada solicitação e acompanhamento das etapas de análise e emissão."
  },
  {
    "title": "Visão geral da conta",
    "text": "O dashboard apresenta os principais números e status da conta. Desenhei também os estados vazio e preenchido."
  },
  {
    "title": "Continuidade do design na implementação",
    "text": "Após a entrega da proposta pela Try, permaneci como única designer alocada na implementação. Resolvi ajustes de UX/UI, como o do dashboard, revisei a aplicação dos padrões visuais aprovados e articulei demandas e decisões entre a Junto Seguros e a agência."
  }
],
      "imageLabel": "",
      "resultadoPara": [
    "Entreguei as interfaces de cotação, acompanhamento da análise, apólices e endossos, com um padrão de ação e feedback comum a elas, e acompanhei a implementação. A plataforma está em operação."
  ],
      "resultList": [],
      "note": "",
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
      cardAreas: ["Arquitetura da informação", "Jornada de orçamento (RFQ)", "Benchmarking"],
      cardSummary: {"problem": "Uma empresa de brindes corporativos que vende por orçamento não tinha e-commerce, e atende tanto compradores experientes quanto pessoas pouco familiarizadas com esse mercado.", "need": "Um catálogo fácil de navegar e um caminho claro da escolha do produto até a solicitação de orçamento ao comercial.", "solution": "A partir de benchmark competitivo e proto-personas, defini a taxonomia do catálogo, com categorias, subcategorias e navegação facetada (filtros combináveis, como material). Desenhei o fluxo de RFQ com faixas de quantidade e preço por faixa na PDP, no carrinho e no painel de orçamento, e entreguei UI e biblioteca de componentes com variantes e estados; o e-commerce foi desenvolvido."},
      heroYear: "2025",
      title: "Potence",
      cardDescription: "E-commerce B2B de brindes corporativos: benchmarking, arquitetura da informação, jornada de orçamento (RFQ) para diferentes quantidades e UI final.",
      cardImage: "./uploads/imagens/potence-thumbcard-daf66444e0-2688.webp",
      subtitle: "E-commerce B2B de brindes corporativos · Freela",
      tags: "Benchmarking · Arquitetura da informação · Design de interface · IA aplicada ao design",
      situacao: [
    "A Potence precisava de um e-commerce B2B de brindes corporativos, com catálogo, opções de personalização e solicitação de orçamento ao comercial. O público incluía tanto compradores experientes quanto pessoas com pouca familiaridade com esse tipo de compra.",
    "No modelo anterior, cada orçamento valia para uma única quantidade, e o comercial precisava contatar cada lead para negociar outros volumes.",
    "No projeto freelance, conduzi a pesquisa de referências, a arquitetura da informação, os fluxos, os wireframes e o desenho das interfaces."
  ],
      tarefa: [
  "Estruturar a experiência do e-commerce, da descoberta dos produtos à solicitação de orçamento, e desenvolver a UI e a biblioteca de componentes para a entrega ao desenvolvimento."
],
      actions: [
  {
    "title": "Referências de mercado e hipóteses de público",
    "text": "Analisei concorrentes do nicho e grandes e-commerces. Nas homepages, mapeei a função e a ordem dos blocos, como banners comerciais, diferenciais, categorias e prova social. Para orientar a arquitetura e os fluxos, estruturei proto-personas como hipóteses sobre os compradores B2B."
  },
  {
    "title": "Categorias para produtos, filtros para atributos",
    "text": "A navegação de referência reunia produtos e atributos no mesmo nível. Reorganizei a estrutura em categorias e subcategorias, agrupando produtos relacionados; atributos como material passaram a ser filtros."
  },
  {
    "title": "Diferentes quantidades em um único orçamento",
    "text": "O comprador informa diferentes quantidades de um produto e as envia ao comercial em uma única solicitação. Desenhei esse fluxo na página de produto, no carrinho e no painel de orçamento."
  },
  {
    "title": "Padronização das imagens de produto",
    "text": "Defini um padrão para as imagens da listagem, para dar consistência ao catálogo e facilitar a comparação entre os itens."
  },
  {
    "title": "Formulário enxuto na etapa final",
    "text": "Reduzi o formulário da etapa final de 13 para 4 campos, mantendo só o essencial naquele momento, como o ICMS, que impacta o valor do orçamento."
  },
  {
    "title": "IA no processo",
    "text": "A partir do benchmarking e das categorias reais, usei IA para explorar alternativas de taxonomia e da jornada de orçamento. As decisões finais foram minhas."
  },
  {
    "title": "UI e biblioteca de componentes",
    "text": "As interfaces seguem a paleta amarela e preta do projeto e são baseadas no shadcn/ui. Organizei os componentes com variantes e estados para a entrega ao desenvolvimento."
  }
],
      highlightBlocks: [
  {
    "eyebrow": "Solicitação de orçamento para diferentes quantidades",
    "title": "Diferentes quantidades em uma mesma solicitação de orçamento",
    "text": "Compradores de brindes corporativos podem precisar de propostas para diferentes volumes do mesmo produto. Desenhei uma solicitação em que essas quantidades são informadas antes do envio, para que o comercial já receba os volumes de interesse e prepare os valores sem precisar voltar ao lead.\n\nNa página de produto, organizei as opções de personalização e as quantidades de interesse. No carrinho e no painel de orçamento, mantive a identificação dessas alternativas para dar continuidade à solicitação.",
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
    "eyebrow": "Arquitetura da informação",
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
      imageLabel: "Telas do projeto: Potence",
      resultadoPara: [
    "Desenhei o e-commerce da pesquisa de referências à UI, articulando a organização do catálogo com o fluxo de solicitação de orçamento ao comercial. O e-commerce está no ar.",
    "Resultado esperado: uma negociação mais curta, já que o comercial recebe todos os volumes de interesse na primeira solicitação, sem precisar voltar ao lead. Para medir, eu acompanharia o número de contatos por orçamento e o tempo entre a solicitação e o envio da proposta."
  ],
      resultList: [],
      note: "",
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
  "overviewCaption": "O painel de voos exemplifica a relação entre as quatro camadas: tokens globais, componentes core, biblioteca de Aeroportos e arquivos dos sites. A base compartilhada sustenta os padrões comuns, enquanto a biblioteca reúne componentes específicos da frente.\n\nNo exemplo dos campos, as propriedades e a documentação apresentam tipos de entrada, versões desktop e mobile, fundos claros e escuros, estados, labels e textos de apoio. Essas definições orientam a reutilização e a adaptação dos componentes pelos times.",
  "researchNote": "Referência: Figma, Measuring the value of design systems (2019): tarefas de design concluídas 34% mais rapidamente com um DS atualizado e adequado à tarefa. Percentual não medido na CCR.",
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
      "caption": "À esquerda, Bacacheri apresenta um header mais enxuto e uma home voltada a negócios, com Solicitar voo, Terminais de carga e conteúdo institucional. À direita, Curitiba reúne Voos e Guia para viajar na navegação, atalhos de chegada, mapa e serviços, além do painel de partidas e chegadas.",
      "full": "./uploads/imagens/ccr-validacao-desktop-4705f0889b-3840.webp",
      "original": "ccr-destaque1-negóciosecomercial-desktop.png",
      "mobileImage": "./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-1125.webp",
      "mobileSrcSet": "./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-375.webp 375w, ./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-750.webp 750w, ./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-1125.webp 1125w"
    }
  ],
  "title": "Alinhamento e validação das entregas",
  "intro": "Coordenei os retornos de validação das quatro frentes. Em Bacacheri, o alinhamento direto com o responsável pela unidade adequou as páginas a um aeroporto de negócios.",
  "flowLabel": "Fluxo de validação",
  "caseLabel": "Caso Bacacheri",
  "flowIntro": "",
  "steps": [
    {
      "title": "Registrar e organizar",
      "text": "Concentrava os retornos das quatro frentes na planilha de validação."
    },
    {
      "title": "Esclarecer e encaminhar",
      "text": "Alinhava dúvidas com os stakeholders e encaminhava cada ponto ao responsável. Quando a dúvida era sobre a operação da unidade, conversava diretamente com quem a gerenciava."
    },
    {
      "title": "Articular os ajustes",
      "text": "Com as informações esclarecidas, a responsável por UX Writing ajustava os textos e eu, a interface."
    },
    {
      "title": "Atualizar e validar",
      "text": "Registrava as atualizações na planilha para nova avaliação e liberação."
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
      "resultList": [],
      "subtitle": "Redesign da presença digital · Infraestrutura",
      tags: "Design Systems · Validação com stakeholders · Documentação de design · IA aplicada ao design",
      "metrics": [],
      "situacao": [
    "O redesign da presença digital da CCR envolvia quatro frentes: Rodovias, Aeroportos, Mobilidade e o institucional do grupo. Os sites precisavam compartilhar padrões, mas cada operação tinha necessidades próprias.",
    "Em Aeroportos, isso era evidente: a mesma estrutura precisava acomodar informações operacionais, painel de voos, áreas de negócios e conteúdo institucional, tanto em aeroportos comerciais quanto em um aeroporto de negócios. A aplicação dos textos nessas estruturas também exigia alinhamento entre Design e Conteúdo."
  ],
      "tarefa": [
        "Fui responsável pelas interfaces e pela biblioteca de Aeroportos e coordenei a revisão, os ajustes e a validação das entregas das quatro frentes. Também mantive e evoluí os padrões compartilhados do Design System."
],
      "actions": [
        {
          "title": "Base compartilhada, adaptada a cada aeroporto",
          "text": "Desenhei as interfaces de informações operacionais, painel de voos, áreas de negócios e conteúdo institucional a partir dos padrões compartilhados, com ajustes conforme a oferta de cada unidade."
        },
        {
          "title": "Biblioteca de Aeroportos no Design System",
          "text": "O Design System construído pelo time era organizado em camadas: tokens → core → times → sites. Criei a biblioteca de Aeroportos sobre essa base, combinando padrões comuns com componentes específicos da operação dos aeroportos.\n\nTambém contribuí para a evolução do sistema e documentei propriedades, variações, estados e comportamentos dos componentes."
        },
        {
          "title": "Automação na aplicação de conteúdo",
          "text": "O preenchimento das telas com o conteúdo final era manual. Automatizei parte desse processo: o Gemini convertia textos prontos do Google Docs em planilhas, as camadas do Figma seguiam os campos e um plugin aplicava os textos.\n\nEm parceria com Conteúdo, testei a aplicação nas telas piloto e estabeleci padrões de texto adequados aos componentes."
        },
        {
          "title": "Um fluxo de validação para quatro frentes",
          "text": "Coordenei a validação com stakeholders de Aeroportos, Mobilidade, Rodovias e Institucional, em conjunto com Design, Conteúdo e Engenharia. Centralizei os retornos, esclareci demandas, negociei e realizei ajustes, comuniquei prazos e alinhei a viabilidade técnica antes da liberação para desenvolvimento."
        }
      ],
      "imageBlocks": [],
      "imageLabel": "Telas do projeto: CCR Aeroportos",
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
          "text": "Acompanhei as entregas para desenvolvimento e revisei a implementação das interfaces, incluindo a experiência mobile. No Design QA, testei os fluxos de ponta a ponta, separei ajustes de interface da inserção de conteúdo e priorizei as correções por severidade, conforme o impacto nas ações principais da jornada."
        }
      ],
      "imageLabel": "Telas do projeto: Bauducco",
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
        "Design challenge"
      ],
      "cardDescription": "Design challenge para a gestão de escalas em comunidades de senior living: regras de tempo para confirmar turnos, substituição por ranking e os fluxos de quem organiza e de quem cumpre a escala.",
      "title": "AllieHealth",
      "subtitle": "Design challenge · Escalas de cuidadores em senior living · Mobile",
      "tags": "Definição de problemas · Fluxos de usuário · Design challenge",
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
        "Este case é um design challenge do processo seletivo da AllieHealth para uma vaga de designer. A startup de saúde desenvolvia uma ferramenta de escalas para comunidades de senior living: residências para pessoas acima de 65 anos, onde cuidadores contratados por hora apoiam a rotina dos moradores. O desafio partia de um briefing da empresa.",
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
          "text": "Incluí no app do caregiver um controle “disponível para turnos de última hora”. Ele responde à pergunta do briefing sobre capacidade extra e define quem entra no ranking quando um turno fica sem cobertura."
        },
        {
          "title": "Wireframes e conceito visual",
          "text": "Desenhei wireframes mobile para os dois perfis e um conceito em alta fidelidade: convite com contagem regressiva, notificação ao vivo na tela de bloqueio (Live Activities no iOS), card de turno que continua visível depois da confirmação, painel do scheduler por janela de turno e perfil do caregiver."
        }
      ],
      "highlightBlocks": [
        {
          "eyebrow": "Regras de tempo",
          "title": "Quatro horas para confirmar, com a substituição preparada antes do fim do prazo",
          "text": "Cada convite de turno abre uma janela de 4 horas. Se o caregiver aceita nas duas primeiras horas, o turno entra na escala. Se não responde, o sistema insiste em etapas: notificação push, primeiro alerta sonoro e, uma hora depois, um segundo alerta com um aviso sobre o que acontece se o turno não for confirmado.\n\nDurante os alertas, o sistema já começa a ranquear caregivers disponíveis, com critérios como horas trabalhadas no mês e distância. Quando o prazo termina, o turno é cancelado automaticamente e a substituição sugerida está pronta para o scheduler aprovar ou trocar. A decisão final continua com o scheduler. O sistema reduz o intervalo entre a falta de resposta e a nova cobertura.\n\nOs tempos são premissas do exercício, e as regras são uma proposta de design sem validação com usuários.",
          "placeholderLabel": "Imagem em breve: Telas do caregiver na janela de 4 horas"
        },
        {
          "eyebrow": "Visão do scheduler",
          "title": "O estado de cada turno no centro do painel",
          "text": "Parti da pergunta que o briefing atribuía ao scheduler: quais turnos estão garantidos e quais ainda dependem de resposta. Organizei a tela inicial por janela de turno (07h–15h, 15h–23h, 23h–07h). Cada janela mostra caregivers em turno, turnos confirmados, convites pendentes e substituições a aprovar.\n\nOs estados que as regras de tempo produzem no app do caregiver aparecem aqui como pendências do scheduler. Uma área de substituições reúne os turnos sem cobertura e a sugestão do sistema, que o scheduler pode seguir ou trocar.",
          "placeholderLabel": "Imagem em breve: Painel do scheduler por janela de turno"
        }
      ],
      "imageLabel": "Telas do projeto: AllieHealth",
      "resultadoPara": [
    "Apresentei a proposta na entrevista com a equipe da AllieHealth. O trabalho se concentra na definição das regras e dos estados que conectam os dois perfis.",
    "Resultado esperado, segundo a meta do briefing: menos turnos sem cobertura e menos horas extras. Para medir, eu acompanharia a proporção de turnos confirmados dentro da janela de 4 horas, os turnos que ficaram descobertos e as horas extras por mês."
  ],
      "resultList": [],
      "note": ""
    },

    genial: {
      cardAreas: ["Design de interface", "Bibliotecas de componentes", "Documentação de design"],
      cardDescription: "Interfaces para site institucional e experiência trader, biblioteca de componentes e construção em equipe do blog editorial.",
      title: "Genial",
      subtitle: "Site institucional, versão trader e blog · Corretora",
      tags: "Design de interface · Bibliotecas de componentes · Documentação de design",
      situacao: [
        "A Genial Investimentos é uma corretora com posicionamento voltado à democratização dos investimentos, do investidor iniciante ao trader experiente. A empresa precisava de uma presença digital estruturada que atendesse simultaneamente a dois perfis muito distintos.",
        "O projeto contemplava o site institucional, uma experiência dedicada à audiência trader e uma biblioteca de componentes construída do zero. Depois, com o crescimento editorial da empresa, surgiu a demanda de estruturar o blog, um canal de altíssimo volume e diversidade de formatos.",
      ],
      tarefa: ["Atuar como designer de UI cobrindo a interface do site institucional (com foco em acessibilidade para iniciantes), a versão trader (para usuários avançados), a criação de uma biblioteca de componentes do zero e o UX/UI do blog."],
      actions: [
        { title: "Site institucional para duas audiências", text: "Interface para atender iniciantes e experientes sem perder credibilidade: navegação por tipo de produto, seção educativa 'Como investir' como porta de entrada, simulador de investimentos e destaque para o cartão vinculado à conta." },
        { title: "Espaço Trader", text: "Experiência separada, com linguagem própria (corretagem zero, plataformas profissionais sem custo e ferramentas para mercado futuro e alta frequência), comunicando eficiência e especialização, sem o tom didático da versão institucional." },
        { title: "Design library construída do zero", text: "Sistema de cores, tipografia, ícones, estados, padrões de layout e documentação para handoff: um trabalho técnico denso que serviu de base para a consistência de todos os produtos." },
        { title: "Blog com conteúdo denso e diverso", text: "Taxonomia por categoria e por tipo de produto financeiro, diferenciação visual entre formatos (artigo, vídeo, podcast, live), hierarquia de home sem sobrecarga e experiência de leitura adequada a conteúdo longo." },
      ],
      imageLabel: "Telas do projeto: Genial Investimentos",
      resultadoPara: ["Por ser um projeto do início da trajetória na Try, o resultado documentável é qualitativo, sem acesso a métricas do período."],
      resultList: [
        "Site institucional e blog publicados e em operação (genialinvestimentos.com.br).",
        "Dois produtos com posicionamentos distintos (institucional e trader) e identidade consistente.",
        "Biblioteca de UI construída do zero, documentada e pronta para uso.",
        "Blog com estrutura editorial capaz de suportar múltiplos formatos e alta densidade de conteúdo.",
      ],
      note: "Projeto do início da trajetória na Try (2021–2022). O valor no portfólio está nos fundamentos técnicos construídos desde cedo.",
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
      tarefa: ["Projetar a UX e a UI das funcionalidades principais (telas operacionais do painel, importação de cardápio, configuração de pagamentos e relatórios financeiros), além das páginas da landing page do produto."],
      actions: [
        { title: "Gestão de pedidos", text: "Tela central de operação do lojista: acompanhamento e gestão dos pedidos em tempo real, com status imediato e ações rápidas para o contexto de alto fluxo do food service." },
        { title: "Importação de cardápio via planilha", text: "Onboarding para reduzir a fricção do cadastro inicial, um dos principais pontos de abandono: upload do arquivo, identificação automática de campos, mapeamento coluna a coluna e importação direta com confirmação visual." },
        { title: "Listagem e definição de produtos", text: "Gestão do cardápio (listagem, edição de item e estado de carregamento) pensada para facilitar edições pontuais no dia a dia." },
        { title: "Configuração de PIX", text: "Dashboard de chave PIX com múltiplos estados, transmitindo segurança e clareza de instrução para um usuário não técnico." },
        { title: "Relatórios e valores", text: "Dashboard financeiro com relatório de recebimentos, extrato por período e visão de resultados via PIX, apoiando a decisão do pequeno empresário." },
        { title: "Landing page", text: "Páginas Principal, Funcionalidades, Casos de Uso, Depoimentos e Footer, com foco em conversão para o pequeno empresário." },
      ],
      imageLabel: "Telas do projeto: Fabi Delivery",
      resultadoPara: ["Por se tratar do primeiro emprego, em startup em estágio inicial, não há métricas de negócio. O resultado está no escopo entregue e no raciocínio de produto que ele representa."],
      resultList: [
        "Plataforma publicada e disponível nas lojas de aplicativos.",
        "Importação via planilha entregue como solução de ativação, para reduzir o principal ponto de fricção do cadastro.",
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
