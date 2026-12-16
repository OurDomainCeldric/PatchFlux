import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../lib/tarot-storage.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { readDaily, writeDaily, deleteDaily } =
  await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

class FakeStorage {
  values = new Map();
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { this.values.set(key, value); }
  removeItem(key) { this.values.delete(key); }
}

const daily = { date: "2024-02-29", card: { id: "major-0", reversed: true } };

test("daily cards round trip and deletion leaves old journal data untouched", () => {
  const storage = new FakeStorage();
  storage.setItem("patchflux.tarot.journal.v1", "private old entries");
  assert.equal(readDaily(storage), null);
  writeDaily(storage, daily);
  assert.deepEqual(readDaily(storage), daily);
  deleteDaily(storage);
  assert.equal(readDaily(storage), null);
  assert.equal(storage.getItem("patchflux.tarot.journal.v1"), "private old entries");
});

test("corrupt or invalid daily cards throw without overwriting data", () => {
  const storage = new FakeStorage();
  writeDaily(storage, daily);
  const key = "patchflux.tarot.daily.v1";
  for (const raw of ["", "{", "null", "[]", '{"date":"2023-02-29","card":{"id":"a","reversed":false}}']) {
    storage.setItem(key, raw);
    assert.throws(() => readDaily(storage));
    assert.equal(storage.getItem(key), raw);
  }
  for (const value of [
    null, {}, { ...daily, extra: true }, { ...daily, date: "2023-02-29" },
    { ...daily, date: "2024-04-31" }, { ...daily, date: "2024-1-01" },
    { ...daily, card: { id: "", reversed: false } },
    { ...daily, card: { id: "a", reversed: "false" } },
  ]) assert.throws(() => writeDaily(storage, value), TypeError);
});

test("storage exceptions propagate unchanged", () => {
  const failure = new Error("storage unavailable");
  const storage = { getItem() { throw failure; }, setItem() { throw failure; }, removeItem() { throw failure; } };
  for (const operation of [() => readDaily(storage), () => writeDaily(storage, daily), () => deleteDaily(storage)]) {
    assert.throws(operation, (error) => error === failure);
  }
});
