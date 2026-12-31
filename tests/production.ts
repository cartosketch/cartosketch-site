import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const sums = JSON.parse(
  readFileSync((process.argv[2] || "bundle") + "/checksums.json", "utf8"),
);
const base = "https://cartosketch.com";
async function visit(path: string, status: number) {
  const res = await fetch(base + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(12000),
  });
  assert.equal(res.status, status, path);
  if (path !== "/sitemap.xml")
    assert.match(res.headers.get("cache-control") || "", /no-store/, path);
  return res;
}
async function verify() {
  const sitemap = await visit("/sitemap.xml", 200);
  assert.equal(
    createHash("sha256")
      .update(new Uint8Array(await sitemap.arrayBuffer()))
      .digest("hex"),
    sums["sitemap.xml"],
  );
  const home = await visit("/", 200);
  assert(!home.headers.get("x-robots-tag")?.includes("noindex"));
  assert((await home.text()).includes("/dash/worlds/new"));
  assert.equal(
    (await visit("/up", 204)).headers.get("x-cartosketch-gateway"),
    "app",
  );
  const login = await visit("/login", 200);
  assert((await login.text()).includes("Google"));
  const redirect = await visit("/dash/worlds/new", 303);
  const dest = new URL(redirect.headers.get("location") || "", base);
  assert.equal(dest.origin, base);
  assert.equal(dest.pathname, "/login");
  assert.equal(dest.searchParams.get("return_to"), "/dash/worlds/new");
}
for (let i = 0; ; i++) {
  try {
    await verify();
    break;
  } catch (error) {
    if (i === 5) throw error;
    await Bun.sleep(4000);
  }
}
console.log("PASS production sitemap, indexing, health, login and return path");
