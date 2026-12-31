import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import routes from "../pages/generated.json";
import sums from "../checksums.json";

const base = "http://127.0.0.1:8917";
const checks: (() => Promise<void>)[] = [];
for (const [path, entry] of Object.entries(routes.files)) {
  checks.push(async () => {
    const response = await fetch(base + path, { redirect: "manual" });
    assert.equal(response.status, 200, path);
    assert(!response.headers.has("set-cookie"), path);
    for (const [name, value] of Object.entries(entry.headers)) {
      assert.equal(
        response.headers.get(name)?.toLowerCase(),
        value.toLowerCase(),
        path,
      );
    }
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      sums[entry.file],
      path,
    );
  });
}
for (const table of [routes.redirects, routes.prefixes]) {
  const suffix = table === routes.prefixes ? "overview" : "";
  for (const [path, rule] of Object.entries(table)) {
    checks.push(async () => {
      const response = await fetch(base + path + suffix + "?a=1&a=2", {
        redirect: "manual",
      });
      assert.equal(response.status, rule.status, path);
      assert.equal(
        new URL(response.headers.get("location")!, base).href,
        base + rule.to + suffix + "?a=1&a=2",
        path,
      );
      await response.body?.cancel();
    });
  }
}
for (const path of [
  "/_worker.js",
  "/api/example",
  "/dash",
  "/login",
  "/missing-page",
]) {
  const response = await fetch(base + path, { redirect: "manual" });
  assert.equal(response.status, 404, path);
  await response.body?.cancel();
}
const count = checks.length;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (checks.length) await checks.pop()!();
  }),
);
console.log("PASS", count, "native Pages file and redirect checks");
