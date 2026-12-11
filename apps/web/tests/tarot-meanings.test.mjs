import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

async function load(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
}

const { TAROT_CARDS } = await load("../lib/tarot.ts");
const { getDetailedMeaning } = await load("../lib/tarot-meanings.ts");

test("all cards have distinct upright and reversed readings for each life area", () => {
  for (const card of TAROT_CARDS) {
    const upright = getDetailedMeaning(card, false);
    const reversed = getDetailedMeaning(card, true);
    for (const area of ["relationships", "work", "growth"]) {
      assert.ok(upright[area].length > 40, `${card.id} upright ${area}`);
      assert.ok(reversed[area].length > 40, `${card.id} reversed ${area}`);
      assert.notEqual(upright[area], reversed[area], `${card.id} ${area}`);
    }
  }
  assert.throws(() => getDetailedMeaning({ id: "unknown-card" }, false), /Unbekannte Tarotkarte/);
});
