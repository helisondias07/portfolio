export type Lang = "pt" | "en";

export type Segment = readonly [text: string, em: boolean];
export type TermLine = readonly [label: string, value: string];
export type TermCmd = readonly [command: string, lines: readonly TermLine[]];

export type Skill = { readonly title: string; readonly body: string; readonly wide?: boolean };

export type Dict = {
  meta: { title: string; description: string; htmlLang: string; locale: string };
  nav: { about: string; projects: string; contact: string; skip: string; open: string; close: string };
  langToggle: { label: string };
  theme: { label: string };
  hero: {
    tag: string;
    name: string;
    role: string;
    headline: string;
    ctaProjects: string;
    ctaContact: string;
    terminal: string;
    now: string;
    nowLine: string;
    online: string;
    message: string;
    space: string;
    hintKb: string;
    hintTab: string;
    hintPh: string;
    hintTabChat: string;
    hintPhChat: string;
    location: string;
    cmds: readonly TermCmd[];
    messages: readonly string[];
  };
  about: {
    kicker: string;
    bio: readonly Segment[];
    counters: { years: string; months: string; yearsAria: string; experience: string };
    skills: readonly Skill[];
  };
  projectsUi: {
    kicker: string;
    title: string;
    lede: string;
    featured: string;
    carousel: string;
    carouselLabel: string;
    prev: string;
    next: string;
    dots: string;
    select: string;
    preview: string;
    visit: string;
    visitSite: string;
    clickDetails: string;
    goTo: string;
    desktop: string;
    mobile: string;
    overview: string;
    roleFallback: string;
    filters: string;
    filterAll: string;
    filterEcommerce: string;
    filterFront: string;
    filterAuthored: string;
    index: string;
    empty: string;
    buildProblem: string;
    buildApproach: string;
    buildDecisions: string;
    buildLearnings: string;
    visitRepo: string;
    openCase: string;
    laneAuthored: string;
    laneStorefronts: string;
    backToWork: string;
    notFound: string;
    buildLimits: string;
    mvpBadge: string;
    visitDemo: string;
    visitGithub: string;
  };
  contact: {
    kicker: string;
    lets: string;
    talk: string;
    lede: string;
    email: string;
    cv: string;
    location: string;
  };
  newsletter: {
    blurb: string;
    placeholder: string;
    submit: string;
    invalid: string;
    sending: string;
    ok: string;
    rate: string;
    off: string;
    fail: string;
  };
  perf: { badge: string; measured: string; device: string; practices: string };
};

const stackBody = "React, Next.js, Vue.js, TypeScript, JavaScript, HTML5, CSS3, Scriban, Python, N8N";

