import { files } from "./files";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(process.argv[2]);
const origin = "https://cartosketch.com";
const backend = "https://app-fixture.cartosketch.com";
const read = (name) => readFileSync(resolve(root, name));
const site = (await import(resolve(root, "_worker.js"))).default;
const routes = JSON.parse(read("../worker/generated.json"));
const sums = JSON.parse(read("../checksums.json"));
for (const [name, sum] of Object.entries(sums)) {
  assert.equal(
    createHash("sha256").update(read(name)).digest("hex"),
    sum,
    name,
  );
}
const key = "fake";
const originKey = "a".repeat(64);
let calls = 0;
globalThis.fetch = async (input, init) => {
  calls++;
  const req = new Request(input, init);
  const url = new URL(req.url);
  assert.equal(url.origin, backend);
  assert.equal(req.headers.get("X-CS-Origin-Key"), originKey);
  if (url.pathname.startsWith("/api/v2/worlds")) {
    assert.equal(req.method, "POST");
    assert.equal(req.headers.get("cookie"), "viewer=a");
    assert.equal(req.headers.get("X-CSRF-Token"), "test");
    assert.equal(req.headers.get("Idempotency-Key"), "test-request");
    assert.equal(req.headers.get("X-CS-Delivery"), null);
  }
  if (url.pathname === "/internal/first-touch") {
    assert.equal(req.headers.get("X-CS-Landing"), "/zh/gallery");
    assert.equal(req.headers.get("X-Preview-Key"), key);
    assert.equal(req.headers.get("Referer"), "https://example.org");
    assert.equal(url.search, "?utm_source=fixture");
    assert.equal(req.headers.has("cookie"), false);
    assert.equal(req.headers.has("x-p1-fault"), false);
  } else {
    assert(!req.headers.has("X-Preview-Key"));
  }
  if (url.pathname === "/internal/first-touch") {
    return new Response(null, {
      status: 204,
      headers: {
        "Set-Cookie": "cs_utm=test; Secure; HttpOnly; Path=/; SameSite=Lax",
      },
    });
  }
  return new Response(
    req.method === "POST" ? await req.text() : req.headers.get("cookie"),
    {
      headers: { "cache-control": "public", "set-cookie": "a=1" },
    },
  );
};
const env = {
  RUST_ORIGIN: backend,
  SIGNER_KEY: key,
  MODE: "rust",
  ORIGIN_KEY: originKey,
  ASSETS: {
    async fetch(req) {
      const url = new URL(req.url);
      assert(!url.search && !req.headers.has("cookie"));
      return new Response(
        req.method === "HEAD"
          ? null
          : read(routes.files[url.pathname]?.file || url.pathname.slice(1)),
      );
    },
  },
};
function visit(path, opt = {}, settings = env) {
  return site.fetch(new Request(origin + path, opt), settings);
}
const cookie = { cookie: "cs_utm=present" };
const crawlers = [
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Claude-Web",
  "anthropic-ai",
];
const policy = read("robots.txt").toString();
for (const agent of crawlers) {
  assert(policy.includes("User-agent: " + agent + "\nDisallow: /\n"), agent);
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (compatible; " +
      agent.toLowerCase() +
      "/1.0; +https://example.com/)",
  };
  const rules = await visit("/robots.txt?check=1", { headers });
  assert.equal(rules.status, 200);
  assert.equal(await rules.text(), policy);
  for (const path of [
    "/",
    "/zh/guides/?utm_source=example",
    "/gallery/watercolor-map-art",
    "/llms.txt",
    "/sitemap.xml",
    "/blog/feed",
    "/favicon.ico",
    "/content-examples/2026-12/world/prague.webp",
  ]) {
    for (const method of ["GET", "HEAD"]) {
      const denied = await visit(
        path,
        { method, headers },
        {
          ...env,
          ASSETS: {
            fetch() {
              throw Error("Unexpected asset read");
            },
          },
        },
      );
      assert.equal(denied.status, 403, agent + path);
      assert.match(denied.headers.get("cache-control"), /no-store/);
      assert.equal(denied.headers.get("set-cookie"), null);
      assert.equal(await denied.text(), "");
    }
  }
  assert.equal(
    (await visit("/dash", { headers }, { ...env, MODE: "maintenance" })).status,
    503,
  );
}
for (const agent of [
  "Googlebot",
  "GPTBot",
  "Claude-Agent",
  "NotClaudeBot",
  "ClaudeBotany",
  "Mozilla/5.0",
]) {
  assert.equal(
    (await visit("/guides", { headers: { ...cookie, "User-Agent": agent } }))
      .status,
    200,
    agent,
  );
}
assert.equal(calls, 0);
for (const [path, entry] of Object.entries(routes.files)) {
  const r = await visit(path + "?t=1", { headers: cookie });
  assert.equal(r.status, 200, path);
  assert.equal(r.headers.has("set-cookie"), false);
  if (entry.file.endsWith(".html"))
    assert.match(r.headers.get("cache-control"), /no-store/);
  for (const [k, v] of Object.entries(entry.headers))
    assert.equal(r.headers.get(k), v);
  assert.equal(
    createHash("sha256")
      .update(new Uint8Array(await r.arrayBuffer()))
      .digest("hex"),
    sums[entry.file],
  );
}
for (const rules of [routes.redirects, routes.prefixes]) {
  const suffix = rules === routes.prefixes ? "overview" : "";
  for (const [path, rule] of Object.entries(rules)) {
    const r = await visit(path + suffix + "?x=1&x=2");
    assert.equal(r.status, rule.status, path);
    assert.equal(r.headers.get("location"), rule.to + suffix + "?x=1&x=2");
  }
}
assert.equal((await visit("/internal/first-touch")).status, 404);
assert.equal((await visit("/internal/ready")).status, 404);
assert.equal(
  (await visit("/login", {}, { ...env, ORIGIN_KEY: undefined })).status,
  503,
);
assert.equal(
  (await visit("/login", {}, { ...env, SIGNER_KEY: originKey })).status,
  503,
);
const proof = "/indexnow/preview-test.txt";
const configured = { ...env, INDEXNOW_KEY: "preview-test" };
assert.equal((await visit(proof)).status, 404);
assert.equal(
  (await visit(proof, {}, { ...configured, MODE: "maintenance" })).status,
  503,
);
assert.equal(
  (await visit("/indexnow/wrong-test.txt", {}, configured)).status,
  404,
);
assert.equal((await visit(proof, { method: "POST" }, configured)).status, 404);
const txt = await visit(proof, {}, configured);
assert.equal(await txt.text(), configured.INDEXNOW_KEY);
assert.match(txt.headers.get("content-type"), /^text\/plain/);
assert.match(txt.headers.get("cache-control"), /no-store/);
assert(!txt.headers.has("set-cookie"));
const head = await visit(proof, { method: "HEAD" }, configured);
assert.equal(head.status, 200);
assert.equal(await head.text(), "");
assert.equal(
  (await visit("/zh/login?x=1")).headers.get("location"),
  "/login?x=1",
);
assert.equal((await visit("/", { method: "HEAD" })).status, 200);
assert.equal(
  (
    await visit(
      "/webhooks/polar",
      { method: "POST" },
      { ...env, MODE: "maintenance" },
    )
  ).status,
  503,
);
for (const RUST_ORIGIN of [
  origin,
  "https://www.cartosketch.com",
  backend + ".invalid",
  backend + "@example.org",
  backend + "/path",
  undefined,
]) {
  assert.equal(
    (await visit("/login", {}, { ...env, RUST_ORIGIN })).status,
    503,
  );
}
assert.equal(calls, 0);
const landing = await visit("/zh/gallery?utm_source=fixture&email=omit", {
  headers: {
    cookie: "private=omit",
    referer: "https://example.org/private?x=1",
    "x-p1-fault": "503",
  },
});
assert.equal(landing.status, 200);
assert.match(landing.headers.get("set-cookie") || "", /^cs_utm=/);
assert.equal(calls, 1);
{
  for (const path of [
    "/api/v1/studio/billing",
    "/dash/photos",
    "/p2-assets/app.js",
    "/auth/github/callback?code=test",
  ]) {
    for (const value of ["viewer=a", "viewer=b"]) {
      const r = await visit(path, {
        headers: {
          cookie: value,
          "X-Preview-Key": "omit",
          "X-CS-Origin-Key": "spoof",
        },
      });
      assert.equal(await r.text(), value);
      assert.equal(r.headers.get("cache-control"), "private, no-store");
      assert.equal(r.headers.get("set-cookie"), "a=1");
    }
  }
  for (const path of ["/api/v2/worlds", "/api/v2/worlds/terrain"]) {
    const body = JSON.stringify({ celestialBody: "moon", size: 102400 });
    const options = {
      method: "POST",
      headers: {
        cookie: "viewer=a",
        "Content-Type": "application/json",
        "X-CSRF-Token": "test",
        "Idempotency-Key": "test-request",
      },
      body,
    };
    const response = await visit(path, options);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.equal(await response.text(), body);
    assert.equal(
      (
        await site.fetch(new Request("http://127.0.0.1" + path, options), {
          ...env,
          MODE: "preview",
        })
      ).status,
      503,
    );
  }
  assert.equal((await visit("/api/v2/worlds-extra")).status, 404);
  const raw = '{"type": "fixture"}\n';
  assert.equal(
    await (
      await visit("/webhooks/polar", { method: "POST", body: raw })
    ).text(),
    raw,
  );
}
const signed =
  "https://storage.example.invalid/staging-origin/art.png?X-Amz-Expires=60&X-Amz-Signature=fixture";
