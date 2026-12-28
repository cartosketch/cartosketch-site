import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, statSync, unlinkSync } from "node:fs";
import retired from "../src/data/noindex.json";
import rules from "../worker/routes.json";

function list() {
  return Array.from(
    new Bun.Glob("**/*").scanSync({ cwd: "dist", onlyFiles: true, dot: true }),
  ).sort();
}
const files: Record<string, { file: string; headers: Record<string, string> }> =
  {};
for (const file of list()) {
  if (file.split("/").at(-1) === ".DS_Store") {
    unlinkSync("dist/" + file);
    continue;
  }
  if (file === "404.html") continue;
  if (
    !/^[\w/.-]+\.[\w]+$/.test(file) ||
    file.split("/").some((x) => x.startsWith(".")) ||
    file.endsWith(".map")
  )
    throw Error("Unexpected asset " + file);
  if (statSync("dist/" + file).size > 25 * 1024 * 1024)
    throw Error("Pages asset too large " + file);
  const html = file.endsWith(".html");
  const path =
    file === "index.html"
      ? "/"
      : /(^|\/)blog\/feed\.rss$/.test(file)
        ? "/" + file.slice(0, -4)
        : "/" + file.replace(/\.html$/, "");
  const headers: Record<string, string> = {};
  if (html) {
    headers["content-type"] = "text/html; charset=utf-8";
    if ((retired as string[]).includes(path.replace(/^\/[a-z]{2}\//, "/")))
      headers["x-robots-tag"] = "noindex, follow";
  }
  if (path === "/sitemap.xml")
    headers["content-type"] = "application/xml; charset=utf-8";
  if (path === "/llms.txt")
    headers["content-type"] = "text/plain; charset=utf-8";
  if (path.endsWith(".webmanifest"))
    headers["content-type"] = "application/manifest+json";
  if (path.endsWith("/blog/feed") || path.endsWith("/gallery/feed.xml"))
    headers["content-type"] = "application/rss+xml; charset=utf-8";
  if (
    Object.hasOwn(files, path) ||
    Object.hasOwn(rules.redirects, path) ||
    rules.dynamic.some((p) => path === p || path.startsWith(p + "/"))
  )
    throw Error("Duplicate or reserved " + path);
  files[path] = { file, headers };
}
writeFileSync("worker/generated.json", JSON.stringify({ files, ...rules }));
const built = await Bun.build({
  entrypoints: ["worker/index.ts"],
  target: "browser",
  format: "esm",
  minify: true,
});
if (!built.success || built.outputs.length !== 1)
  throw Error(built.logs.join("\n"));
await Bun.write("dist/_worker.js", built.outputs[0]);
const hashes = Object.fromEntries(
  list().map((file) => [
    file,
    createHash("sha256")
      .update(readFileSync("dist/" + file))
      .digest("hex"),
  ]),
);
writeFileSync("checksums.json", JSON.stringify(hashes, null, 2));
console.log("Packaged", Object.keys(files).length, "routes for Pages");
