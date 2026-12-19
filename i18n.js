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
        homeTitle: "Louise Vergilio | Product Designer",
        homeDescription: "Portfólio de Louise Vergilio, Product Designer em São Paulo.",
        aboutTitle: "Sobre | Louise Vergilio",
        aboutDescription: "Sobre Louise Vergilio, Product Designer: como trabalha e experiência.",
      },
      nav: {
        main: "Principal",
        about: "Sobre",
        linkedin: "LinkedIn",
        language: "Linguagem",
        menu: "Menu",
        backHome: "Voltar para a home",
        openMenu: "Abrir menu",
        closeMenu: "Fechar menu",
        navigate: "Navegue",
      },
      home: {
        location: "Product Designer & UX/UI Designer, Brasil",
        headline: "Produtos digitais pensados\nno conjunto, desenhados\nnos detalhes.",
        intro: "Oiê, sou a Louise! Há mais de 6 anos levando ideias do primeiro problema até o produto no ar.",
        selectedProjects: "Projetos selecionados",
        about: {
          title: "Sobre",
          statement: "Organizo a complexidade para que o próximo passo fique claro, para quem usa e para quem constrói.",
          paragraphs: [
            "Começo questionando o pedido. Investigo o contexto e cruzo pesquisa, referências e as necessidades de cada público até entender qual problema precisa ser resolvido. Meu trabalho é encontrar a causa, não só responder ao sintoma.",
            "Minha experiência inclui produtos financeiros, plataformas B2B e SaaS, e-commerce, sites institucionais e sistemas internos. Minha atuação vai do discovery ao lançamento e inclui Design Systems e Design QA da implementação.",
          ],
          tags: [
            "Desk research e benchmarking",
            "Definição de problema",
            "Arquitetura da informação",
            "Fluxos e jornadas",
            "Design de interface",
            "Design Systems e tokens",
            "Validação com stakeholders",
            "Acessibilidade em interfaces",
            "IA aplicada ao design",
            "Handoff e QA",
          ],
        },
        experience: {
          title: "Experiência",
          rows: [
            { role: "Product Designer", company: "Freelance", period: "Desde 2020" },
            { role: "Product Designer", company: "GALERIA.Ag", period: "2025 a 2026" },
            { role: "UX/UI Designer", company: "Try Consultoria", period: "2021 a 2024" },
            { role: "UX/UI Designer", company: "Fabapp", period: "2020 a 2021" },
            { role: "Especialista em Biologia Molecular", company: "Hospital das Clínicas (FMUSP)", period: "2018 a 2019" },
          ],
        },
      },
      casePage: {
        skip: "Pular para o conteúdo",
        nextCase: "Próximo projeto",
        situation: "Situação",
        task: "Tarefa",
        action: "Ação",
        result: "Resultados",
        otherCases: "Outros projetos",
        showcaseAlt: "Tela vitrine do case",
        notFoundTitle: "Projeto não encontrado",
        notFoundText: "O endereço não corresponde a nenhum projeto deste portfólio.",
        notFoundCta: "Voltar para a home",
      },
      footer: {
        emailCopied: "E-mail copiado com sucesso!",
        place: "São Paulo, Brasil · UTC−3",
        backToTop: "Voltar ao topo",
        discover: "Conheça",
        email: "E-mail",
        copyEmail: "Copiar e-mail",
      },
    },
    en: {
      meta: {
        homeTitle: "Louise Vergilio | Product Designer",
        homeDescription: "Louise Vergilio’s product design portfolio: selected work, decisions and outcomes.",
        aboutTitle: "About | Louise Vergilio",
        aboutDescription: "About Louise Vergilio, Product Designer: approach and experience.",
      },
      nav: {
        main: "Main",
        about: "About",
        linkedin: "LinkedIn",
        language: "Language",
        menu: "Menu",
        backHome: "Back to home",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        navigate: "Navigate",
      },
      home: {
        location: "Product Designer & UX/UI Designer, Brazil",
        headline: "Digital products shaped\nby the big picture, crafted\ndown to the details.",
        intro: "Hi, I’m Louise! For 6+ years taking ideas from the first problem to the live product.",
        selectedProjects: "Selected work",
        about: {
          title: "About",
          statement: "I organize complexity so the next step is clear, for the people who use it and the people who build it.",
          paragraphs: [
            "I start by questioning the request. I investigate the context and cross-reference research, references and the needs of each audience until I understand which problem needs solving. My job is to find the cause, not just respond to the symptom.",
            "My experience spans financial products, B2B and SaaS platforms, e-commerce, institutional websites and internal systems. I work from discovery through launch, including design systems and Design QA of the implementation.",
          ],
          tags: [
            "Desk research and benchmarking",
            "Problem definition",
            "Information architecture",
            "Flows and journeys",
            "Interface design",
            "Design Systems and tokens",
            "Validation with stakeholders",
            "Accessibility in interfaces",
            "AI applied to design",
            "Handoff and QA",
          ],
        },
        experience: {
          title: "Experience",
          rows: [
            { role: "Product Designer", company: "Freelance", period: "Since 2020" },
            { role: "Product Designer", company: "GALERIA.Ag", period: "2025 to 2026" },
            { role: "UX/UI Designer", company: "Try Consultoria", period: "2021 to 2024" },
            { role: "UX/UI Designer", company: "Fabapp", period: "2020 to 2021" },
            { role: "Molecular Biology Specialist", company: "Hospital das Clínicas (FMUSP)", period: "2018 to 2019" },
          ],
        },
      },
      casePage: {
        skip: "Skip to content",
        nextCase: "Next project",
        situation: "Context",
        task: "Challenge",
        action: "Approach",
        result: "Outcome",
        otherCases: "More projects",
        showcaseAlt: "Case study showcase screen",
        notFoundTitle: "Project not found",
        notFoundText: "This address doesn’t match any project in this portfolio.",
        notFoundCta: "Back to home",
      },
      footer: {
        emailCopied: "Email copied!",
        place: "São Paulo, Brazil · UTC−3",
        backToTop: "Back to top",
        discover: "Get to know me",
        email: "Email",
        copyEmail: "Copy email",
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

  function aboutHref(lang) {
    if (isLocalFile || isLocalPreview) return "Sobre.dc.html" + ((lang || language) === "en" ? "?lang=en" : "");
    return (lang || language) === "en" ? "/en/about" : "/sobre";
  }

  // A página "Sobre" tem um endereço por idioma; os caminhos limpos estão em _redirects.
  var isAbout = /(?:^|\/)(?:sobre|about)(?:\.dc\.html|\.dc)?\/?$/i.test(window.location.pathname);

  function languageHref(lang) {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get("case");
    if (slug) return caseHref(slug, lang);
    return isAbout ? aboutHref(lang) : homeHref(lang);
  }

  function setMeta(options) {
    options = options || {};
    var title = options.title || get(isAbout ? "meta.aboutTitle" : "meta.homeTitle");
    var description = options.description || get(isAbout ? "meta.aboutDescription" : "meta.homeDescription");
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
    aboutHref: aboutHref,
    isAbout: isAbout,
    languageHref: languageHref,
    setMeta: setMeta,
  };

  setMeta();
})();
