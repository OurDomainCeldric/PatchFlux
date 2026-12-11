import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const require = createRequire(import.meta.url);
const options = { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 };
const deckSource = await readFile(new URL("../lib/tarot.ts", import.meta.url), "utf8");
const deckCode = ts.transpileModule(deckSource, { compilerOptions: options }).outputText;
const { TAROT_CARDS } = await import(`data:text/javascript;base64,${Buffer.from(deckCode).toString("base64")}`);
const artSource = await readFile(new URL("../components/TarotArt.tsx", import.meta.url), "utf8");
const artCode = ts.transpileModule(artSource, { compilerOptions: { ...options, jsx: ts.JsxEmit.ReactJSX } })
  .outputText.replaceAll('"react/jsx-runtime"', JSON.stringify(pathToFileURL(require.resolve("react/jsx-runtime")).href));
const { TarotArt } = await import(`data:text/javascript;base64,${Buffer.from(artCode).toString("base64")}`);

test("each card renders its own complete original illustration", () => {
  const illustrations = TAROT_CARDS.map((card) => renderToStaticMarkup(React.createElement(TarotArt, { card })));
  assert.equal(new Set(illustrations).size, 78);
  for (const illustration of illustrations) {
    assert.match(illustration, /<svg/);
    assert.ok((illustration.match(/<path/g) ?? []).length >= 3);
    assert.doesNotMatch(illustration, /NaN|undefined/);
  }
});
