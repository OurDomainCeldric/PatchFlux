import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../lib/tarot-storage.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { readDaily, writeDaily, deleteDaily, readJournal, writeJournal } =
  await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

class FakeStorage {
  values = new Map();
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { this.values.set(key, value); }
  removeItem(key) { this.values.delete(key); }
}

const daily = { date: "2024-02-29", card: { id: "unknown-card", reversed: true } };
const journal = [
  { id: "entry-1", createdAt: "2026-12-11T23:59:59.123Z", text: "Private\nthoughts", cards: [daily.card], spread: "daily" },
  { id: "entry-2", createdAt: "2026-12-12T01:00:00+01:00", text: "", cards: [], spread: "three" },
  { id: "entry-3", createdAt: "2026-12-12T00:00:00Z", text: "x", cards: [], spread: "single" },
];

test("missing values, separate versioned keys, round trips and deletion", () => {
  const storage = new FakeStorage();
  assert.equal(readDaily(storage), null);
  assert.deepEqual(readJournal(storage), []);
  writeDaily(storage, daily);
  writeJournal(storage, journal);
  assert.equal(storage.values.size, 2);
  for (const key of storage.values.keys()) assert.match(key, /v1/);
  assert.deepEqual(readDaily(storage), daily);
  assert.deepEqual(readJournal(storage), journal);
  deleteDaily(storage);
  assert.equal(readDaily(storage), null);
  assert.deepEqual(readJournal(storage), journal);
  deleteDaily(storage);
  writeJournal(storage, []);
  assert.deepEqual(readJournal(storage), []);
});

test("corrupt JSON and invalid stored data throw without deleting it", () => {
  const storage = new FakeStorage();
  writeDaily(storage, daily);
  writeJournal(storage, journal);
  const [dailyKey, journalKey] = storage.values.keys();
  for (const [key, read, badValues] of [
    [dailyKey, readDaily, ["", "{", "null", "[]", '{"date":"2023-02-29","card":{"id":"a","reversed":false}}']],
    [journalKey, readJournal, ["", "{", "null", "{}", '[{"id":"x"}]']],
  ]) {
    for (const raw of badValues) {
      storage.setItem(key, raw);
      assert.throws(() => read(storage));
      assert.equal(storage.getItem(key), raw);
    }
  }
});

test("invalid writes reject every field and leave existing values intact", () => {
  const storage = new FakeStorage();
  writeDaily(storage, daily);
  writeJournal(storage, journal);
  const before = new Map(storage.values);
  const badDaily = [
    null, {}, { ...daily, extra: true }, { ...daily, date: "2023-02-29" },
    { ...daily, date: "2024-04-31" }, { ...daily, date: "2024-1-01" },
    { ...daily, card: { id: "", reversed: false } },
    { ...daily, card: { id: "  ", reversed: false } },
    { ...daily, card: { id: "a", reversed: "false" } },
    { ...daily, card: { ...daily.card, extra: true } },
  ];
  for (const value of badDaily) assert.throws(() => writeDaily(storage, value), TypeError);
  const entry = journal[0];
  const badEntries = [
    null, {}, { ...entry, extra: true }, { ...entry, id: "" }, { ...entry, id: 1 },
    { ...entry, createdAt: "2026-02-29T00:00:00Z" },
    { ...entry, createdAt: "2026-12-12" }, { ...entry, createdAt: "2026-12-12T24:00:00Z" },
    { ...entry, createdAt: "2026-12-12T00:60:00Z" }, { ...entry, createdAt: "2026-12-12T00:00:60Z" },
    { ...entry, createdAt: "2026-12-12T00:00:00+14:01" }, { ...entry, createdAt: 1 },
    { ...entry, text: null }, { ...entry, cards: null }, { ...entry, cards: [null] },
    { ...entry, cards: Array(1) }, { ...entry, spread: "other" },
  ];
  for (const value of badEntries) assert.throws(() => writeJournal(storage, [value]), TypeError);
  for (const value of [null, {}, Array(1)]) assert.throws(() => writeJournal(storage, value), TypeError);
  const hidden = Object.defineProperty({ ...daily.card }, "extra", { value: true });
  assert.throws(() => writeDaily(storage, { ...daily, card: hidden }), TypeError);
  const altered = [...journal];
  altered.toJSON = () => [];
  assert.throws(() => writeJournal(storage, altered), TypeError);
  assert.deepEqual(storage.values, before);
});

test("storage exceptions propagate unchanged for every operation", () => {
  const failure = new Error("storage unavailable");
  const storage = {
    getItem() { throw failure; },
    setItem() { throw failure; },
    removeItem() { throw failure; },
  };
  for (const operation of [
    () => readDaily(storage), () => writeDaily(storage, daily), () => deleteDaily(storage),
    () => readJournal(storage), () => writeJournal(storage, journal),
  ]) {
    assert.throws(operation, (error) => error === failure);
  }
});
