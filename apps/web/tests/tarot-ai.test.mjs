import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../lib/tarot-ai.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { tarotAiAvailability, interpretTarot } =
  await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const card = { id: "major-0", name: "Der Narr", upright: "Neubeginn", reversed: "Vorsicht" };

test("reports unsupported browsers without starting a model", async () => {
  assert.equal(await tarotAiAvailability(), "unavailable");
  await assert.rejects(interpretTarot("Frage?", [{ card, reversed: false }], new AbortController().signal, () => {}), /nicht unterstützt/);
});

test("uses a local German session and card orientations, then destroys it", async () => {
  let destroyed = false;
  let received;
  let progress;
  globalThis.LanguageModel = {
    async availability(options) {
      assert.deepEqual(options.expectedOutputs[0].languages, ["de"]);
      return "downloadable";
    },
    async create(options) {
      assert.deepEqual(options.expectedInputs[0].languages, ["de"]);
      assert.match(options.initialPrompts[0].content, /nicht als Vorhersage/);
      options.monitor({ addEventListener(_type, listener) { listener({ loaded: 0.5 }); } });
      return {
        async prompt(input) { received = JSON.parse(input); return "  Ein Impuls.  "; },
        destroy() { destroyed = true; },
      };
    },
  };
  try {
    assert.equal(await tarotAiAvailability(), "downloadable");
    const result = await interpretTarot(" Wie weiter? ", [
      { card, reversed: false }, { card, reversed: true }, { card, reversed: false },
    ], new AbortController().signal, (value) => { progress = value; });
    assert.equal(result, "Ein Impuls.");
    assert.equal(progress, 0.5);
    assert.equal(received.frage, "Wie weiter?");
    assert.deepEqual(received.karten.map((item) => item.position), ["Vergangenheit", "Gegenwart", "Mögliche Entwicklung"]);
    assert.equal(received.karten[1].lage, "umgekehrt");
    assert.equal(received.karten[1].grunddeutung, "Vorsicht");
    assert.equal(destroyed, true);
  } finally {
    delete globalThis.LanguageModel;
  }
});

test("rejects invalid input and closes the model after an inference error", async () => {
  let destroyed = false;
  let creates = 0;
  globalThis.LanguageModel = {
    async create() {
      creates++;
      return { async prompt() { throw new Error("model failed"); }, destroy() { destroyed = true; } };
    },
  };
  try {
    const signal = new AbortController().signal;
    await assert.rejects(interpretTarot("", [{ card, reversed: false }], signal, () => {}));
    await assert.rejects(interpretTarot("x".repeat(801), [{ card, reversed: false }], signal, () => {}));
    assert.equal(creates, 0);
    await assert.rejects(interpretTarot("Frage?", [{ card, reversed: false }], signal, () => {}), /model failed/);
    assert.equal(destroyed, true);
  } finally {
    delete globalThis.LanguageModel;
  }
});

test("aborting while the model starts does not send the question and closes the session", async () => {
  let destroyed = false;
  let prompted = false;
  const controller = new AbortController();
  globalThis.LanguageModel = {
    async create() {
      controller.abort();
      return {
        async prompt() { prompted = true; return "unexpected"; },
        destroy() { destroyed = true; },
      };
    },
  };
  try {
    await assert.rejects(interpretTarot("Frage?", [{ card, reversed: false }], controller.signal, () => {}), { name: "AbortError" });
    assert.equal(prompted, false);
    assert.equal(destroyed, true);
  } finally {
    delete globalThis.LanguageModel;
  }
});
