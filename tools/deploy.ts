import assert from "node:assert/strict";
import { readFileSync, appendFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { checkBindings, checkEnvironment, target } from "./target";

const env = process.env;
assert(
  env.GITHUB_EVENT_NAME === "workflow_run" &&
    env.GITHUB_REF === "refs/heads/main",
);
const run = JSON.parse(
  readFileSync(env.GITHUB_EVENT_PATH!, "utf8"),
).workflow_run;
const branch = target(run, env.PAGES_PRODUCTION_ENABLED, env.PAGES_MAIN_HEAD!);
checkEnvironment(
  branch,
  env.PAGES_ENVIRONMENT,
  readFileSync("bundle/pages-environment.txt", "utf8").trim(),
);
const project = "cartosketch-marketing";
const files = Array.from(
  new Bun.Glob("**/*").scanSync({
    cwd: "bundle/dist",
    onlyFiles: true,
    dot: true,
  }),
);
const hashes = JSON.parse(readFileSync("bundle/checksums.json", "utf8"));
assert(files.includes("_worker.js") && files.includes("index.html"));
assert.deepEqual(files.sort(), Object.keys(hashes).sort());
for (const file of files) {
  assert(
    /^[\w/-][\w./-]*$/.test(file) &&
      !file.split("/").some((p) => p.startsWith(".")),
  );
  const digest = createHash("sha256")
    .update(readFileSync("bundle/dist/" + file))
    .digest("hex");
  assert.equal(hashes[file], digest, file);
}
console.log("Verified", files.length, "files for", branch);
const account = env.CLOUDFLARE_ACCOUNT_ID;
if (!account || !env.CLOUDFLARE_API_TOKEN || !env.PAGES_PROJECT_ID)
  throw Error("Missing Pages environment configuration. No upload attempted.");
assert(/^[a-f0-9]{32}$/.test(account));
const response = await fetch(
  "https://api.cloudflare.com/client/v4/accounts/" +
    account +
    "/pages/projects/" +
    project,
  {
    headers: { authorization: "Bearer " + env.CLOUDFLARE_API_TOKEN },
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  },
);
assert(response.ok, "Cannot verify Pages project");
const { result } = await response.json();
assert(
  result.id === env.PAGES_PROJECT_ID &&
    result.name === project &&
    result.production_branch === "main" &&
    !result.source,
  "Unexpected project or production branch",
);
const origin = checkBindings(branch, result.deployment_configs);
if (branch === "main") {
  assert(origin);
  assert(
    createHash("sha256").update(origin).digest("hex") ===
      env.RUST_ORIGIN_SHA256,
    "Unexpected Pages origin",
  );
  console.log("::add-mask::" + origin);
  // Keep the existing Pages binding out of the repository and the CI artifact.
  const config = JSON.parse(readFileSync("wrangler.jsonc", "utf8"));
  config.env.production = { vars: { MODE: "rust", RUST_ORIGIN: origin } };
  writeFileSync("wrangler.jsonc", JSON.stringify(config));
}
assert(
  !result.domains?.some(
    (host: string) =>
      !host.endsWith(".pages.dev") && host !== "cartosketch.com",
  ),
  "Unexpected Pages domain",
);
const log = join(env.RUNNER_TEMP!, "pages-" + crypto.randomUUID() + ".jsonl");
execFileSync(
  "node",
  [
    "node_modules/wrangler/bin/wrangler.js",
    "pages",
    "deploy",
    "bundle/dist",
    "--no-bundle",
    "--project-name",
    project,
    "--branch",
    branch,
    "--commit-hash",
    run.head_sha,
    "--commit-message",
    "Astro " + run.head_sha,
  ],
  { env: { ...env, WRANGLER_OUTPUT_FILE_PATH: log }, stdio: "inherit" },
);
const details = readFileSync(log, "utf8")
  .trim()
  .split("\n")
  .map((l) => JSON.parse(l))
  .find((row) => row.type === "pages-deploy-detailed");
assert.equal(
  details?.environment,
  branch === "main" ? "production" : "preview",
);
assert.equal(details.pages_project, project);
assert.match(
  details.url,
  /^https:\/\/[a-f0-9]+\.cartosketch-marketing\.pages\.dev$/,
);
appendFileSync(
  env.GITHUB_OUTPUT!,
  "url=" +
    (branch === "main" ? "https://cartosketch.com" : details.url) +
    "\npreview=" +
    (branch !== "main") +
    "\n",
);
appendFileSync(
  env.GITHUB_STEP_SUMMARY!,
  "[" + branch + "](" + details.url + ") · " + run.head_sha + "\n",
);
