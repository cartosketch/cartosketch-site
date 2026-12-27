import assert from "node:assert/strict";
import { createHash } from "node:crypto";

export async function files(visit, backend, originKey) {
  const proof = createHash("sha256")
    .update("cartosketch-files-v1:" + originKey)
    .digest("hex");
  const host = "https://" + "0".repeat(32) + ".r2.cloudflarestorage.com";
  const signed =
    host +
    "/fixture-bucket/maps/v1?X-Amz-Expires=60&X-Amz-Signature=" +
    "b".repeat(64);
  let target = signed,
    revoked = false,
    badLength = false,
    calls = 0,
    reads = 0;
  const sample = "abcdefghij";
  let upstream = 200;
  const path = "/dash/maps/fixture/download?sketch_id=fixture";
  globalThis.fetch = async (input, init) => {
    const req = new Request(input, init);
    if (new URL(req.url).origin === backend) {
      calls++;
      assert.equal(req.headers.get("x-cs-origin-key"), originKey);
      assert.equal(req.headers.get("x-cs-delivery"), proof);
      assert(!req.headers.has("x-cs-r2-get"));
      if (revoked) return new Response(null, { status: 404 });
      return new Response(null, {
        headers: {
          "x-cs-r2-get": target,
          "x-cs-r2-size": "10",
          "content-type": "image/jpeg",
          "content-disposition": 'attachment; filename="file.jpg"',
          "x-cs-origin-key": originKey,
        },
      });
    }
    reads++;
    assert.equal(req.url, target);
    assert.equal(req.method, "GET");
    assert.equal(req.redirect, "manual");
    assert.equal(init.cache, "no-store");
    for (const k of req.headers.keys())
      assert(["accept-encoding", "range"].includes(k));
    if (upstream !== 200)
      return new Response("private details", {
        status: upstream,
        headers: { location: signed },
      });
    const range = req.headers.get("range");
    const h = new Headers({
      "x-amz-meta-private": "secret",
      "set-cookie": "private=1",
      location: signed,
    });
    let text = sample;
    if (range) {
      const [, start, end] = /^bytes=(\d+)-(\d+)$/.exec(range)!.map(Number);
      text = sample.slice(start, end + 1);
      h.set("content-range", "bytes " + start + "-" + end + "/10");
    }
    h.set("content-length", String(badLength ? 44 : text.length));
    return new Response(text, { status: range ? 206 : 200, headers: h });
  };
  const get = async (
    range = "",
    validator = "",
    method = "GET",
    url = path,
  ) => {
    const res = await visit(url, {
      method,
      headers: {
        "x-cs-delivery": "spoof",
        "x-cs-r2-get": "spoof",
        cookie: "private=1",
        authorization: "private",
        ...(range ? { range } : {}),
        ...(validator ? { "if-range": validator } : {}),
      },
    });
    for (const k of res.headers.keys())
      assert(!/^(x-cs-|x-amz-|location|set-cookie)/i.test(k));
    assert.match(res.headers.get("cache-control"), /no-store/);
    return res;
  };
  for (const url of [
    path,
    "/dash/worlds/id/archive",
    "/dash/dioramas/id/files/model",
    "/r/example/image",
    "/api/v1/shares/dioramas/example/visitor/model",
  ]) {
    const full = await get("", "", "GET", url);
    assert.equal(full.status, 200);
    assert.equal(full.headers.get("x-cartosketch-delivery"), "edge");
    assert.equal(full.headers.get("accept-ranges"), "bytes");
    assert.equal(
      full.headers.get("content-disposition"),
      'attachment; filename="file.jpg"',
    );
    assert.equal(await full.text(), sample);
  }
  const head = await get("", "", "HEAD");
  assert.equal(head.status, 200);
  assert.equal(head.headers.get("content-length"), "10");
  assert.equal(await head.text(), "");
  const first = await get("bytes=0-3");
  assert.equal(first.status, 206);
  assert.equal(first.headers.get("content-range"), "bytes 0-3/10");
  const etag = first.headers.get("etag");
  assert.equal(etag, head.headers.get("etag"));
  target = signed.replace("b".repeat(64), "c".repeat(64));
  const second = await get("bytes=4-", etag);
  assert.equal(second.status, 206);
  assert.equal((await first.text()) + (await second.text()), sample);
  assert.equal(await (await get("bytes=-2")).text(), "ij");
  assert.equal(await (await get("bytes=8-88")).text(), "ij");
  assert.equal((await get("bytes=0-1,4-5")).status, 200);
  assert.equal((await get("bytes=20-")).status, 416);
  assert.equal(
    (await get("bytes=-0")).headers.get("content-range"),
    "bytes */10",
  );
  target = signed.replace("/v1?", "/v2?");
  assert.equal((await get("bytes=4-", etag)).status, 200);
  const before = reads;
  revoked = true;
  assert.equal((await get("bytes=4-", etag)).status, 404);
  revoked = false;
  target = signed.replace(host, "https://example.org");
  assert.equal((await get()).status, 503);
  assert.equal(reads, before);
  target = signed;
  badLength = true;
  assert.equal((await get()).status, 502);
  badLength = false;
  for (upstream of [302, 403, 404, 500]) {
    const result = await get();
    assert.equal(result.status, upstream === 404 ? 404 : 502);
    assert.equal(await result.text(), "");
  }
  assert.equal(calls, reads + 4);
  console.log(
    "PASS edge file streaming, private headers, authorization per range, HEAD, resume, replacement and revocation",
  );
}
