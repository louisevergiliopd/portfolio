(function () {
  "use strict";
  if (!window.CASES_DATA || !window.PORTFOLIO_I18N || !window.PORTFOLIO_I18N.isEnglish) return;

  var en = {
    minhaxbz: {
      cardImageSrcSet: "./uploads/imagens/minhaxbz-thumbcard-4f852fca28-768.webp 768w, ./uploads/imagens/minhaxbz-thumbcard-4f852fca28-1536.webp 1536w, ./uploads/imagens/minhaxbz-thumbcard-4f852fca28-2688.webp 2688w",
      cardImage: "./uploads/imagens/minhaxbz-thumbcard-4f852fca28-2688.webp",
  "title": "Minha XBZ",
  "cardDescription": "B2B platform redesign for desktop and mobile, covering information architecture, access profiles, and catalog, order, payment and pickup flows.",
  "subtitle": "Freelance project · B2B platform · Desktop and mobile",
  "cardAreas": ["Profiles and permissions", "High-volume B2B operations", "Design System"],
      cardSummary: {"problem": "A legacy white-label B2B platform, table-driven, with unprioritized filters and little guidance toward action. It was used by business clients, internal users, sales reps, XBZ operations and drivers.", "need": "Show each profile only what it can see and do (prices, balances, user registration), speed up people who manage many orders and make product pickup safe.", "solution": "I mapped permissions by profile and capability and designed the journey from catalog to tracking: stock shown in the listing, multi-select and bulk actions, pickup by scenario. The base was an adapted open-source library with more than 40 documented components."},
  "situacao": [
    "Minha XBZ is the B2B platform for XBZ’s returning customers, who are already familiar with the catalog and how the company works. They use it for orders, payments and product pickup.",
    "The platform serves very different profiles: business clients, internal users, sales reps, XBZ operations and drivers. Each profile needs different data, entry to the platform depends on registration approval, and pickup can be done by the customer, a third party or a carrier.",
    "In this freelance project, I redesigned the platform for desktop and mobile, including information architecture, flows, interfaces and components."
  ],
  "tarefa": [
    "Structure platform navigation and flows around different access profiles, permissions and pickup options. Translate this organization into interfaces and components for desktop and mobile."
  ],
  "actions": [
    {
      "title": "Information architecture",
      "text": "I structured the platform’s areas and the navigation between catalog, orders, payments and pickup."
    },
    {
      "title": "Data access by profile",
      "text": "I mapped each profile’s permissions and designed the user management area, where the client company defines which data each person can access, such as prices and balances."
    },
    {
      "title": "Registration status feedback",
      "text": "I designed the registration request flow. Approval is communicated by email; if someone tries to sign in before that, a screen explains that the registration is still under review."
    },
    {
      "title": "High-volume operations",
      "text": "I designed the catalog, order and payment flows for people who manage many orders, with stock visible in the listing, multi-select and bulk actions."
    },
    {
      "title": "A flow for each pickup option",
      "text": "Pickup by the customer, a third party or a carrier: each scenario has its own flow, to make product pickup safe."
    },
    {
      "title": "A dashboard with a clear hierarchy",
      "text": "I designed the dashboard with the purchase balance up front (bank slip, voucher and check) and, in the background, recent orders, alerts and the most-purchased products."
    },
    {
      "title": "AI in the process",
      "text": "Starting from the business and permission rules, I used AI to explore the user registration flow, the form fields and the UX writing of the messages, which I reviewed and adjusted."
    },
    {
      "title": "Interfaces and components",
      "text": "I designed interfaces and components for desktop and mobile on top of an adapted open-source library, with more than 40 documented components."
    }
  ],
  "highlightBlocks": [
    {
      "placeholderLabel": "Image coming soon: Access management by user",
      "eyebrow": "Access management by user",
      "title": "Access management by user",
      "text": "In the user management area, I designed the configuration of the data each person can access. For the client company, this supports distributing access according to each user’s responsibilities. For platform users, it defines the information available in their work context."
    },
    {
      "placeholderLabel": "Image coming soon: From purchase to pickup",
      "eyebrow": "From purchase to pickup",
      "title": "From purchase to pickup",
      "text": "The scope brought together catalog, orders, payments and pickup options. I designed these flows considering journey continuity and pickup by customers, third parties and carriers."
    }
  ],
  "resultadoPara": [
    "The design work brought together information architecture, flows, interfaces and components for desktop and mobile, covering different access profiles and the catalog, order, payment and pickup stages.",
    "The redesign was implemented and the platform is live.",
    "Expected outcome: less time to handle large volumes of orders and faster order pickup. The faster pickup comes from two things: user registration, in the admin area, records the restrictions and documents for each pickup actor; and the platform is segmented, so each profile sees only what matters to it. To measure it, I would track the time to process a batch of orders, pickup time and issues in the pickup process, such as pickups refused for missing documents or authorization."
  ],
  "tags": "Information architecture · User flows · Interface design · AI applied to design"
},
    agf: {
      cardImageSrcSet: "./uploads/imagens/agf-thumbcard-feb0d0c420-768.webp 768w, ./uploads/imagens/agf-thumbcard-feb0d0c420-1536.webp 1536w, ./uploads/imagens/agf-thumbcard-feb0d0c420-2688.webp 2688w",
      cardImage: "./uploads/imagens/agf-thumbcard-feb0d0c420-2688.webp",
      heroZoom: {
  "enabled": true,
  "scale": 3,
  "image": "./uploads/imagens/agf-hero-desktop-a388891b18-9600.webp"
},
      heroMobileSrcSet: "./uploads/imagens/agf-hero-mobile-e9f30f62dc-375.webp 375w, ./uploads/imagens/agf-hero-mobile-e9f30f62dc-750.webp 750w, ./uploads/imagens/agf-hero-mobile-e9f30f62dc-1125.webp 1125w",
      heroMobileImage: "./uploads/imagens/agf-hero-mobile-e9f30f62dc-1125.webp",
      aberturaImageHeight: 2125,
      aberturaImageWidth: 3840,
      aberturaImageSrcSet: "./uploads/imagens/agf-hero-desktop-a388891b18-768.webp 768w, ./uploads/imagens/agf-hero-desktop-a388891b18-1536.webp 1536w, ./uploads/imagens/agf-hero-desktop-a388891b18-2688.webp 2688w, ./uploads/imagens/agf-hero-desktop-a388891b18-3840.webp 3840w",
      aberturaImageUrl: "./uploads/imagens/agf-hero-desktop-a388891b18-3840.webp",
      tags: "Interface design · Data visualization · Component libraries",
      resultList: [],
      subtitle: "Investment app redesign · Fintech",
      cardDescription: "UI and visual identity for the AGF+ investment app, with interfaces for onboarding, portfolio and income tracking, community, and asset research.",
      cardAreas: ["Visual identity", "Data visualization", "Interface components"],
      cardSummary: {"problem": "A dividend-focused investment app needed a new experience for people with different levels of knowledge, with complex financial data and room for future products.", "need": "Make financial data readable for beginners and experienced investors, apply a distinct identity and keep flows consistent.", "solution": "I developed the palette and typography with the team (including dark mode), designed charts and the visual hierarchy, with progressive disclosure of each asset's details, and created interfaces and components for onboarding, portfolio and income, community and assets."},
      metrics: [],
      situacao: [
    "AGF (Ações Garantem o Futuro) is an investment app based on Luiz Barsi Filho’s methodology, helping individual investors build passive income through dividend-paying stocks.",
    "The redesign had several concurrent goals: highlight the app’s differentiators, prepare it for new products and improve usability. Underlying all of them was the aim of making passive income accessible regardless of investing knowledge."
  ],
      tarefa: ["Develop interfaces, components and the app’s visual identity for onboarding, portfolio and income tracking, community and asset research, in a team of three UI designers working with UX."],
      actions: [
        { title: "Three designers, aligned patterns", text: "Production was divided by flow. In addition to designing my own journeys, I discussed alternatives and reviewed my colleagues’ work, which kept patterns aligned across them." },
        { title: "Essential information first, details on the same screen", text: "For asset research, I designed the visual hierarchy: essential data at the first level, with progressive access to details without leaving the screen." },
        { title: "Visual identity for light and dark modes", text: "Together with the team, I developed color and typography and applied the identity across the interfaces, including dark mode and the BESST palette." },
        { title: "Legible financial data", text: "The financial data ranged from simple to complex. Discussions with UX guided its organization; in the interfaces, I designed charts and hierarchies and worked on contrast, grouping and emphasis to support reading." },
        { title: "Onboarding, portfolio and community", text: "A guided onboarding flow, income and portfolio dashboards, long-term goals, and a community feed with ranking and sector filters." },
      ],
      highlightBlocks: [
  {
    "eyebrow": "Visual identity in use",
    "summary": "From the approved palette to interface application: contrast and color-perception checks, dark mode adaptation, and the BESST palette in data visualizations.",
    "layout": "tabs",
    "tabs": [
      {
        "label": "Palette and checks",
        "heading": "Approved palette and color checks",
        "text": "The visual language aimed to preserve brand recognition and support the reading of financial information through charts, cards, and illustrations.\n\nAfter the client approved the palette, the team reviewed contrast combinations and different types of color perception using a study generated with a plugin. These checks assessed the already approved palette and supported its application in the product.\n\nI worked on the BESST palette and its application in the app’s data visualizations. The colors appear in portfolio composition and charts associated with the strategy, maintaining a relationship with the product’s visual language.",
        "images": [
          {
            "label": "Approved palette, BESST colors and contrast checks",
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
        "heading": "Adapting to dark backgrounds",
        "text": "I worked on applying the visual identity in dark mode together with the team, adapting backgrounds, surfaces, text, and components for the dark interface. This work is part of the same foundations and component library as the light version.",
        "images": [
          {
            "label": "Visual identity in light and dark mode",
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
    "eyebrow": "Progressive disclosure in asset lookup",
    "text": "Essential data sits at the first level, and details are revealed on the same screen. The structure was discussed with UX; I designed the visual hierarchy, components and states.",
    "layout": "full",
    "images": [
      {
        "label": "Progressive presentation of asset information",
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
      imageLabel: "Project screens: AGF+",
      resultadoPara: [
    "Together with the team, I delivered interfaces and components for the new app and applied its visual identity.",
    "Expected outcome: new products joining the app with less rework, since the identity, dark mode and components form a shared foundation. To measure it, I would track the time it takes to create new screens, features and areas, and component reuse in them."
  ],
      resultMetrics: [],
      note: "",
    },
    conar: {
      cardImageSrcSet: "./uploads/imagens/conar-thumbcard-c0a684cfad-768.webp 768w, ./uploads/imagens/conar-thumbcard-c0a684cfad-1536.webp 1536w, ./uploads/imagens/conar-thumbcard-c0a684cfad-2688.webp 2688w",
      architectureResearch: {"note": "References: GOV.UK, Understand users and their needs; MeasuringU, First Choice (2013/2017): across eight navigation studies without search, average success was 80% after an ideal first choice versus 14% after another choice; NN/g, Progressive Disclosure (2006), for moving from basic to technical content. External supporting research, not measured CONAR outcomes."},
      progressiveDisclosure: {
  "flows": [
    {
      "title": "Consulting a decision (desktop)",
      "text": "From the filtered list to a decision’s details and summary, with access to the full decision. The proposal offers an initial entry point and allows people to explore further as needed, accommodating different levels of familiarity and structuring access to CONAR’s archive.",
      "src": "./uploads/imagens/conar-decisoes-desktop-7b503774b4-2688.webp",
      "srcSet": "./uploads/imagens/conar-decisoes-desktop-7b503774b4-768.webp 768w, ./uploads/imagens/conar-decisoes-desktop-7b503774b4-1536.webp 1536w, ./uploads/imagens/conar-decisoes-desktop-7b503774b4-2688.webp 2688w, ./uploads/imagens/conar-decisoes-desktop-7b503774b4-3840.webp 3840w",
      "alt": "Three desktop screens: filtered decision list, decision details and summary, and full decision.",
      "width": 7680,
      "height": 2441
    },
    {
      "title": "Decision statistics (mobile)",
      "text": "From the annual overview to a breakdown by year and additional information grouped by topic, such as outcomes, complaint profiles and advertising characteristics. The proposal allows people to start with an overview and explore CONAR’s activity in greater depth.",
      "note": "The figures shown are screen content and do not represent redesign results.",
      "src": "./uploads/imagens/conar-estatisticas-mobile-b90b3a0c61-2688.webp",
      "srcSet": "./uploads/imagens/conar-estatisticas-mobile-b90b3a0c61-768.webp 768w, ./uploads/imagens/conar-estatisticas-mobile-b90b3a0c61-1536.webp 1536w, ./uploads/imagens/conar-estatisticas-mobile-b90b3a0c61-2688.webp 2688w, ./uploads/imagens/conar-estatisticas-mobile-b90b3a0c61-3840.webp 3840w",
      "alt": "Five mobile screens: annual overview, yearly breakdown, and additional information on outcomes, complaint profiles and advertising characteristics.",
      "width": 7680,
      "height": 3420
    }
  ]
},
      heroMobileSrcSet: "./uploads/imagens/conar-hero-mobile-34dcecc526-375.webp 375w, ./uploads/imagens/conar-hero-mobile-34dcecc526-750.webp 750w, ./uploads/imagens/conar-hero-mobile-34dcecc526-1125.webp 1125w",
      heroMobileImage: "./uploads/imagens/conar-hero-mobile-34dcecc526-1125.webp",
      aberturaImageHeight: 2160,
      aberturaImageWidth: 3840,
      aberturaImageSrcSet: "./uploads/imagens/conar-hero-desktop-6a79e54424-768.webp 768w, ./uploads/imagens/conar-hero-desktop-6a79e54424-1536.webp 1536w, ./uploads/imagens/conar-hero-desktop-6a79e54424-2688.webp 2688w, ./uploads/imagens/conar-hero-desktop-6a79e54424-3840.webp 3840w",
      aberturaImageUrl: "./uploads/imagens/conar-hero-desktop-6a79e54424-3840.webp",
      cardAreas: ["Problem definition", "Information architecture", "Service journey"],
      cardSummary: {"problem": "The request was only to modernize the look of a site with institutional, regulatory, educational and service content for six audiences. Navigation didn't show where each person would find what they needed, and filing a complaint depended on a long form.", "need": "Organize content by what each audience needs to find or do, and guide people who want to file a complaint.", "solution": "I proposed widening the scope to a structural redesign: architecture by user intent, a complaint journey with triage, steps and contextual help, and UI built on reusable components. The proposal was approved internally without changes."},
      "title": "Conselho Nacional de Autorregulamentação Publicitária (CONAR)",
      "cardImage": "./uploads/imagens/conar-thumbcard-c0a684cfad-2688.webp",
      "subtitle": "Institutional portal redesign · Advertising self-regulation",
      tags: "Research and problem definition · Information architecture · Interface design · AI applied to design",
      "hasSituacaoVideo": false,
      "situacaoVideoUrl": "",
      "highlightBlocks": [
        {
          "eyebrow": "Information architecture",
          "summary": "Compare the previous sitemap with the proposed intent-based navigation and explore the architecture decisions behind the reorganization of CONAR’s content and user journeys.",
          "text": "I organized the information architecture around what people needed to find or do. The proposal distinguished paths to learn about CONAR, consult rules, access supporting resources, file a complaint and consult decisions. Code brought regulatory reference together; Resources gained its own entry point; Complaints combined the service with its guidance; and Support brought together contacts and institutional relationships.",
          "layout": "grid2",
          "images": [
            {
              "label": "Before: organized by departments and archives",
              "src": "./uploads/imagens/conar-sitemap01-bdfc34d126-3840.webp",
              "srcSet": "./uploads/imagens/conar-sitemap01-bdfc34d126-768.webp 768w, ./uploads/imagens/conar-sitemap01-bdfc34d126-1536.webp 1536w, ./uploads/imagens/conar-sitemap01-bdfc34d126-2688.webp 2688w, ./uploads/imagens/conar-sitemap01-bdfc34d126-3840.webp 3840w"
            },
            {
              "label": "After: organized by user intent",
              "src": "./uploads/imagens/conar-sitemap02-8bdfd00ec6-3840.webp",
              "srcSet": "./uploads/imagens/conar-sitemap02-8bdfd00ec6-768.webp 768w, ./uploads/imagens/conar-sitemap02-8bdfd00ec6-1536.webp 1536w, ./uploads/imagens/conar-sitemap02-8bdfd00ec6-2688.webp 2688w, ./uploads/imagens/conar-sitemap02-8bdfd00ec6-3840.webp 3840w"
            }
          ]
        },
        {
          "eyebrow": "Architecture decisions",
          "title": "",
          "text": "Five decisions defined the role of each area in the new architecture.",
          "layout": "text",
          "decisionLabels": {
            "context": "Context",
            "decision": "Decision",
            "impact": "Expected impact"
          },
          "decisions": [
            {
              "category": "Service",
              "title": "Complaints became a journey",
              "context": "In the previous sitemap, filing a complaint appeared mainly as a direct action linked to a form.",
              "decision": "Turn Complaints into a section with File a complaint, Understand the process, Where we operate, FAQ and Rules of procedure.",
              "impact": "Guide occasional users before the main action and reduce uncertainty about when and how to file a complaint."
            },
            {
              "category": "Regulatory",
              "title": "Code brought regulatory consultation together",
              "context": "Rules and guidance were spread across Code, Legislation, Rules of procedure, Precedents, Provisions, Procedural rules and Technical notes.",
              "decision": "Reorganize Code as a regulatory reference area bringing together the Code, Precedents, Technical notes and Legislation.",
              "impact": "Make finding rules more predictable for heavy users and reduce competing paths."
            },
            {
              "category": "Resources",
              "title": "Resources gained its own entry point",
              "context": "Guides, presentations, videos, articles, documents and other supporting content were scattered across areas such as About CONAR, Code and References.",
              "decision": "Create Resources as a dedicated area for Guides, Presentations and CONAR content.",
              "impact": "Make supporting content easier to find for people who consume it, without mixing it with regulations, news or institutional pages."
            },
            {
              "category": "Archive",
              "title": "Decisions: from basic information to technical detail",
              "context": "Filing a complaint and consulting cases, decisions or statistics reflect different intentions. Consultation also needs to serve everyone from occasional users to heavy users, with different levels of familiarity with the subject.",
              "decision": "Keep consulting Decisions separate from filing a complaint and organize content from basic information to technical detail.",
              "impact": "Serve people looking for introductory information and those looking for technical detail."
            },
            {
              "category": "Utilities · Relationships",
              "title": "Support organized relationships and utilities",
              "context": "Links, contact information, European members, non-European members, CONARED and other relationship paths appeared in utility areas or were scattered.",
              "decision": "Group contacts and institutional relationships within a coherent Support area.",
              "impact": "Provide occasional users with a clearer path when seeking contact, guidance or institutional relationship information."
            }
          ]
        }
      ],
      "situacao": [
    "The initial request was to modernize the look of CONAR’s website. The site held institutional, regulatory, educational and service content for six audiences, from consumers to agencies and the press. However, it was organized by internal areas and archives rather than by what each audience needed to do, and a purely visual update would have kept that problem.",
    "Before designing, I investigated who used the site and for what purpose, through internal and external desk research, benchmarking and audience analysis. The analysis also separated three usage profiles: the occasional user, who arrives for one specific task, such as filing a complaint or finding a contact; people who consume supporting materials; and the heavy user, who consults rules and decisions often and in depth. Based on those findings, I proposed expanding the redesign to the information architecture.",
    "Research, architecture, flows and interfaces moved forward in parallel, and the visual identity followed the organization’s brand refresh."
  ],
      "tarefa": [
        "Lead the redesign end to end: investigate the context, redefine information architecture and navigation, reorganize content, redesign the complaint journey and deliver the final UI."
      ],
      "actions": [
        {
          "title": "Research broadened the scope",
          "text": "I cross-referenced the site’s content and navigation, internal and external references and audience profiles. This analysis supported questioning the initial request and proposing an architecture based on what people needed to find or do."
        },
        {
          "title": "Architecture and interface developed together",
          "text": "I reorganized hubs, detail pages, lists, regulatory content and service journeys while designing the interface. The components are independent of any single page’s content, with variations and states recorded in the screens and behavior aligned with Engineering."
        },
        {
          "title": "AI as support, with criteria I defined",
          "text": "I used ChatGPT for research, synthesis, content organization, architecture alternatives and microcopy. Each suggestion was checked against the context and audience profiles: I challenged groupings, defined the criteria and refined the decisions behind the proposal."
        },
        {
  "title": "Complaints start with triage, not a form",
  "text": "The previous journey led straight to a long form. I redesigned the entry point with three triage questions on a single screen that direct people to the appropriate form. Data entry was divided into steps, with supporting resources and contextual help.",
  "researchNote": "Reference: NN/g, Progressive Disclosure and Onboarding Tutorials vs. Contextual Help. Guidance for staged data entry and contextual help, not measured CONAR outcomes."
},
        {
          "title": "Access to complaints across the site",
          "text": "Recurring “File a complaint” blocks appear on institutional and support pages. In the footer, the action has the same visual weight as “About” and “Decisions”, creating entry points to the journey across the site."
        },
        {
  "title": "Guided reading for long regulatory texts",
  "text": "For the regulatory archive, I proposed chapter-based reading, a side index (a collapsible panel on mobile) and a progress bar, to make it easier to locate passages and stay oriented while reading. These features were left out of the MVP.",
  "researchNote": "Reference: NN/g, Table of Contents, for direct access to sections of long texts."
},
        {
          "title": "Dedicated structure for support and news",
          "text": "In the support area, I organized contacts into standardized cards with an integrated contact form. For news, I structured category listings and detail pages."
        }
      ],
      "imageLabel": "Project screens: CONAR",
      "gallery": {
  "overviewImage": "./uploads/imagens/conar-components-desktop-f9d0fbd0b5-3840.webp",
  "overviewSrcSet": "./uploads/imagens/conar-components-desktop-f9d0fbd0b5-768.webp 768w, ./uploads/imagens/conar-components-desktop-f9d0fbd0b5-1536.webp 1536w, ./uploads/imagens/conar-components-desktop-f9d0fbd0b5-2688.webp 2688w, ./uploads/imagens/conar-components-desktop-f9d0fbd0b5-3840.webp 3840w",
  "researchNote": "Reference: Figma, Measuring the value of design systems (2019): design tasks completed 34% faster with an up-to-date design system directly suited to the task.",
  "overviewCaption": "The library includes headers for different contexts, plus buttons and fields with variations and states, reusable when composing new pages.",
  "overviewAlt": "CONAR interface components and variants",
  "queixasConsolidado": {
    "desktopPrincipais": "https://res.cloudinary.com/yifv9ona/image/upload/v1784757859/Fluxo_queixas_desktop_-_principais_w5mk4u.png",
    "mobilePrincipais1": "https://res.cloudinary.com/yifv9ona/image/upload/v1784756535/Fluxo_queixas_mobile_-_principais_1_e5uduk.png",
    "mobilePrincipais2": "https://res.cloudinary.com/yifv9ona/image/upload/v1784756536/Fluxo_queixas_mobile_-_principais_2_xfoevw.png"
  },
  "block5Headers": [
    {
      "name": "Primary header",
      "note": "homepage only",
      "desktop": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746925/Header_Prima%CC%81rio_-_Desktop_r0jb6b.png",
      "mobile": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746926/Header_Prima%CC%81rio_-_Mobile_w2slt3.png"
    },
    {
      "name": "Secondary header",
      "note": "internal pages",
      "desktop": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746926/Header_Secunda%CC%81rio_-_Desktop_wisvl0.png",
      "mobile": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746927/Header_Secunda%CC%81rio_-_Mobile_wftk4l.png"
    },
    {
      "name": "Service header",
      "note": "service pages",
      "desktop": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746925/Header_Especial_-_Desktop_exhwit.png",
      "mobile": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746925/Header_Especial_-_Mobile_of2wqa.png"
    }
  ],
  "headersCaption": "Three headers for distinct contexts (homepage, internal pages and services), built on the same visual identity.",
  "buttonsImg": "https://res.cloudinary.com/yifv9ona/image/upload/v1784747377/ButtonsExamples_empyao.png",
  "buttonsCaption": "Primary, secondary, ghost, and outline variants, with optional icons, responsive sizing, and default/disabled states. Built with reusable component properties and variants.",
  "inputs": [
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747876/Desktop_-_Active_zik07f.png",
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747877/Desktop_-_Helper-Inactive_gzxnfk.png",
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747877/Mobile_-_Active_fpe4n7.png",
    "https://res.cloudinary.com/yifv9ona/image/upload/v1784747878/Mobile_-_Inactive_crssc2.png"
  ],
  "inputsCaption": "Input states with contextual guidance, using the same help pattern applied throughout the complaint journey.",
  "block6CapituloDesktop": "https://res.cloudinary.com/yifv9ona/image/upload/v1784763635/Fluxo_capitulo_1_sgl9hu.png",
  "block6CapituloCaption": "A progress bar below the chapter title shows reading progress.",
  "block6Capitulo01Mobile": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746891/Mobile_-_Capi%CC%81tulo_01_oaiskp.png",
  "block6IndiceMobile": "https://res.cloudinary.com/yifv9ona/image/upload/v1784746891/Mobile_-_I%CC%81ndice_osrjkm.png",
  "block6IndiceCaption": "Chapter and appendix navigation adapts to a drawer on mobile.",
  "overviewMobileImage": "./uploads/imagens/conar-components-mobile-1fb13706ad-1125.webp",
  "overviewMobileSrcSet": "./uploads/imagens/conar-components-mobile-1fb13706ad-375.webp 375w, ./uploads/imagens/conar-components-mobile-1fb13706ad-750.webp 750w, ./uploads/imagens/conar-components-mobile-1fb13706ad-1125.webp 1125w",
  "overviewWidth": 3840,
  "overviewHeight": 2160
},
      "resultadoPara": [
    "I delivered the intent-based information architecture proposal, staged complaint journey and final UI in approximately three weeks. The proposal was approved internally without requests for changes and forwarded to the client. This case shows the full proposal. During implementation, I reprioritized the architecture and flows myself to fit the available development time, and the site went live in 2026.",
    "Expected outcome: because the new architecture organizes the site around what each audience comes to do, rather than by internal areas and archives, each audience should find the right path on its first choice. In the complaint journey, triage and step-by-step completion should reduce uncertainty about when and how to complain and bring more people to the appropriate form. To measure it, I would run navigation tests with tasks for each audience, looking at first-choice success and the time it takes to find the content. For complaints, I would compare the completion rate and drop-off during completion with the previous form, to check whether the contextual help is enough."
  ],
      "resultList": [],
      "note": "",
      "cardDescription": "From a visual refresh request to a new information architecture: research, a guided complaint journey and reusable UI patterns for complex content."
    },

    junto: {
      cardImageSrcSet: "./uploads/imagens/juntoseguros-thumbcard-16bf833319-768.webp 768w, ./uploads/imagens/juntoseguros-thumbcard-16bf833319-1536.webp 1536w, ./uploads/imagens/juntoseguros-thumbcard-16bf833319-2688.webp 2688w",
      cardImage: "./uploads/imagens/juntoseguros-thumbcard-16bf833319-2688.webp",
      heroMobileSrcSet: "./uploads/imagens/juntoseguros-hero-mobile-7d0532f436-375.webp 375w, ./uploads/imagens/juntoseguros-hero-mobile-7d0532f436-750.webp 750w, ./uploads/imagens/juntoseguros-hero-mobile-7d0532f436-1125.webp 1125w",
      heroMobileImage: "./uploads/imagens/juntoseguros-hero-mobile-7d0532f436-1125.webp",
      aberturaImageHeight: 2160,
      aberturaImageWidth: 3840,
      aberturaImageSrcSet: "./uploads/imagens/juntoseguros-hero-desktop-bbc3b1fb2e-768.webp 768w, ./uploads/imagens/juntoseguros-hero-desktop-bbc3b1fb2e-1536.webp 1536w, ./uploads/imagens/juntoseguros-hero-desktop-bbc3b1fb2e-2688.webp 2688w, ./uploads/imagens/juntoseguros-hero-desktop-bbc3b1fb2e-3840.webp 3840w",
      aberturaImageUrl: "./uploads/imagens/juntoseguros-hero-desktop-bbc3b1fb2e-3840.webp",
      "navigationTopics": [
        {
          "id": "destaque-1",
          "label": "Ação e feedback",
          "labelEn": "Action and feedback"
        }
      ],
      "journeyHighlight": {
  "title": "An action-and-feedback pattern across features",
  "intro": "Actions on the left; help, status and guidance on the right. I created this pattern and applied it across quotes, policies and endorsements.",
  "requestLabel": "Request a quote",
  "analysisLabel": "Action-and-feedback pattern",
  "requestTitle": "From a long form to a staged journey",
  "requestIntro": "The original quote flow collected all information in one lengthy form. Together with UX, we organised completion into steps and placed help throughout the journey. I designed the interfaces.",
  "requestPoints": [
    {
      "title": "Step-by-step completion",
      "text": "The information required for a quote was distributed across a sequence, allowing fields to appear as the user progresses through the flow."
    },
    {
      "title": "Help within the task",
      "text": "Explanations of technical terms, such as the policyholder, appear during completion, without requiring users to leave the journey for guidance."
    }
  ],
  "requestImage": "./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-3840.webp",
  "requestSrcSet": "./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-768.webp 768w, ./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-1536.webp 1536w, ./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-2688.webp 2688w, ./uploads/imagens/juntoseguros-solicitacao-desktop-7a2d2901f8-3840.webp 3840w",
  "requestAlt": "Junto Seguros quote journey screens with step-by-step completion and contextual help.",
  "analysisResearchNote": "Reference: NN/g, Consistency and Standards. Qualitative support for consistent patterns and positions across screens. This research does not measure the effects of this pattern at Junto Seguros.",
  "analysisTitle": "A shared reference for actions and progress",
  "analysisIntro": "I created the action-and-feedback pattern considering the density and technical language of Junto Seguros’ content. Even after being organised into steps with UX, completing a quote still required a substantial amount of information. I kept actions on the left and help, status and guidance on the right to provide a stable reference for where to act and where to find support.\n\nI also applied this structure to policies and endorsements. The intention was for users reviewing, editing or tracking a request to recognise where to find each type of information, preserving familiarity across tasks.",
  "analysisPoints": [
    {
      "title": "The pattern in analysis tracking",
      "text": "I worked with UX to define this experience and designed the visual states for quote tracking. Stages and status communicate analysis progress, with guidance for each situation."
    }
  ],
  "analysisImage": "./uploads/imagens/juntoseguros-analise-desktop-098fd93198-3840.webp",
  "analysisSrcSet": "./uploads/imagens/juntoseguros-analise-desktop-098fd93198-768.webp 768w, ./uploads/imagens/juntoseguros-analise-desktop-098fd93198-1536.webp 1536w, ./uploads/imagens/juntoseguros-analise-desktop-098fd93198-2688.webp 2688w, ./uploads/imagens/juntoseguros-analise-desktop-098fd93198-3840.webp 3840w",
  "analysisAlt": "Quote, policy and endorsement interfaces, with actions on the left and guidance and status on the right.",
  "requestMobileImage": "./uploads/imagens/juntoseguros-solicitacao-mobile-96fdf3c9d5-1125.webp",
  "requestMobileSrcSet": "./uploads/imagens/juntoseguros-solicitacao-mobile-96fdf3c9d5-375.webp 375w, ./uploads/imagens/juntoseguros-solicitacao-mobile-96fdf3c9d5-750.webp 750w, ./uploads/imagens/juntoseguros-solicitacao-mobile-96fdf3c9d5-1125.webp 1125w",
  "analysisMobileImage": "./uploads/imagens/juntoseguros-analise-mobile-b406691207-1125.webp",
  "analysisMobileSrcSet": "./uploads/imagens/juntoseguros-analise-mobile-b406691207-375.webp 375w, ./uploads/imagens/juntoseguros-analise-mobile-b406691207-750.webp 750w, ./uploads/imagens/juntoseguros-analise-mobile-b406691207-1125.webp 1125w",
  "analysisWidth": 3840,
  "analysisHeight": 1220
},
      "subtitle": "B2B surety insurance platform · Insurtech",
      "cardDescription": "A B2B surety insurance platform redesign: interfaces and joint UX decisions for quotes, policies and endorsements, followed by implementation work requested by the client.",
      cardAreas: ["Interaction patterns", "Complex flows", "Implementation follow-up"],
      cardSummary: {"problem": "A B2B surety insurance platform with dense contract information, technical terms and processes with many states (quote, analysis, issuance, endorsements).", "need": "Guide form filling, show which stage each process is in and keep features consistent with each other.", "solution": "Together with UX, I reorganized the quote into steps with contextual help and designed the tracking, policy, endorsement and dashboard states. I created an action and feedback pattern (actions on the left; help and status on the right) so users could recognize, across every feature, where to act and where to find support."},
      tags: "Interface design · Interaction design · Implementation follow-up",
      "situacao": [
    "Junto Seguros specialises in B2B surety insurance. On its platform, professionals request quotes, track reviews, manage policies and request endorsements, working with contractual information and technical terminology.",
    "Try was hired to redesign this journey. The challenge was to organise dense information, guide form completion and clearly communicate the status of each quote, review and issuance."
  ],
      "tarefa": [
        "Develop the interface design and support UX decisions, collaborating with UX to organise the platform’s journeys. After Try delivers the redesign proposal, continue as the sole assigned designer during implementation, following UX/UI adjustments and coordinating requests and decisions between the client and agency."
      ],
      "actions": [
  {
    "title": "Onboarding with a product tour",
    "text": "On first access, a product tour introduces the platform’s features and key points. I designed its interfaces, with tooltips and overlays associated with each feature."
  },
  {
    "title": "Fixed positions for actions and support",
    "text": "I created a pattern applied across all features: actions on the left; help, status and guidance on the right. Across quotes, policies and endorsements, users always find where to act and where to find support in the same place."
  },
  {
    "title": "Quoting organized into steps",
    "text": "Together with UX, we divided the lengthy quote form into steps. I designed the completion interfaces, with explanations of technical terms, such as the policyholder, at the point where they appear."
  },
  {
    "title": "Visibility into review progress",
    "text": "Together with UX, we defined how users track a quote review. I designed the panel’s states, with stages, status and guidance for each situation, so users know the progress and the next action."
  },
  {
    "title": "Policy data in a single view",
    "text": "I brought together policyholder, claimant, type, coverage, term and amounts in one interface, with process status and access to documentation."
  },
  {
    "title": "Consolidated endorsement management",
    "text": "I designed endorsement management with a consolidated list, the status of each request and tracking of review and issuance stages."
  },
  {
    "title": "Account overview",
    "text": "The dashboard presents the account’s main figures and statuses. I also designed its empty and populated states."
  },
  {
    "title": "Design continuity during implementation",
    "text": "After Try delivered the proposal, I remained the only designer assigned to implementation. I resolved UX/UI adjustments, such as the dashboard, reviewed the application of approved visual patterns and coordinated requests and decisions between Junto Seguros and the agency."
  }
],
      "highlightBlocks": [],
      "imageBlocks": [],
      "imageLabel": "",
      "resultadoPara": [
    "I delivered the quote, analysis tracking, policy and endorsement interfaces, with an action-and-feedback pattern shared across them, and followed the implementation. The platform is in operation."
  ],
      "resultList": [],
      "note": ""
    },

    potence: {
      cardImageSrcSet: "./uploads/imagens/potence-thumbcard-daf66444e0-768.webp 768w, ./uploads/imagens/potence-thumbcard-daf66444e0-1536.webp 1536w, ./uploads/imagens/potence-thumbcard-daf66444e0-2688.webp 2688w",
      cardImage: "./uploads/imagens/potence-thumbcard-daf66444e0-2688.webp",
      navigationTopics: [{ id: "destaque-1", label: "Solicitação de orçamento", labelEn: "Quote request" }],
      heroMobileSrcSet: "./uploads/imagens/potence-hero-mobile-1f4dc851de-375.webp 375w, ./uploads/imagens/potence-hero-mobile-1f4dc851de-750.webp 750w, ./uploads/imagens/potence-hero-mobile-1f4dc851de-1125.webp 1125w",
      heroMobileImage: "./uploads/imagens/potence-hero-mobile-1f4dc851de-1125.webp",
      aberturaImageHeight: 2160,
      aberturaImageWidth: 3840,
      aberturaImageSrcSet: "./uploads/imagens/potence-hero-desktop-4172862229-768.webp 768w, ./uploads/imagens/potence-hero-desktop-4172862229-1536.webp 1536w, ./uploads/imagens/potence-hero-desktop-4172862229-2688.webp 2688w, ./uploads/imagens/potence-hero-desktop-4172862229-3840.webp 3840w",
      aberturaImageUrl: "./uploads/imagens/potence-hero-desktop-4172862229-3840.webp",
      subtitle: "B2B corporate gifts e-commerce · Independent project",
      cardDescription: "B2B corporate gifts e-commerce: benchmarking, information architecture, a quote journey (RFQ) for different quantities, and final UI.",
      cardAreas: ["Information architecture", "Quote journey (RFQ)", "Benchmarking"],
      cardSummary: {"problem": "A corporate gifts company that sells by quote had no e-commerce, and serves both experienced buyers and people unfamiliar with this market.", "need": "A catalog that is easy to browse and a clear path from choosing a product to requesting a quote from sales.", "solution": "Starting from a competitive benchmark and proto-personas, I defined the catalog taxonomy, with categories, subcategories and faceted navigation (combinable filters, such as material). I designed the RFQ flow with quantity tiers and tiered pricing on the PDP, in the cart and in the quote panel, and delivered UI and a component library with variants and states; the e-commerce was built."},
      tags: "Benchmarking · Information architecture · Interface design · AI applied to design",
      situacao: [
    "Potence needed a B2B corporate gifts e-commerce site, with a catalog, customization options and quote requests sent to sales. Its audience included both experienced buyers and people with little familiarity with this kind of purchase.",
    "Previously, each quote covered a single quantity, so sales had to contact every lead to negotiate other volumes.",
    "As a freelance designer, I led reference research, information architecture, flows, wireframes and interface design."
  ],
      tarefa: [
  "Structure the e-commerce experience from product discovery to quote requests, and develop the UI and component library for development handoff."
],
      actions: [
  {
    "title": "Market references and audience hypotheses",
    "text": "I analyzed niche competitors and major e-commerce sites. On their homepages, I mapped the role and order of sections such as promotional banners, differentiators, categories and social proof. To guide the architecture and flows, I built proto-personas as hypotheses about B2B buyers."
  },
  {
    "title": "Categories for products, filters for attributes",
    "text": "The reference navigation placed products and attributes at the same level. I reorganized it into categories and subcategories, grouping related products; attributes such as material became filters."
  },
  {
    "title": "Different quantities in a single quote",
    "text": "Buyers enter different quantities of a product and send them to sales in a single request. I designed this flow across the product page, the cart and the quote panel."
  },
  {
    "title": "Consistent product imagery",
    "text": "I defined a standard for listing images to keep the catalog consistent and make items easier to compare."
  },
  {
    "title": "A leaner final-step form",
    "text": "I cut the final-step form from 13 to 4 fields, keeping only what mattered at that point, such as ICMS tax, which affects the quote total."
  },
  {
    "title": "AI in the process",
    "text": "Starting from the benchmarking and the real categories, I used AI to explore taxonomy and quote-journey alternatives. The final decisions were mine."
  },
  {
    "title": "UI and component library",
    "text": "The interfaces follow the project’s yellow-and-black palette and are based on shadcn/ui. I organized the components with variants and states for development handoff."
  }
],
      highlightBlocks: [
  {
    "eyebrow": "Quote requests for different quantities",
    "title": "Different quantities in a single quote request",
    "text": "Corporate gift buyers may need proposals for different volumes of the same product. I designed a request flow where buyers enter these quantities before submitting, so sales receives the volumes of interest up front and can prepare prices without going back to the lead.\n\nOn the product page, I organized customization options and quantities of interest. In the cart and quote panel, I kept those alternatives identifiable throughout the request.",
    "layout": "labeled",
    "images": [
      {
        "label": "Product page and quote panel: customization and alternative quantities submitted to sales",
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
    "eyebrow": "Information architecture",
    "title": "From a product list to hierarchical navigation",
    "text": "The reference navigation placed specific product items at the same level. I reorganized it into broader categories and subcategories, grouping related products and separating categories from attributes used as filters.\n\nThe proposal was informed by analysis of niche competitors and major e-commerce sites. The comparison below shows the change in catalog organization; it is a design proposal, with no user validation documented in this case study.",
    "layout": "full",
    "fullImage": {
      "label": "Previous and proposed navigation: product categories reorganized into a hierarchy",
      "src": "./uploads/imagens/potence-arquitetura-desktop-389827d947-3840.webp",
      "srcSet": "./uploads/imagens/potence-arquitetura-desktop-389827d947-768.webp 768w, ./uploads/imagens/potence-arquitetura-desktop-389827d947-1536.webp 1536w, ./uploads/imagens/potence-arquitetura-desktop-389827d947-2688.webp 2688w, ./uploads/imagens/potence-arquitetura-desktop-389827d947-3840.webp 3840w",
      "width": 3840,
      "height": 2160,
      "mobileImage": "./uploads/imagens/potence-arquitetura-mobile-d0abc728fc-1125.webp",
      "mobileSrcSet": "./uploads/imagens/potence-arquitetura-mobile-d0abc728fc-375.webp 375w, ./uploads/imagens/potence-arquitetura-mobile-d0abc728fc-750.webp 750w, ./uploads/imagens/potence-arquitetura-mobile-d0abc728fc-1125.webp 1125w"
    }
  }
],
      imageLabel: "Project screens: Potence",
      resultadoPara: [
    "I designed the e-commerce site from reference research through UI, connecting the catalog structure with the sales quote request flow. The site is live.",
    "Expected outcome: a shorter negotiation, since sales receives every volume of interest in the first request, without going back to the lead. To measure it, I would track the number of contacts per quote and the time between the request and the proposal."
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
  "title": "Shared patterns and airport components",
  "overviewCaption": "The flight board illustrates the relationship between the four layers: global tokens, core components, the airport library and website files. The shared foundation supports common patterns, while the library brings together components specific to the airport workstream.\n\nIn the field example, properties and documentation cover input types, desktop and mobile versions, light and dark backgrounds, states, labels and supporting text. These definitions guide teams in reusing and adapting components.",
  "researchNote": "Reference: Figma, Measuring the value of design systems (2019): design tasks completed 34% faster with an up-to-date design system directly suited to the task. This percentage was not measured at CCR.",
  "overviewAlt": "Airport library: flight board showing the relationship between global tokens, core, the airport library and individual airport files; 15 new components; field examples with properties, variants and documentation.",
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
      "label": "Bacacheri and Curitiba home pages",
      "alt": "Home page comparison: Bacacheri on the left, with leaner navigation, business shortcuts and institutional content; Curitiba on the right, with Flights, Traveller guide and a departures and arrivals board.",
      "caption": "On the left, Bacacheri features a leaner header and a business-oriented home page, with Request a flight, Cargo terminals and institutional content. On the right, Curitiba brings Flights and Traveller guide into the navigation, alongside arrival, map and services shortcuts and a departures and arrivals board.",
      "full": "./uploads/imagens/ccr-validacao-desktop-4705f0889b-3840.webp",
      "original": "ccr-destaque1-negóciosecomercial-desktop.png",
      "mobileImage": "./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-1125.webp",
      "mobileSrcSet": "./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-375.webp 375w, ./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-750.webp 750w, ./uploads/imagens/ccr-validacao-mobile-e50d5e9c1a-1125.webp 1125w"
    }
  ],
  "title": "Delivery alignment and validation",
  "intro": "I coordinated validation feedback across the four workstreams. In Bacacheri, a direct discussion with the airport’s stakeholder adapted the pages to a business airport.",
  "flowLabel": "Validation workflow",
  "caseLabel": "Bacacheri example",
  "flowIntro": "",
  "steps": [
    {
      "title": "Record and organise",
      "text": "I consolidated feedback from the four workstreams in the validation spreadsheet."
    },
    {
      "title": "Clarify and route",
      "text": "I clarified questions with stakeholders and routed each point to the person responsible. When a question was about an airport’s operations, I spoke directly with the person who ran it."
    },
    {
      "title": "Coordinate changes",
      "text": "With the information clarified, the person responsible for UX Writing updated the copy and I adapted the interface."
    },
    {
      "title": "Update and validate",
      "text": "I recorded the updates in the spreadsheet for another review and release."
    }
  ],
  "caseTitle": "Bacacheri: adapting the structure to the airport’s operations",
  "caseIntro": "As a business airport, Bacacheri needed a page structure that differed from commercial airports. I clarified with the stakeholder which information and services applied to the airport and coordinated changes with the person responsible for UX Writing: she revised the copy and I adapted the interface.\n\nThe adaptation aimed to represent the airport’s actual offering and avoid paths to information and services that did not apply to the airport. Updates were recorded in the validation spreadsheet and approved by the airport stakeholder.",
  "changes": [
    {
      "title": "Main navigation",
      "text": "Bacacheri’s structure did not include the Traveller guide or Flight board, sections present in the header of other airports."
    },
    {
      "title": "“The airport” area",
      "text": "The institutional navigation was leaner, without Tourism, VIP lounges or Connections and destinations."
    },
    {
      "title": "“Getting here and away” page",
      "text": "The page did not include the public transport, taxi or car rental information blocks used in the structure of other airports."
    }
  ]
},
      cardAreas: ["Multibrand Design System", "Validation management", "AI content automation"],
      cardSummary: {"problem": "Launch two new digital fronts, Airports (17 sites) and Mobility, in 2 months, on a legacy Adobe CMS base with fixed modules and components tied to CMS blocks. Content came from another team, and deliveries across four fronts depended on CCR's validation.", "need": "Scale the creation of desktop and mobile screens within the CMS constraints, apply content without manual entry and make validation traceable until go-live.", "solution": "I designed the 17 Airports sites and the team library in the layered multibrand Design System (tokens → core → teams → sites), defining with Engineering what to adapt and what to turn into new components. I automated content application with Gemini and Google Sheets after a per-screen pilot, and centralized validation for the four fronts in a tracker with owner, review type and history."},
      "title": "CCR Group (now Motiva)",
    "shortTitle": "CCR Group",
      "cardImage": "./uploads/imagens/ccr-thumbcard-b60d829709-2688.webp",
      "aberturaImageUrl": "./uploads/imagens/ccr-hero-desktop-1f5f09dc7b-3840.webp",
      "aberturaImageSrcSet": "./uploads/imagens/ccr-hero-desktop-1f5f09dc7b-768.webp 768w, ./uploads/imagens/ccr-hero-desktop-1f5f09dc7b-1536.webp 1536w, ./uploads/imagens/ccr-hero-desktop-1f5f09dc7b-2688.webp 2688w, ./uploads/imagens/ccr-hero-desktop-1f5f09dc7b-3840.webp 3840w",
      "aberturaImageWidth": 3840,
      "aberturaImageHeight": 2160,
      "resultList": [],
      "subtitle": "Digital presence redesign · Infrastructure",
      tags: "Design Systems · Stakeholder validation · Design documentation · AI applied to design",
      "metrics": [],
      "situacao": [
    "CCR’s digital presence redesign involved four workstreams: highways, airports, urban mobility and the group’s institutional website. The sites needed to share patterns, but each operation had its own requirements.",
    "This was especially clear for airports: the same structure had to accommodate operational information, flight boards, business services and institutional content, for commercial airports as well as a business airport. Applying content to these structures also required alignment between Design and Content."
  ],
      "tarefa": [
        "I was responsible for the airport interfaces and component library and coordinated reviews, adjustments and validation across all four workstreams. I also maintained and evolved shared design system patterns."
],
      "actions": [
        {
          "title": "A shared base, adapted to each airport",
          "text": "I designed the interfaces for operational information, flight boards, business services and institutional content from the shared patterns, adjusting them to each airport’s offering."
        },
        {
          "title": "Airport library within the design system",
          "text": "The design system built by the team was organized in layers: tokens → core → teams → websites. I created the airport library on this foundation, combining common patterns with components specific to airport operations.\n\nI also contributed to evolving the system and documented the components’ properties, variants, states and behaviours."
        },
        {
          "title": "Automating content application",
          "text": "Filling screens with final copy was a manual process. I automated part of it: Gemini converted ready-made text from Google Docs into spreadsheets, Figma layers followed the fields, and a plugin applied the copy.\n\nWorking with Content, I tested this on pilot screens and established copy patterns suited to the components."
        },
        {
          "title": "One review flow for four workstreams",
          "text": "I coordinated reviews with stakeholders from Airports, Mobility, Highways and Corporate, together with Design, Content and Engineering. I consolidated feedback, clarified requests, negotiated and made adjustments, communicated timelines and aligned technical feasibility before release to development."
        }
      ],
      "imageBlocks": [],
      "imageLabel": "Project screens: CCR Airports",
      "resultadoPara": [
        "I delivered the airport interfaces and library and coordinated reviews across the four workstreams with CCR stakeholders, Design, Content and Engineering. The airport websites were published and now operate under the Motiva brand.",
        "Try reported the indicators below as outcomes of the collective project to redesign CCR’s digital presence. Source: https://www.try.com.br/work/ccr"
],
      "resultMetrics": [
        {
          "value": "+57%",
          "label": "Growth in new-user adoption in the first 30 days, as reported by Try."
        },
        {
          "value": "+43%",
          "label": "Growth in engagement across website journeys, as reported by Try."
        }
      ],
      "note": "",
      "cardDescription": "An airport component library within a layered design system, AI-assisted content application and coordinated stakeholder reviews across four workstreams."
    },

    bauducco: {
      cardAreas: ["Information architecture", "Interface design", "Design QA"],
      "title": "Bauducco",
      "subtitle": "E-commerce redesign · VTEX",
      tags: "Information architecture · Interface design · Design QA",
      "situacao": [
        "Bauducco was redesigning its VTEX e-commerce experience, spanning navigation, product discovery, institutional pages and different stages of the purchase journey.",
        "I took over after the original UX designer left the project. The starting material included approximately three wireframe screens and a key visual created by another designer. I examined the existing website and developed the structural thinking alongside the final interfaces."
      ],
      "tarefa": [
        "Lead the e-commerce design end to end: understand the context, redefine navigation and flows, design the UI, and support handoff, implementation and QA. Cart, Checkout and My Account followed fixed VTEX flows, so my work on those journeys focused on visual presentation, mainly through CSS."
      ],
      "actions": [
        {
          "title": "Analysis, navigation and UI in parallel",
          "text": "I examined the existing website and structured navigation and flows while designing the final screens. There was no separate stage of my own wireframes; experience decisions and interface design developed together."
        },
        {
          "title": "Product discovery and e-commerce pages",
          "text": "I worked on the menu, homepage, product hub, category and product pages, search, institutional content and customer-service interfaces, considering relationships across pages and desktop and mobile versions."
        },
        {
          "title": "Continuing discovery on the 404 page",
          "text": "I proposed showing product suggestions on the error page rather than only offering a return to the homepage, providing another discovery path after unsuccessful navigation."
        },
        {
          "title": "Menu content and interface",
          "text": "I refined descriptions in the institutional menu to fit the component space, aiming for short text that preserved meaning and readability."
        },
        {
          "title": "Specific VTEX constraints",
          "text": "For Cart, Checkout and My Account, I adapted visual presentation to flows already fixed by the platform. These constraints applied to those journeys rather than the entire project."
        },
        {
          "title": "Handoff, implementation and QA",
          "text": "I supported handoff to development and reviewed the implemented interfaces, including mobile. During Design QA, I tested flows end to end, separated interface fixes from content insertion, and prioritized fixes by severity, based on their impact on the main actions in the journey."
        }
      ],
      "imageLabel": "Project screens: Bauducco",
      "resultadoPara": [
        "I delivered the e-commerce design by developing navigation and flow decisions alongside the final UI, and supported the work through implementation and QA. My contribution covered discovery and information pages as well as visual adaptations to journeys with fixed VTEX flows."
      ],
      "resultList": [
        "Took over from a limited starting point and developed UX decisions alongside the UI.",
        "Designed desktop and mobile interfaces for navigation, product discovery and institutional content.",
        "Proposed product discovery on the 404 page and refined menu microcopy.",
        "Supported handoff, implementation and QA while working within the specific VTEX constraints."
      ],
      "note": "",
      "cardDescription": "End-to-end design for Bauducco’s e-commerce: existing-site analysis, navigation and flows developed alongside the UI, handoff, implementation and QA."
    },

    allie: {
      "cardAreas": [
        "Problem framing",
        "User flows",
        "Design challenge"
      ],
      "cardDescription": "Design challenge for shift scheduling in senior living communities: timing rules for confirming shifts, ranking-based replacement, and the flows of the people who build the schedule and the people who work it.",
      "title": "AllieHealth",
      "subtitle": "Design challenge · Caregiver scheduling in senior living · Mobile",
      "tags": "Problem framing · User flows · Design challenge",
      "situacao": [
        "This case is a design challenge from AllieHealth’s hiring process for a designer role. The healthcare startup was building a scheduling tool for senior living communities: residences for people over 65, where hourly caregivers support residents' daily routines. The challenge started from a company brief.",
        "The brief described two profiles. Schedulers, on the administrative staff, build schedules without reliable information about caregiver availability, which leads to coverage gaps and overtime. Caregivers often hold a second job, have family responsibilities, low comfort with technology and frequent last-minute changes.",
        "I worked alone, from the brief. There was no user research or validation. The personas are hypotheses built on the data the company provided."
      ],
      "tarefa": [
        "Propose a mobile solution to collect and validate caregiver availability for regular and additional shifts, with the goal of reducing overtime and coverage gaps. The brief asked for low-fidelity wireframes and UX considerations, to be presented and defended in the interview."
      ],
      "actions": [
        {
          "title": "Framing the problem as two questions",
          "text": "I turned the brief's problem into two questions that guided the rest of the work: how to get confirmation for an additional shift, and how to make sure a caregiver is available for a shift they have confirmed. The first deals with extra capacity. The second deals with the reliability of a schedule already in place."
        },
        {
          "title": "Personas as decision criteria",
          "text": "I built proto-personas for the scheduler and the caregiver from the brief's data. For caregivers, they led to binary actions (accept or cancel) and alerts that work without opening the app. For schedulers, they led to visibility of each shift's status."
        },
        {
          "title": "Ecosystem by moments and time windows",
          "text": "For each question, I mapped the actions of the scheduler, the caregiver, the substitute caregiver and the system across moments and time windows (24h, 4h, 2h, 1h). An improvements row recorded what the system would need to offer: timed push notifications, a caregiver ranking and a last-minute availability status."
        },
        {
          "title": "From an open question to a premise",
          "text": "In the first journey studies, reminders for pending invites changed with the time left before the shift (24–12h, 12–6h, 6–3h). I noted the open question of how far in advance schedulers set shifts. In the next version, I fixed a premise: shifts entered 24 hours ahead, with 4 hours to respond. With it, the reminder, cancellation and replacement rules gained defined moments."
        },
        {
          "title": "Availability for last-minute shifts",
          "text": "I added an “available for last-minute shifts” toggle to the caregiver app. It answers the brief's question about extra capacity and defines who enters the ranking when a shift is left uncovered."
        },
        {
          "title": "Wireframes and visual concept",
          "text": "I designed mobile wireframes for both profiles and a high-fidelity concept: an invite with a countdown, a live lock-screen notification (Live Activities on iOS), a shift card that stays visible after confirmation, a scheduler dashboard by shift window and a caregiver profile."
        }
      ],
      "highlightBlocks": [
        {
          "eyebrow": "Timing rules",
          "title": "Four hours to confirm, with a replacement ready before the deadline",
          "text": "Each shift invite opens a 4-hour window. If the caregiver accepts within the first two hours, the shift goes into the schedule. Without a response, the system escalates in steps: a push notification, a first sound alert and, one hour later, a second alert with a notice about what happens if the shift is not confirmed.\n\nDuring the alerts, the system already starts ranking available caregivers, using criteria such as hours worked in the month and distance. When the window closes, the shift is cancelled automatically and the suggested replacement is ready for the scheduler to approve or change. The final decision stays with the scheduler. The system shortens the gap between a missing response and new coverage.\n\nThe timings are premises of the exercise, and the rules are a design proposal without user validation.",
          "placeholderLabel": "Image coming soon: Caregiver screens within the 4-hour window"
        },
        {
          "eyebrow": "Scheduler view",
          "title": "Each shift's status at the center of the dashboard",
          "text": "I started from the question the brief assigned to schedulers: which shifts are secured and which still depend on a response. I organized the home screen by shift window (7am–3pm, 3pm–11pm, 11pm–7am). Each window shows caregivers on shift, confirmed shifts, pending invites and replacements to approve.\n\nThe states the timing rules create in the caregiver app appear here as tasks for the scheduler. A replacements area gathers uncovered shifts and the system's suggestion, which the scheduler can follow or change.",
          "placeholderLabel": "Image coming soon: Scheduler dashboard by shift window"
        }
      ],
      "imageLabel": "Project screens: AllieHealth",
      "resultadoPara": [
    "I presented the proposal in the interview with the AllieHealth team. The work focuses on defining the rules and states that connect the two profiles.",
    "Expected outcome, per the brief’s goal: fewer uncovered shifts and less overtime. To measure it, I would track the share of shifts confirmed within the 4-hour window, shifts left uncovered and monthly overtime hours."
  ],
      "resultList": [],
      "note": ""
    },
    genial: {
      tags: "Interface design · Component libraries · Design documentation",
      cardAreas: ["Interface design", "Component libraries", "Design documentation"],
      subtitle: "Institutional website, trader experience and editorial blog",
      cardDescription: "Interfaces for an institutional website and trader experience, a component library, and team-based design of the editorial blog.",
      situacao: ["Genial Investimentos needed a coherent digital presence spanning an institutional website, a trader-focused experience, and editorial content."],
      tarefa: ["Create interface patterns and a UI foundation that could serve different content and audience needs early in my product design career."],
      actions: [
        { title: "UI library from scratch", text: "Built reusable foundations and components to improve consistency across three distinct experiences." },
        { title: "Multiple audience contexts", text: "Balanced institutional clarity, dense trader information, and editorial readability." },
        { title: "Responsive delivery", text: "Designed page patterns and states for desktop and mobile implementation." },
      ],
      imageLabel: "Project screens: Genial Investimentos",
      resultadoPara: ["This was an early-career role, so the documentable outcome is qualitative; I did not have access to historical product metrics."],
      resultList: ["The institutional website and editorial blog launched and remain in operation.", "Two different products, institutional and trader, shared a consistent identity.", "A UI library was built from scratch and documented for reuse.", "The blog structure supports multiple editorial formats and dense content."],
      note: "Early professional work (around 2021–2022), included for the strong technical foundations it established.",
    },
    fabi: {
      tags: "User flows · Interface design · Design Systems",
      cardAreas: ["User flows", "Interface design", "Design Systems"],
      subtitle: "Delivery platform for small businesses · SaaS",
      cardDescription: "UX/UI for a delivery platform serving small businesses: order management, menu import, PIX configuration, and financial reports.",
      situacao: [
        "Fabi Delivery was a SaaS product for small businesses to manage menus, orders, delivery, and PIX, Brazil’s instant payment system.",
        "Its users often had limited familiarity with digital tools and no IT support, so the product needed to be approachable without assisted onboarding while still covering daily operations.",
      ],
      tarefa: ["Design UX and UI for the core operational product, menu import, payment setup, financial reporting, and the marketing website."],
      actions: [
        { title: "Order management", text: "A real-time operational view with immediate status and quick actions for busy food-service contexts." },
        { title: "Spreadsheet menu import", text: "Upload, automatic field detection, column mapping, and visual confirmation reduced the largest setup barrier." },
        { title: "Menu management", text: "Clear listing, editing, and loading states supported frequent everyday updates." },
        { title: "PIX setup", text: "Multiple account states used clear guidance to build confidence for non-technical users." },
        { title: "Reporting and balances", text: "Payment reports, date filters, and PIX results helped owners understand business performance." },
      ],
      imageLabel: "Project screens: Fabi Delivery",
      resultadoPara: ["As an early-stage startup and my first role, there are no reliable business metrics. The outcome is the breadth of the shipped scope and the product thinking behind it."],
      resultList: ["The platform launched and was made available in app stores.", "Spreadsheet import addressed the main activation barrier in initial menu setup.", "The product covered orders, menus, PIX, reporting, and the marketing website.", "It was my first experience designing SaaS where the end user and buyer are different people."],
      note: "My first formal product design role, showing product reasoning from the beginning of my career.",
    },
  };

  function merge(base, localized) {
    if (Array.isArray(localized)) {
      return localized.map(function (item, index) {
        return item && typeof item === "object" ? merge((base && base[index]) || {}, item) : item;
      });
    }
    if (!localized || typeof localized !== "object") return localized;
    var output = Object.assign({}, base || {});
    Object.keys(localized).forEach(function (key) {
      var value = localized[key];
      output[key] = value && typeof value === "object" ? merge(output[key], value) : value;
    });
    return output;
  }

  Object.keys(en).forEach(function (slug) {
    window.CASES_DATA.CASES[slug] = merge(window.CASES_DATA.CASES[slug], en[slug]);
  });
})();
