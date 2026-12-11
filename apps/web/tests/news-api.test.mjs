import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../lib/api.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { fetchNews } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

test("news source exclusion is sent along with the pagination cursor", async () => {
  const originalFetch = globalThis.fetch;
  let url;
  globalThis.fetch = async (input) => {
    url = input;
    return { ok: true, json: async () => ({ items: [], count: 0, nextCursor: null }) };
  };
  try {
    await fetchNews({ excludeSource: "m365-roadmap", cursor: "next" });
    const params = new URL(url, "https://example.com").searchParams;
    assert.equal(params.get("exclude_source"), "m365-roadmap");
    assert.equal(params.get("cursor"), "next");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
