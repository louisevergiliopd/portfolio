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
        location: "Product Designer & UX/UI Designer, Brasil",
        headline: "Produtos digitais pensados no conjunto, desenhados nos detalhes.",
        intro: "Oiê, sou a Louise! Há mais de 6 anos levando ideias do primeiro problema até o produto no ar.",
        brands: "Marcas com que já trabalhei",
        selectedProjects: "Projetos selecionados",
        otherProjects: "Outros projetos",
        about: {
          title: "Sobre",
          statement: "Organizo a complexidade para que o próximo passo fique claro, para quem usa e para quem constrói.",
          paragraphs: [
            "Começo questionando o pedido. Investigo o contexto e cruzo pesquisa, referências e as necessidades de cada público até entender qual problema precisa ser resolvido. Meu trabalho é encontrar a causa, não só responder ao sintoma.",
            "Minha experiência inclui produtos financeiros, plataformas B2B e SaaS, e-commerce, sites institucionais e sistemas internos, da arquitetura da informação e dos Design Systems até o QA e o go-live.",
          ],
          tags: [
            "Desk research e benchmarking",
            "Definição de problema",
            "Arquitetura da informação",
            "Fluxos e jornadas",
            "Interface",
            "Design Systems e tokens",
            "Validação com stakeholders",
            "Acessibilidade em interfaces",
            "Handoff e QA",
          ],
        },
        experience: {
          title: "Experiência",
          rows: [
            { role: "Product Designer", company: "Freelance", period: "2020 — atual" },
            { role: "Product Designer", company: "GALERIA.Ag", period: "2025 — 2026" },
            { role: "UX/UI Designer", company: "Try Consultoria", period: "2021 — 2024" },
            { role: "UX/UI Designer", company: "Fabapp", period: "2020 — 2021" },
          ],
        },
        viewProject: "Ver projeto completo",
        cardProblem: "Problema",
        cardNeed: "Necessidades",
        cardSolution: "Solução",
        previousProject: "Projeto anterior",
        nextProject: "Próximo projeto",
      },
      casePage: {
        back: "Voltar",
        situation: "Situação",
        task: "Tarefa",
        action: "Ação",
        result: "Resultados",
        otherCases: "Outros projetos",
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
        location: "Product Designer & UX/UI Designer, Brazil",
        headline: "Digital products shaped by the big picture, crafted down to the details.",
        intro: "Hi, I’m Louise! For 6+ years taking ideas from the first problem to the live product.",
        brands: "Brands I’ve worked with",
        selectedProjects: "Selected work",
        otherProjects: "More projects",
        about: {
          title: "About",
          statement: "I organize complexity so the next step is clear, for the people who use it and the people who build it.",
          paragraphs: [
            "I start by questioning the request. I investigate the context and cross-reference research, references and the needs of each audience until I understand which problem needs solving. My job is to find the cause, not just respond to the symptom.",
            "My experience spans financial products, B2B and SaaS platforms, e-commerce, institutional sites and internal systems, from information architecture and Design Systems to QA and go-live.",
          ],
          tags: [
            "Desk research and benchmarking",
            "Problem definition",
            "Information architecture",
            "Flows and journeys",
            "Interface",
            "Design Systems and tokens",
            "Validation with stakeholders",
            "Accessibility in interfaces",
            "Handoff and QA",
          ],
        },
        experience: {
          title: "Experience",
          rows: [
            { role: "Product Designer", company: "Freelance", period: "2020 — present" },
            { role: "Product Designer", company: "GALERIA.Ag", period: "2025 — 2026" },
            { role: "UX/UI Designer", company: "Try Consultoria", period: "2021 — 2024" },
            { role: "UX/UI Designer", company: "Fabapp", period: "2020 — 2021" },
          ],
        },
        viewProject: "View full case study",
        cardProblem: "Problem",
        cardNeed: "Needs",
        cardSolution: "Solution",
        previousProject: "Previous project",
        nextProject: "Next project",
      },
      casePage: {
        back: "Back",
        situation: "Context",
        task: "Challenge",
        action: "Approach",
        result: "Outcome",
        otherCases: "More projects",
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
