import assert from "node:assert/strict";
import { test } from "node:test";
import { ROLE_ORDER, cardsForRole, isRoleId, roleCards } from "./roles";

const cards = roleCards();

test("every role has at least two proofs and only published ids", () => {
  assert.deepEqual([...ROLE_ORDER], ["automacao", "dados", "front"]);
  for (const role of ROLE_ORDER) {
    assert.ok(cardsForRole(cards, role).length >= 2, `role ${role} has too few proofs`);
  }
  const ids = new Set(cards.map((card) => card.id));
  assert.equal(ids.size, cards.length, "duplicate card id");
});

test("filters return only cards tagged for the role", () => {
  for (const role of ROLE_ORDER) {
    for (const card of cardsForRole(cards, role)) {
      assert.ok(card.roles.includes(role), `${card.id} missing ${role}`);
    }
  }
  assert.equal(cardsForRole(cards, "*").length, cards.length);
});

test("the three authored proofs are curated with demo and limits", () => {
  for (const id of ["shopmind", "supfy", "calcseller", "painel-ia"]) {
    const card = cards.find((item) => item.id === id);
    assert.ok(card, `missing ${id}`);
    assert.ok(card.demo?.startsWith("https://"), `${id} has no demo`);
    assert.ok(card.goal && card.contribution && card.limits, `${id} is not fully curated`);
  }
});

test("client work stays labelled and never gets a public repo", () => {
  const client = cards.filter((card) => card.client);
  assert.ok(client.length >= 1, "no client work labelled");
  for (const card of client) {
    assert.match(card.association ?? "", /Oásis/i);
  }
  const sneakers = cards.find((card) => card.id === "sneakers");
  assert.ok(sneakers?.client);
  assert.equal(sneakers?.repo, undefined);
});

test("every card leads somewhere and every number has evidence", () => {
  for (const card of cards) {
    assert.ok(card.demo || card.repo || card.casePath, `${card.id} has no destination`);
    if (card.evidence) {
      assert.ok(card.evidence.href.startsWith("https://"), `${card.id} evidence link`);
      assert.ok(card.evidence.label[0].length > 0);
    }
  }
});

test("role id guard is strict", () => {
  assert.equal(isRoleId("dados"), true);
  assert.equal(isRoleId("Dados"), false);
  assert.equal(isRoleId(null), false);
  assert.equal(isRoleId("design"), false);
});
