"use client";

import { useMemo, useState } from "react";
import Tx from "../Tx";
import "./proofs.css";
import {
  ROLE_LABEL,
  ROLE_ORDER,
  cardsForRole,
  roleCards,
  type RoleCard,
  type RoleId,
} from "@/lib/projects/roles";

type Filter = RoleId | "*";

function Chips({ active, onPick, counts }: { active: Filter; onPick: (id: Filter) => void; counts: Record<Filter, number> }) {
  const options: { id: Filter; label: readonly [string, string] }[] = [
    { id: "*", label: ["Todas", "All"] },
    ...ROLE_ORDER.map((id) => ({ id, label: ROLE_LABEL[id] })),
  ];
  return (
    <div className="c2-roles-chips" role="group" aria-label="Filtrar provas por função">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={active === option.id ? "on" : undefined}
          aria-pressed={active === option.id}
          onClick={() => onPick(option.id)}
        >
          <Tx pt={option.label[0]} en={option.label[1]} /> <span aria-hidden>{counts[option.id]}</span>
        </button>
      ))}
    </div>
  );
}

function Card({ card }: { card: RoleCard }) {
  return (
    <article className="c2-proof">
      <div className="c2-proof-top">
        <h3>{card.name}</h3>
        <span className="c2-proof-tag">
          {card.client ? <Tx pt="Cliente" en="Client" /> : <Tx pt="Autoral" en="Personal" />}
        </span>
      </div>
      <p className="c2-proof-proves"><Tx pt={card.proves[0]} en={card.proves[1]} /></p>
      {card.goal ? (
        <p className="c2-proof-line">
          <b><Tx pt="Objetivo:" en="Goal:" /></b> <Tx pt={card.goal[0]} en={card.goal[1]} />
        </p>
      ) : null}
      {card.contribution ? (
        <p className="c2-proof-line">
          <b><Tx pt="Minha parte:" en="My part:" /></b>{" "}
          <Tx pt={card.contribution[0]} en={card.contribution[1]} />
        </p>
      ) : null}
      {card.limits ? (
        <p className="c2-proof-line c2-proof-limit">
          <b><Tx pt="Limite:" en="Limit:" /></b> <Tx pt={card.limits[0]} en={card.limits[1]} />
        </p>
      ) : null}
      {card.association && card.client ? <p className="c2-proof-assoc">{card.association}</p> : null}
      {card.evidence ? (
        <a className="c2-proof-evidence" href={card.evidence.href} target="_blank" rel="noopener">
          <Tx pt={card.evidence.label[0]} en={card.evidence.label[1]} /> ↗
        </a>
      ) : null}
      <p className="c2-proof-links">
        {card.demo ? (
          <a href={card.demo} target="_blank" rel="noopener"><Tx pt="Abrir demo" en="Open demo" /></a>
        ) : null}
        {card.repo ? (
          <a href={card.repo} target="_blank" rel="noopener"><Tx pt="Código" en="Code" /></a>
        ) : null}
        {card.casePath ? <a href={card.casePath}><Tx pt="Ver case" en="View case" /></a> : null}
      </p>
    </article>
  );
}

export default function RoleProofs() {
  const all = useMemo(() => roleCards(), []);
  const [role, setRole] = useState<Filter>("*");
  const counts = useMemo(() => {
    const base = { "*": all.length } as Record<Filter, number>;
    for (const id of ROLE_ORDER) base[id] = cardsForRole(all, id).length;
    return base;
  }, [all]);
  const visible = cardsForRole(all, role);

  return (
    <section id="provas" className="c2-sec c2-proofs" aria-labelledby="c2-proofs-h">
      <div className="c2-wrap">
        <div className="c2-head">
          <span className="mo abk" data-rise><Tx pt="Por função" en="By role" /></span>
          <h2 className="c2-h2" id="c2-proofs-h" data-lines>
            <Tx pt="Escolha a vaga, veja a prova" en="Pick the role, see the proof" />
          </h2>
        </div>
        <p className="c2-proofs-intro">
          <Tx
            pt="Filtre pelo que a vaga pede. Cada cartão leva à demo, ao código ou ao case; números só aparecem com link para a evidência. Trabalho de cliente continua marcado como cliente."
            en="Filter by what the role asks for. Each card leads to the demo, the code or the case; a number only appears with a link to its evidence. Client work stays marked as client work."
          />
        </p>
        <Chips active={role} onPick={setRole} counts={counts} />
        <p className="c2-proofs-count" aria-live="polite">
          <b>{visible.length}</b> {visible.length === 1 ? "prova" : "provas"}
        </p>
        <div className="c2-proof-grid">
          {visible.map((card) => <Card key={card.id} card={card} />)}
        </div>
      </div>
    </section>
  );
}
