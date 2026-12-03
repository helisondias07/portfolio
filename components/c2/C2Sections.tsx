import Tx from "../Tx";
import "./portfolio.css";

const projects = [
  {
    name: "ShopMind",
    description: [
      "Agente de atendimento com RAG, fontes citadas e transferência para uma pessoa; 17/17 avaliações aprovadas.",
      "Customer-support agent with RAG, cited sources and human handoff; 17/17 evaluation cases passed.",
    ],
    links: [
      ["Demo", "https://shopmind-agent.vercel.app"],
      ["GitHub", "https://github.com/helisondias07/shopmind-agent"],
    ],
  },
  {
    name: "Raiz Insights",
    description: [
      "Painel Text-to-SQL com Qwen 2.5 Coder via Ollama local. A demo pública usa dados fictícios e respostas pré-geradas, sem LLM.",
      "Text-to-SQL analytics panel with Qwen 2.5 Coder through local Ollama. The public demo uses fictional data and pre-generated answers, with no LLM.",
    ],
    links: [
      ["Demo", "https://portfolio-painel-ia.vercel.app"],
      ["GitHub", "https://github.com/helisondias07/portfolio-painel-ia"],
    ],
  },
  {
    name: "Supfy",
    description: [
      "Validação de pedidos em texto livre contra um catálogo central, com n8n e fallback local.",
      "Free-text order validation against a central catalog, with n8n and a local fallback.",
    ],
    links: [
      ["Demo", "https://supfy-mvp.vercel.app"],
      ["GitHub", "https://github.com/helisondias07/supfy-mvp"],
    ],
  },
  {
    name: "OasisEco",
    description: [
      "Plataforma multiagente do Grupo Oásis, com um orquestrador e agentes especialistas. Sem demo pública.",
      "Grupo Oásis' multi-agent platform, built around an orchestrator and specialist agents. No public demo.",
    ],
  },
  {
    name: "HELIOS",
    description: [
      "Assistente desktop com IA para reuniões e live coding, com transcrição de fala em menos de 2 s.",
      "Desktop AI assistant for meetings and live coding, with speech-to-text under 2 seconds.",
    ],
    links: [["GitHub", "https://github.com/helisondias07/HELIOS"]],
  },
  {
    name: "CalcSeller BR",
    description: [
      "26 calculadoras de precificação para vendedores de marketplace, executadas no navegador.",
      "26 pricing calculators for marketplace sellers, running in the browser.",
    ],
    links: [["Demo", "https://calcseller.helison.workers.dev"]],
  }
] as const;

const experience = [
  {
    dates: ["jan 2025 – atual", "Jan 2025 – Present"],
    title: ["Desenvolvedor Full Stack | Engenheiro de Automação com IA", "Full Stack Developer | AI Automation Engineer"],
    company: "Grupo Oásis",
  },
  {
    dates: ["abr 2024 – jan 2025", "Apr 2024 – Jan 2025"],
    title: ["Estagiário de Front-end | Desenvolvedor de E-commerce", "Front-end Developer Intern | E-commerce Developer"],
    company: "Grupo Oásis",
  },
  {
    dates: ["out 2023 – abr 2024", "Oct 2023 – Apr 2024"],
    title: ["Desenvolvedor Web Freelancer", "Freelance Web Developer"],
    company: "Freelance",
  },
] as const;

