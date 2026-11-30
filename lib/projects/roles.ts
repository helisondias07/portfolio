import { publishedProjects } from "./catalog";
import { isGithubUrl } from "./explore";

/** How a recruiter can read the work: automation/AI, data/FDE, front-end. */
export const ROLE_ORDER = ["automacao", "dados", "front"] as const;
export type RoleId = (typeof ROLE_ORDER)[number];
export type Copy = readonly [string, string];

export const ROLE_LABEL: Record<RoleId, Copy> = {
  automacao: ["Automação com IA", "AI automation"],
  dados: ["Dados e FDE", "Data and FDE"],
  front: ["Front-end", "Front-end"],
};

/** One-line proof per project, shown on the home role filter. */
type Curated = {
  roles: RoleId[];
  proves: Copy;
  goal?: Copy;
  contribution?: Copy;
  limits?: Copy;
  evidence?: { label: Copy; href: string };
};

const CURATED: Record<string, Curated> = {
  shopmind: {
    roles: ["automacao", "dados"],
    proves: [
      "Responde preço e estoque só com o que o catálogo confirma e passa para atendente quando não sabe.",
      "Answers price and stock only from what the catalog confirms, and hands off when it does not know.",
    ],
    goal: [
      "Transformar preço, estoque, pedido e política em resposta com fonte, sem número inventado.",
      "Turn price, stock, order and policy into an answer with a source, without an invented number.",
    ],
    contribution: [
      "Grafo LangGraph com tools de catálogo, pedido e frete, guardas de entrada e saída e handoff.",
      "LangGraph workflow with catalog, order and shipping tools, input/output guards and handoff.",
    ],
    limits: [
      "Dados fictícios da Lume; a demo não confirma pedido em sistema real.",
      "Fictional Lume data; the demo does not confirm an order in a real system.",
    ],
    evidence: {
      label: ["17 casos de avaliação executados", "17 eval cases executed"],
      href: "https://shopmind-agent.vercel.app/api/evals",
    },
  },
  loop: {
    roles: ["automacao"],
    proves: [
      "Loop de agentes com gates explícitos: cada passo só segue quando o critério é cumprido.",
      "Agent loop with explicit gates: each step only continues when its criterion is met.",
    ],
    limits: ["Roda local; não há ganho de tempo medido.", "Runs locally; no measured time gain."],
  },
  critica: {
    roles: ["automacao"],
    proves: [
      "Critica um plano escrito sem executar nada: aponta risco e pergunta que falta.",
      "Critiques a written plan without executing it: flags risk and missing questions.",
    ],
    limits: ["Não executa o plano criticado.", "Does not execute the plan it critiques."],
  },
  benchmark: {
    roles: ["dados"],
    proves: [
      "Compara JSON e Protobuf com o mesmo conjunto de dados e registra cada execução.",
      "Compares JSON and Protobuf on the same data set and records each run.",
    ],
    limits: ["Sem resultado publicado como ganho universal.", "No result published as a universal gain."],
  },
  timesheet: {
    roles: ["dados", "front"],
    proves: [
      "Timesheet que mantém horas não informadas vazias em vez de estimar.",
      "A timesheet that keeps unreported hours empty instead of estimating them.",
    ],
    limits: ["Dados sintéticos; não é folha de pagamento.", "Synthetic data; not payroll."],
  },
  emporio: {
    roles: ["automacao"],
    proves: [
      "Agente de loja fictícia que consulta catálogo CSV e recusa o que não está na base.",
      "Fictional store agent that reads a CSV catalog and refuses what is not in it.",
    ],
    limits: ["Loja fictícia; sem uso em loja real.", "Fictional store; not used in a real shop."],
  },
  sneakers: {
    roles: ["front"],
    proves: [
      "Storefront de tênis na Wake: layout mobile-first, checkout e endereço.",
      "Sneaker storefront on Wake: mobile-first layout, checkout and address flows.",
    ],
    limits: ["Trabalho de cliente; sem repositório público.", "Client work; no public repository."],
  },
  yamuna: {
    roles: ["front"],
    proves: [
      "Tema e migração para Nuvemshop, com plano de performance da home.",
      "Theme and migration to Nuvemshop, with a home performance plan.",
    ],
    limits: ["Trabalho de cliente; números da home são diagnóstico, não resultado.", "Client work; home figures are a diagnosis, not an outcome."],
  },
};

