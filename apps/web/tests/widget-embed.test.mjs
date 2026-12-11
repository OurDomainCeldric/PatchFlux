import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const config = JSON.parse(
  await readFile(new URL("../public/staticwebapp.config.json", import.meta.url), "utf8"),
);

function directives(policy) {
  return new Map(
    policy.split(";").map((part) => part.trim()).filter(Boolean).map((part) => {
      const [name, ...values] = part.split(/\s+/);
      return [name, values.join(" ")];
    }),
  );
}

test("only the two widget documents permit framing", () => {
  const global = config.globalHeaders;
  const globalPolicy = directives(global["Content-Security-Policy"]);
  assert.equal(global["X-Frame-Options"], "DENY");
  assert.equal(globalPolicy.get("frame-ancestors"), "'none'");

  const frameRules = config.routes.filter(
    (route) => route.headers?.["X-Frame-Options"] !== undefined,
  );
  assert.deepEqual(
    frameRules.map((route) => route.route).sort(),
    ["/widget/de/index.html", "/widget/en/index.html"],
  );

  for (const route of frameRules) {
    assert.equal(route.headers["X-Frame-Options"], "");
    const widgetPolicy = directives(route.headers["Content-Security-Policy"]);
    assert.equal(widgetPolicy.get("frame-ancestors"), "*");
    widgetPolicy.delete("frame-ancestors");
    const otherDirectives = new Map(globalPolicy);
    otherDirectives.delete("frame-ancestors");
    assert.deepEqual(widgetPolicy, otherDirectives);
  }
});