export default function C2Sections() {
  return (
    <div className="portfolio-content">
      <section id="sobre" className="portfolio-section" aria-labelledby="about-title">
        <div className="portfolio-inner">
          <p className="portfolio-eyebrow"><Tx pt="Sobre" en="About" /></p>
          <h2 id="about-title"><Tx pt="IA e engenharia full stack, em produção." en="AI and full-stack engineering, in production." /></h2>
          <p className="portfolio-lede">
            <Tx
              pt="Sou Helison, AI Engineer e desenvolvedor Full Stack com 3 anos de experiência entregando software em produção: projetos freelance desde 2023 e Grupo Oásis desde 2024. Construo agentes e sistemas multiagente, produtos com LLM e automações, apoiados por engenharia full stack e um foco crescente em dados e analytics."
              en="I'm Helison, an AI Engineer and Full Stack Developer with 3 years of experience shipping production software: freelance projects since 2023 and Grupo Oásis since 2024. I build AI agents and multi-agent systems, LLM-powered products and automations, backed by full-stack engineering and a growing focus on data and analytics."
            />
          </p>
          <ul className="portfolio-keywords">
            <li><Tx pt="Amplo conhecimento de TypeScript, JavaScript, React, Next.js e REST APIs, desenvolvendo interfaces para mais de 15 lojas virtuais em produção (Wake, Nuvemshop)." en="Extensive knowledge of TypeScript, JavaScript, React, Next.js and REST APIs, building storefronts for 15+ e-commerce stores live in production (Wake, Nuvemshop)." /></li>
            <li><Tx pt="Experiência sólida construindo agentes de IA e apps com LLM: tool/function calling, MCP, n8n, Node.js, webhooks e API oficial do WhatsApp Business, com transbordo para humano." en="Solid experience building AI agents and LLM apps: tool/function calling, MCP, n8n, Node.js, webhooks and the WhatsApp Business API, with human handoff." /></li>
            <li><Tx pt="Experiência prática com sistemas multiagente, RAG, LangGraph, guardrails e avaliações automatizadas de LLM; Python (FastAPI, pandas, pytest); Playwright E2E, Docker e CI/CD com GitHub Actions." en="Hands-on experience with multi-agent systems, RAG, LangGraph, guardrails and automated LLM evals; Python (FastAPI, pandas, pytest); Playwright E2E, Docker and GitHub Actions CI/CD." /></li>
            <li><Tx pt="Conhecimento sólido de SQL (PostgreSQL, SQLite, MySQL), Text-to-SQL, pipelines de dados e análise de testes A/B." en="Solid knowledge of SQL (PostgreSQL, SQLite, MySQL), Text-to-SQL, data pipelines and A/B test analysis." /></li>
          </ul>
          <dl className="portfolio-stats">
            <div><dt>15+</dt><dd><Tx pt="lojas em produção" en="stores in production" /></dd></div>
            <div><dt>30+</dt><dd><Tx pt="agentes especialistas na operação" en="specialist agents in my operation" /></dd></div>
            <div><dt>C1</dt><dd><Tx pt="inglês" en="English" /></dd></div>
          </dl>
        </div>
      </section>

      <section id="projetos" className="portfolio-section" aria-labelledby="projects-title">
        <div className="portfolio-inner">
          <p className="portfolio-eyebrow"><Tx pt="Projetos selecionados" en="Selected projects" /></p>
          <h2 id="projects-title"><Tx pt="Trabalho recente" en="Selected work" /></h2>
          <div className="portfolio-projects">
            {projects.map((project, index) => (
              <article className="portfolio-project" key={project.name}>
                <p className="portfolio-index">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <h3>{project.name}</h3>
                  <p><Tx pt={project.description[0]} en={project.description[1]} /></p>
                  {"links" in project && <div className="portfolio-links">
                    {project.links.map(([label, href]) => (
                      <a href={href} target="_blank" rel="noopener noreferrer" key={href}>{label} ↗</a>
                    ))}
                  </div>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experiencia" className="portfolio-section portfolio-experience" aria-labelledby="experience-title">
        <div className="portfolio-inner">
          <p className="portfolio-eyebrow"><Tx pt="Experiência" en="Experience" /></p>
          <h2 id="experience-title"><Tx pt="Trajetória" en="Background" /></h2>
          <ol className="portfolio-jobs">
            {experience.map((job) => (
              <li key={job.dates[1]}>
                <p className="portfolio-dates"><Tx pt={job.dates[0]} en={job.dates[1]} /></p>
                <div>
                  <h3><Tx pt={job.title[0]} en={job.title[1]} /></h3>
                  <p>{job.company}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="portfolio-education"><Tx pt="Bacharelado em Ciência da Computação · Estácio · previsão dez/2027" en="B.Sc. in Computer Science · Estácio · expected Dec 2027" /></p>
        </div>
      </section>
    </div>
  );
}
