import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../lib/storyGroups.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { groupByDate } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const date = new Intl.DateTimeFormat("en", { timeZone: "UTC", dateStyle: "short" });
const item = (id, day) => ({ id, publishedAt: `2026-12-${day}T12:00:00Z` });
const story = { id: "s", titleDe: "Thema", titleEn: "Topic", itemIds: ["a", "b", "c"] };

test("groups loaded matching articles across days without hiding other articles", () => {
  const grouped = groupByDate([item("a", "11"), item("d", "11"), item("b", "10")], date, [story]);
  assert.deepEqual(grouped.flatMap(([, rows]) => rows.map((row) => row.items.map((entry) => entry.id))), [
    ["a", "b"], ["d"],
  ]);
  assert.equal(grouped[0][1][0].story.id, "s");
});

test("filtered singletons remain visible and later pages extend the group", () => {
  const singleton = groupByDate([item("a", "11")], date, [story]);
  assert.equal(singleton[0][1][0].story, undefined);
  const loaded = groupByDate([item("a", "11"), item("b", "10"), item("c", "09")], date, [story]);
  assert.deepEqual(loaded[0][1][0].items.map((entry) => entry.id), ["a", "b", "c"]);
});