export const dict: Record<Lang, Dict> = {
  pt: {
    meta: {
      title: "Helison Dias — AI Engineer · Full Stack Engineer · Data Engineer",
      description:
        "Helison Dias — AI Engineer, desenvolvedor Full Stack e de Dados. Agentes de IA, produtos com LLM e software em produção para mais de 15 lojas.",
      htmlLang: "pt-BR",
      locale: "pt_BR",
    },
    nav: {
      about: "Sobre",
      projects: "Projetos",
      contact: "Contato",
      skip: "Ir para o conteúdo",
      open: "Abrir menu",
      close: "Fechar menu",
    },
    langToggle: { label: "Idioma: português. Mudar para inglês" },
    theme: { label: "Alternar tema claro/escuro" },
    hero: {
      tag: "AI Engineer · Full Stack Engineer · Data Engineer",
      name: "Helison Dias",
      role: "AI Engineer · Full Stack Engineer · Data Engineer",
      headline: "AI Engineer · Full Stack Engineer · Data Engineer",
      ctaProjects: "Ver projetos",
      ctaContact: "Falar comigo",
      terminal: "Terminal",
      now: "AGORA",
      nowLine: "Helison · agora",
      online: "online",
      message: "Mensagem",
      space: "espaço",
      hintKb: "Digite no seu teclado",
      hintTab: "Tablet · teclado aberto",
      hintPh: "Celular · teclado aberto",
      hintTabChat: "Tablet · conversa",
      hintPhChat: "Celular · conversa",
      location: "Bom Jardim, RJ (remoto)",
      cmds: [
        ["sobreMim", [
          ["", "Helison Dias"],
          ["", "AI Engineer · Full Stack Engineer · Data Engineer"],
          ["", "Bom Jardim, RJ (remoto)"],
        ]],
        ["exp", [
          ["jan/2025 – atual", "Full Stack Developer · AI Automation Engineer · Grupo Oásis"],
          ["abr/2024 – jan/2025", "Front-end Developer Intern · E-commerce Developer · Grupo Oásis"],
          ["out/2023 – abr/2024", "Freelance Web Developer"],
        ]],
        ["stack", [
          ["frontend", "React · Next.js · Vue.js · TypeScript"],
          ["e-commerce", "Wake · Scriban · Nuvemshop"],
          ["ia", "LangGraph · Claude Code · N8N"],
          ["testes", "Jest · RTL · Vitest · Playwright"],
        ]],
        ["contato", [
          ["email", "helisondias07@gmail.com"],
          ["linkedin", "linkedin.com/in/helisondias"],
          ["github", "github.com/helisondias07"],
        ]],
      ],
      messages: ["LangGraph", "Wake", "Next.js", "React", "TypeScript"],
    },
    about: {
      kicker: "Sobre",
      bio: [["Sou Helison, AI Engineer e desenvolvedor Full Stack com 3 anos de experiência em software de produção, freelas desde 2023 e Grupo Oásis desde 2024. Construo agentes e produtos com LLM, com foco crescente em dados e analytics. Mais de 15 lojas de e-commerce em produção.", false]],
      counters: {
        years: "anos e",
        months: "meses",
        yearsAria: "3 anos de experiência",
        experience: "experiência em tecnologia",
      },
      skills: [
        { title: "Stack", body: stackBody },
        { title: "Plataformas", body: "Wake, Nuvemshop, integrações REST" },
        {
          title: "IA no fluxo de trabalho",
          wide: true,
          body: "Construo ecossistemas de agentes de IA que trabalham em conjunto: agentes especializados por função, servidores MCP integrados às plataformas de e-commerce, revisão visual automatizada e memória com lições aprendidas. Uso IA generativa de código no dia a dia para transformar designs em interfaces, refatorar e acelerar entregas, sempre com revisão humana no fim.",
        },
        { title: "Formação", body: "Ciência da Computação (Estácio), em andamento. Inglês C1" },
      ],
    },
    projectsUi: {
      kicker: "Cases selecionados",
      title: "Projetos",
      lede: "Storefronts em produção, mais o processo nos projetos autorais — agente de atendimento, sala de cinema e MVPs públicos no GitHub.",
      featured: "Case em destaque",
      carousel: "carrossel",
      carouselLabel: "Projetos",
      prev: "Projeto anterior",
      next: "Próximo projeto",
      dots: "Indicadores de projeto",
      select: "Selecionar projeto: ",
      preview: "Prévia do projeto: ",
      visit: "Visitar site ↗",
      visitSite: "Visitar site",
      clickDetails: "Clique para ver detalhes",
      goTo: "Ir para ",
      desktop: "versão desktop",
      mobile: "versão mobile",
      overview: "Visão geral",
      roleFallback: "Minha atuação",
      filters: "Filtrar projetos",
      filterAll: "Todos",
      filterEcommerce: "E-commerce",
      filterFront: "Frontend",
      filterAuthored: "Autoria",
      index: "Índice",
      empty: "Nenhum projeto nesta categoria.",
      buildProblem: "Problema",
      buildApproach: "Como foi feito",
      buildDecisions: "Decisões",
      buildLearnings: "Aprendizados",
      visitRepo: "Ver repositório",
      openCase: "Abrir o case",
      laneAuthored: "Autoria",
      laneStorefronts: "E-commerce",
      backToWork: "Todos os projetos",
      notFound: "Esta página não está no portfólio público.",
      buildLimits: "Limitações",
      mvpBadge: "MVP",
      visitDemo: "Demo ao vivo",
      visitGithub: "GitHub",
    },
    contact: {
      kicker: "Contato",
      lets: "Vamos",
      talk: "conversar?",
      lede: "AI Engineer e desenvolvedor Full Stack com experiência em agentes de IA, e-commerce e automação. Aberto a oportunidades remotas.",
      email: "E-mail",
      cv: "Baixar CV",
      location: "Bom Jardim, RJ (remoto)",
    },
    newsletter: {
      blurb: "Novidades sobre projetos e o que ando construindo. Sem spam.",
      placeholder: "seu@email.com",
      submit: "Inscrever",
      invalid: "Digite um e-mail válido.",
      sending: "Enviando…",
      ok: "Pronto! Enviei uma confirmação para {email}.",
      rate: "Muitas tentativas. Tente novamente mais tarde.",
      off: "A newsletter ainda não está ativa. Fale comigo pelo WhatsApp ou LinkedIn.",
      fail: "Não foi possível inscrever agora. Tente novamente em instantes.",
    },
    perf: {
      badge: "Selo de performance Lighthouse",
      measured: "medido em",
      device: "Dispositivo",
      practices: "Práticas",
    },
  },
  en: {
    meta: {
      title: "Helison Dias — AI Engineer · Full Stack Engineer · Data Engineer",
      description:
        "Helison Dias — AI Engineer, Full Stack Developer and Data Engineer. AI agents, LLM-powered products and production software for 15+ stores.",
      htmlLang: "en",
      locale: "en_US",
    },
    nav: {
      about: "About",
      projects: "Projects",
      contact: "Contact",
      skip: "Skip to content",
      open: "Open menu",
      close: "Close menu",
    },
    langToggle: { label: "Language: English. Switch to Portuguese" },
    theme: { label: "Toggle light and dark theme" },
    hero: {
      tag: "AI Engineer · Full Stack Engineer · Data Engineer",
      name: "Helison Dias",
      role: "AI Engineer · Full Stack Engineer · Data Engineer",
      headline: "AI Engineer · Full Stack Engineer · Data Engineer",
      ctaProjects: "See work",
      ctaContact: "Get in touch",
      terminal: "Terminal",
      now: "NOW",
      nowLine: "Helison · now",
      online: "online",
      message: "Message",
      space: "space",
      hintKb: "Type on your keyboard",
      hintTab: "Tablet · keyboard open",
      hintPh: "Phone · keyboard open",
      hintTabChat: "Tablet · chat",
      hintPhChat: "Phone · chat",
      location: "Bom Jardim, RJ (remote)",
      cmds: [
        ["about", [
          ["", "Helison Dias"],
          ["", "full-stack developer focused on AI"],
          ["", "Bom Jardim, RJ (remote)"],
        ]],
        ["exp", [
          ["Jan 2025 – Present", "Full Stack Developer · AI Automation Engineer · Grupo Oásis"],
          ["Apr 2024 – Jan 2025", "Front-end Developer Intern · E-commerce Developer · Grupo Oásis"],
          ["Oct 2023 – Apr 2024", "Freelance Web Developer"],
        ]],
        ["stack", [
          ["frontend", "React · Next.js · Vue.js · TypeScript"],
          ["e-commerce", "Wake · Scriban · Nuvemshop"],
          ["ai", "LangGraph · Claude Code · N8N"],
          ["testing", "Jest · RTL · Vitest · Playwright"],
        ]],
        ["contact", [
          ["email", "helisondias07@gmail.com"],
          ["linkedin", "linkedin.com/in/helisondias"],
          ["github", "github.com/helisondias07"],
        ]],
      ],
      messages: ["LangGraph", "Wake", "Next.js", "React", "TypeScript"],
    },
    about: {
      kicker: "About",
      bio: [["I'm Helison, an AI Engineer and Full Stack Developer with 3 years of experience shipping production software, freelance projects since 2023 and Grupo Oásis since 2024. I build AI agents and LLM products, with a growing focus on data and analytics. 15+ e-commerce stores in production.", false]],
      counters: {
        years: "years,",
        months: "months",
        yearsAria: "3 years of experience",
        experience: "experience in tech",
      },
      skills: [
        { title: "Stack", body: stackBody },
        { title: "Platforms", body: "Wake, Nuvemshop, REST integrations" },
        {
          title: "AI in the workflow",
          wide: true,
          body: "I build ecosystems of AI agents that work together: role-specific agents, MCP servers connected to the e-commerce platforms, automated visual review, and a memory of lessons learned. I use generative AI for code every day to turn designs into interfaces, refactor, and ship faster, always with a human review at the end.",
        },
        { title: "Education", body: "Computer Science (Estácio), in progress. English C1" },
      ],
    },
    projectsUi: {
      kicker: "Selected work",
      title: "Projects",
      lede: "Production storefronts, plus the build process on authored work — a store-attendant agent, a real-time cinema room, and public GitHub MVPs.",
      featured: "Featured case",
      carousel: "carousel",
      carouselLabel: "Projects",
      prev: "Previous project",
      next: "Next project",
      dots: "Project indicators",
      select: "Select project: ",
      preview: "Project preview: ",
      visit: "Visit site ↗",
      visitSite: "Visit site",
      clickDetails: "Click for details",
      goTo: "Go to ",
      desktop: "desktop view",
      mobile: "mobile view",
      overview: "Overview",
      roleFallback: "What I did",
      filters: "Filter projects",
      filterAll: "All",
      filterEcommerce: "E-commerce",
      filterFront: "Frontend",
      filterAuthored: "Authored",
      index: "Index",
      empty: "No projects in this category.",
      buildProblem: "Problem",
      buildApproach: "How it was built",
      buildDecisions: "Decisions",
      buildLearnings: "What I learned",
      visitRepo: "View repository",
      openCase: "Open the case",
      laneAuthored: "Authored",
      laneStorefronts: "E-commerce",
      backToWork: "All projects",
      notFound: "This page is not on the public portfolio.",
      buildLimits: "Limits",
      mvpBadge: "MVP",
      visitDemo: "Live demo",
      visitGithub: "GitHub",
    },
    contact: {
      kicker: "Contact",
      lets: "Let's",
      talk: "talk?",
      lede: "AI Engineer and Full Stack Developer working across AI agents, e-commerce and automation. Open to remote roles.",
      email: "Email",
      cv: "Download CV",
      location: "Bom Jardim, RJ (remote)",
    },
    newsletter: {
      blurb: "Updates on projects and what I'm building. No spam.",
      placeholder: "you@email.com",
      submit: "Subscribe",
      invalid: "Enter a valid email.",
      sending: "Sending…",
      ok: "You're subscribed. I sent a confirmation to {email}.",
      rate: "Too many attempts. Try again later.",
      off: "The newsletter isn't live yet. Reach me on WhatsApp or LinkedIn.",
      fail: "Couldn't subscribe right now. Try again in a moment.",
    },
    perf: {
      badge: "Lighthouse performance badge",
      measured: "measured on",
      device: "Device",
      practices: "Best",
    },
  },
};
