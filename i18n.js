(function () {
  "use strict";

  var queryLanguage = new URLSearchParams(window.location.search).get("lang");
  var isLocalFile = window.location.protocol === "file:";
  var isLocalPreview = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname)
    || /^(10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/.test(window.location.hostname);
  var isEnglish = queryLanguage === "en" || /^\/en(?:\/|$)/.test(window.location.pathname);
  var language = isEnglish ? "en" : "pt";

  var messages = {
    pt: {
      meta: {
        homeTitle: "Louise Vergilio — Product Designer",
        homeDescription: "Portfólio de Louise Vergilio, Product Designer em São Paulo.",
      },
      home: {
        location: "Product Designer · São Paulo",
        headline: "Produtos digitais pensados no conjunto e desenhados nos detalhes.",
        intro: "Oiê, eu sou Louise Vergilio, Product Designer com mais de 6 anos de experiência em produtos digitais. Trabalho do entendimento do problema ao desenho das interfaces, organizando informações, construindo fluxos e criando ou evoluindo Design Systems. Aqui compartilho minhas contribuições, as decisões por trás delas e as entregas de cada projeto.",
        brands: "Marcas com que já trabalhei",
        selectedProjects: "Projetos selecionados",
        otherProjects: "Outros projetos",
        viewProject: "Ver projeto completo",
        cardProblem: "Problema",
        cardNeed: "Necessidades",
        cardSolution: "Solução",
      },
      casePage: {
        back: "Voltar",
        situation: "Situação",
        task: "Tarefa",
        action: "Ação",
        result: "Resultado",
        otherCases: "Outros cases",
        code: "Código",
        viewProject: "Ver projeto",
        showcaseAlt: "Tela vitrine do case",
        showcaseSoon: "Tela vitrine do case (em breve)",
        notFoundTitle: "Projeto não encontrado",
        notFoundText: "O endereço não corresponde a nenhum projeto deste portfólio.",
        notFoundCta: "Voltar para a home",
      },
      footer: {
        emailCopied: "E-mail copiado com sucesso!",
        backToTop: "Voltar ao topo",
      },
    },
    en: {
      meta: {
        homeTitle: "Louise Vergilio — Product Designer",
        homeDescription: "Louise Vergilio’s product design portfolio: selected work, decisions and outcomes.",
      },
      home: {
        location: "Product Designer · São Paulo, Brazil",
        headline: "Digital products shaped by the big picture and crafted down to the details.",
        intro: "Hi, I’m Louise Vergilio, a Product Designer with over 6 years of experience in digital products. My work spans understanding the problem and designing interfaces, organizing information, building flows, and creating or evolving Design Systems. Here I share my contributions, the decisions behind them, and the deliverables for each project.",
        brands: "Brands I’ve worked with",
        selectedProjects: "Selected work",
        otherProjects: "More projects",
        viewProject: "View full case study",
        cardProblem: "Problem",
        cardNeed: "Needs",
        cardSolution: "Solution",
      },
      casePage: {
        back: "Back",
        situation: "Context",
        task: "Challenge",
        action: "Approach",
        result: "Outcome",
        otherCases: "More case studies",
        code: "Code",
        viewProject: "View case study",
        showcaseAlt: "Case study showcase screen",
        showcaseSoon: "Case study showcase screen (coming soon)",
        notFoundTitle: "Project not found",
        notFoundText: "This address doesn’t match any project in this portfolio.",
        notFoundCta: "Back to home",
      },
      footer: {
        emailCopied: "Email copied!",
        backToTop: "Back to top",
      },
    },
  };

  function get(path) {
    return path.split(".").reduce(function (value, key) {
      return value && value[key];
    }, messages[language]);
  }

  function caseHref(slug, lang) {
    if (isLocalFile || isLocalPreview) {
      return "Case.dc.html?case=" + encodeURIComponent(slug) + ((lang || language) === "en" ? "&lang=en" : "");
    }
    return (lang || language) === "en"
      ? "/en/case/?case=" + encodeURIComponent(slug)
      : "/case/?case=" + encodeURIComponent(slug);
  }

  function homeHref(lang) {
    if (isLocalFile || isLocalPreview) return "index.html" + ((lang || language) === "en" ? "?lang=en" : "");
    return (lang || language) === "en" ? "/en/" : "/";
  }

  function languageHref(lang) {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get("case");
    return slug ? caseHref(slug, lang) : homeHref(lang);
  }

  function setMeta(options) {
    options = options || {};
    var title = options.title || get("meta.homeTitle");
    var description = options.description || get("meta.homeDescription");
    document.documentElement.lang = language === "en" ? "en" : "pt-BR";
    document.title = title;

    var descriptionNode = document.querySelector('meta[name="description"]');
    if (!descriptionNode) {
      descriptionNode = document.createElement("meta");
      descriptionNode.name = "description";
      document.head.appendChild(descriptionNode);
    }
    descriptionNode.content = description;

    ["pt-BR", "en", "x-default"].forEach(function (hreflang) {
      var selector = 'link[rel="alternate"][hreflang="' + hreflang + '"]';
      var node = document.querySelector(selector) || document.createElement("link");
      node.rel = "alternate";
      node.hreflang = hreflang;
      node.href = new URL(languageHref(hreflang === "en" ? "en" : "pt"), window.location.href).href;
      if (!node.parentNode) document.head.appendChild(node);
    });

    var canonical = document.querySelector('link[rel="canonical"]') || document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = new URL(languageHref(language), window.location.href).href;
    if (!canonical.parentNode) document.head.appendChild(canonical);
  }

  window.PORTFOLIO_I18N = {
    language: language,
    isEnglish: isEnglish,
    messages: messages[language],
    get: get,
    caseHref: caseHref,
    homeHref: homeHref,
    languageHref: languageHref,
    setMeta: setMeta,
  };

  setMeta();
})();