/** Authored work that lives outside the portfolio catalog (no case page). */
const EXTERNAL: RoleCardSeed[] = [
  {
    id: "painel-ia",
    name: "Raiz / Insights",
    roles: ["automacao", "dados", "front"],
    proves: [
      "Painel que responde receita, ticket e recompra em português, com SQL somente leitura sobre dados sintéticos.",
      "A dashboard that answers revenue, average ticket and repeat-purchase questions in Portuguese, with read-only SQL over synthetic data.",
    ],
    goal: [
      "Responder pergunta de operação sem depender de relatório manual.",
      "Answer operations questions without depending on a manual report.",
    ],
    contribution: [
      "Seed sintético reproduzível, agente SQL local (Qwen 2.5 Coder), executor somente leitura e avaliação com 20 perguntas inéditas.",
      "Reproducible synthetic seed, local SQL agent (Qwen 2.5 Coder), read-only executor and an evaluation with 20 unseen questions.",
    ],
    limits: [
      "Dados fictícios; a demo pública usa respostas pré-geradas, sem LLM; o holdout é pequeno e foi executado uma vez.",
      "Fictional data; the public demo uses pre-generated answers, no LLM; the holdout is small and was run once.",
    ],
    demo: "https://portfolio-painel-ia.vercel.app",
    repo: "https://github.com/helisondias07/portfolio-painel-ia",
    evidence: {
      label: [
        "30/30 no conjunto de ajuste · 15/20 no holdout inédito (75%)",
        "30/30 on the tuning set · 15/20 on the unseen holdout (75%)",
      ],
      href: "https://github.com/helisondias07/portfolio-painel-ia#readme",
    },
  },
  {
    id: "supfy",
    name: "Supfy",
    roles: ["automacao", "dados"],
    proves: [
      "Transforma pedido em texto livre em itens validados por catálogo, sem LLM, e deixa exceção com o operador.",
      "Turns a free-text order into catalog-validated items, without an LLM, and leaves exceptions to the operator.",
    ],
    goal: [
      "Evitar erro de item, unidade, preço e estoque no pedido que chega por mensagem.",
      "Avoid item, unit, price and stock errors in orders that arrive by message.",
    ],
    contribution: [
      "Parser determinístico, validação contra catálogo sintético, fila de revisão e fallback explícito do n8n.",
      "Deterministic parser, validation against a synthetic catalog, review queue and explicit n8n fallback.",
    ],
    limits: [
      "Dados sintéticos; não envia WhatsApp nem confirma pedido real.",
      "Synthetic data; it does not send WhatsApp messages or confirm a real order.",
    ],
    demo: "https://supfy-mvp.vercel.app",
    repo: "https://github.com/helisondias07/supfy-mvp",
    evidence: {
      label: ["4 cenários cobertos por teste", "4 scenarios covered by tests"],
      href: "https://github.com/helisondias07/supfy-mvp/blob/main/src/lib/__tests__/demo-transcript.test.ts",
    },
  },
  {
    id: "calcseller",
    name: "CalcSeller BR",
    roles: ["dados", "front"],
    proves: [
      "26 calculadoras de precificação que rodam no navegador e mostram a conta.",
      "26 pricing calculators that run in the browser and show the math.",
    ],
    goal: [
      "Dar ao vendedor uma conta de taxa e margem que ele possa conferir.",
      "Give the seller a fee and margin calculation they can check.",
    ],
    contribution: [
      "Front-end das calculadoras, motor de cálculo local e publicação na Cloudflare.",
      "Calculator front-end, local calculation engine and Cloudflare deployment.",
    ],
    limits: [
      "Atribuição de afiliado e receita não confirmadas; taxas variam por conta.",
      "Affiliate attribution and revenue are unconfirmed; fees vary per account.",
    ],
    demo: "https://calcseller.helison.workers.dev",
    evidence: {
      label: ["26 calculadoras publicadas", "26 published calculators"],
      href: "https://calcseller.helison.workers.dev",
    },
  },
];

export type RoleCard = {
  id: string;
  name: string;
  roles: RoleId[];
  proves: Copy;
  association?: string;
  client: boolean;
  demo?: string;
  repo?: string;
  casePath?: string;
  goal?: Copy;
  contribution?: Copy;
  limits?: Copy;
  evidence?: { label: Copy; href: string };
};

type RoleCardSeed = Pick<RoleCard, "id" | "name" | "roles" | "proves"> &
  Partial<Omit<RoleCard, "id" | "name" | "roles" | "proves">>;

export function isRoleId(value: string | null | undefined): value is RoleId {
  return value != null && (ROLE_ORDER as readonly string[]).includes(value);
}

export function cardsForRole(cards: readonly RoleCard[], role: RoleId | "*"): RoleCard[] {
  if (role === "*") return [...cards];
  return cards.filter((card) => card.roles.includes(role));
}

export function roleCards(): RoleCard[] {
  const cards: RoleCard[] = publishedProjects()
    .filter((project) => project.id in CURATED)
    .map((project) => {
      const curated = CURATED[project.id];
      const repo = project.repo ?? (isGithubUrl(project.url) ? project.url : undefined);
      return {
        id: project.id,
        name: project.name,
        roles: curated.roles,
        proves: curated.proves,
        association: project.association,
        client: /Oásis/i.test(project.association),
        demo: project.demo,
        repo,
        casePath: `/projetos/${project.id}`,
        goal: curated.goal,
        contribution: curated.contribution,
        limits: curated.limits,
        evidence: curated.evidence,
      };
    });
  const byId = new Map(cards.map((card) => [card.id, card]));
  for (const seed of EXTERNAL) {
    if (!byId.has(seed.id)) cards.push({ client: false, ...seed });
  }
  return cards;
}
