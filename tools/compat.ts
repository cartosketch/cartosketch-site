import { createHash } from "node:crypto";
import assert from "node:assert/strict";
// Drop an entry only after seven days and 24 hours without requests.
const assets = {
  "application-B7c_uE2T.js":
    "52d95029dd11fbad373d72cb2c53fbb21eb975778dc82fa184bbcad2389078b6",
  "application-Co5XsMEt.css":
    "d4a18360646316aaf234c8fc86fef3a4fbfd4e9ac411ca04446f07ed6e6fa580",
  "application-D6wKvlFw.js":
    "04cf22b6d0a8142e3e3aaeb800baa4757905d0f4359440155a8ced25bf6526f2",
  "application-JHSvXUnZ.css":
    "4f1b9b8945e13947764d9fd0a1fe10c962839000d66bd907521c40e740c7aeed",
  "application-legacy--6OA5OeC.js":
    "efdab5b779fbf378afdff6872259dc6ae65666c8c4b053a0c6c5d1beb7fab2d6",
  "application-legacy-CNqoPLUI.js":
    "03f47f06579ee1d2c342b4d9430a52dd386b7f45b117ded98729816d04bd9265",
  "polyfills-legacy-CumaNeF8.js":
    "de90aab0691023ee91da99396834e4e8990f7849eaf6ba96830f5905a9d645ca",
};
await Promise.all(
  Object.entries(assets).map(async ([name, expected]) => {
    const path = "/vite-static/assets/" + name;
    const response = await fetch("https://cartosketch.com" + path, {
      redirect: "error",
      signal: AbortSignal.timeout(30000),
    });
    assert(response.ok, path);
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      expected,
      path,
    );
    await Bun.write("public" + path, bytes);
  }),
);
console.log("Verified", Object.keys(assets).length, "compatibility assets");
