import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";
import { webcrypto } from "node:crypto";

const source = await readFile(new URL("../lib/tarot.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { TAROT_CARDS, shuffleDeck } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

test("the complete deck has unique cards and distinct readings in both orientations", () => {
  assert.equal(TAROT_CARDS.length, 78);
  assert.equal(new Set(TAROT_CARDS.map((card) => card.id)).size, 78);
  assert.equal(TAROT_CARDS.filter((card) => card.family === "Große Arkana").length, 22);
  for (const family of ["Stäbe", "Kelche", "Schwerter", "Münzen"]) {
    assert.equal(TAROT_CARDS.filter((card) => card.family.startsWith(family)).length, 14);
  }
  for (const card of TAROT_CARDS) {
    assert.ok(card.upright.length > 50 && card.reversed.length > 50);
    assert.notEqual(card.upright, card.reversed);
  }
});

test("shuffling keeps every card exactly once and assigns a fixed orientation", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "crypto");
  Object.defineProperty(globalThis, "crypto", { value: webcrypto, configurable: true });
  try {
    const deck = shuffleDeck();
    assert.equal(deck.length, 78);
    assert.deepEqual(new Set(deck.map((entry) => entry.card.id)), new Set(TAROT_CARDS.map((card) => card.id)));
    assert.ok(deck.every((entry) => typeof entry.reversed === "boolean"));
  } finally {
    if (original) Object.defineProperty(globalThis, "crypto", original);
    else delete globalThis.crypto;
  }
});

test("shuffle rejects out-of-range random values and preserves independently chosen orientations", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "crypto");
  const values = [0, 1, 0, 0xffffffff, 2, 1];
  let calls = 0;
  Object.defineProperty(globalThis, "crypto", {
    configurable: true,
    value: { getRandomValues: (buffer) => { buffer[0] = values[calls++]; return buffer; } },
  });
  try {
    const cards = TAROT_CARDS.slice(0, 3);
    const deck = shuffleDeck(cards);
    assert.equal(calls, 6);
    assert.deepEqual(deck.map((entry) => entry.card.id), cards.map((card) => card.id));
    assert.deepEqual(deck.map((entry) => entry.reversed), [false, true, false]);
    assert.deepEqual(cards.map((card) => card.id), TAROT_CARDS.slice(0, 3).map((card) => card.id));
  } finally {
    if (original) Object.defineProperty(globalThis, "crypto", original);
    else delete globalThis.crypto;
  }
});
