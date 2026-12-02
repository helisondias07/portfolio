import { dict } from "@/lib/i18n/dict";
import Tx from "./Tx";

export default function Hero() {
  return (
    <header className="portfolio-hero" id="hero">
      <div className="portfolio-hero-inner">
        <p className="portfolio-eyebrow"><Tx pt="Portfólio · Remoto" en="Portfolio · Remote" /></p>
        <h1>{dict.en.hero.name}</h1>
        <p className="portfolio-hero-role"><Tx pt="AI Engineer · Engenheiro Full Stack · Engenheiro de Dados" en="AI Engineer · Full Stack Engineer · Data Engineer" /></p>
        <p className="portfolio-hero-summary">
          <Tx
            pt="Construo agentes de IA, produtos com LLM e software full stack para operações reais."
            en="I build AI agents, LLM-powered products and full-stack software for real-world operations."
          />
        </p>
        <div className="portfolio-hero-actions">
          <a className="portfolio-primary-link" href="#projetos"><Tx pt="Ver projetos" en="View projects" /></a>
          <a className="portfolio-secondary-link" href="#contato"><Tx pt="Falar comigo" en="Get in touch" /></a>
        </div>
      </div>
    </header>
  );
}