let redirects = 0;
globalThis.fetch = async (req) => {
  redirects++;
  assert.equal(req.redirect, "manual");
  assert.equal(new URL(req.url).origin, backend);
  return new Response(null, {
    status: 302,
    headers: { location: signed, "referrer-policy": "no-referrer" },
  });
};
const download = await visit("/dash/maps/fixture/download", {
  headers: { cookie: "viewer=a" },
});
assert.equal(redirects, 1);
assert.equal(download.status, 302);
assert.equal(download.headers.get("location"), signed);
assert.equal(download.headers.get("referrer-policy"), "no-referrer");
assert.match(download.headers.get("cdn-cache-control"), /no-store/);
assert.equal(await download.text(), "");
for (const status of [502, 503, 504, 530]) {
  let attempts = 0;
  globalThis.fetch = async () => {
    attempts++;
    return new Response("origin offline", {
      status,
      headers: { "set-cookie": "error=1" },
    });
  };
  const outage = await visit("/webhooks/polar", { method: "POST", body: "{}" });
  assert.equal(attempts, 1);
  assert.equal(outage.status, 503);
  assert.equal(outage.headers.get("retry-after"), "5");
  assert.equal(outage.headers.has("set-cookie"), false);
  assert.match(outage.headers.get("cache-control"), /no-store/);
}
globalThis.fetch = async () => {
  throw new Error("down");
};
const degraded = await visit("/");
assert.equal(degraded.status, 200);
assert.equal(degraded.headers.has("set-cookie"), false);
assert.equal((await visit("/dash/billing")).status, 503);
console.log(
  "PASS",
  Object.keys(sums).length,
  "checksums, all routes, redirects, maintenance, first-touch, isolation and fallback",
);
await files(visit, backend, originKey);
