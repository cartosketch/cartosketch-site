import assert from "node:assert/strict";
import {
  checkArtifact,
  checkBindings,
  checkEnvironment,
  target,
} from "../tools/target";
const sha = "a".repeat(40);
const run = {
  conclusion: "success",
  head_repository: { full_name: "cartosketch/cartosketch-site" },
  event: "push",
  head_branch: "main",
  head_sha: sha,
};
assert.equal(target(run, undefined, sha), "preview-main");
assert.equal(target(run, "false", sha), "preview-main");
assert.equal(
  target(
    { ...run, event: "pull_request", pull_requests: [{ number: 13 }] },
    "true",
    sha,
  ),
  "pr-13",
);
assert.throws(() => target({ ...run, head_branch: "dev" }, "true", sha));
assert.throws(() =>
  target(
    { ...run, head_repository: { full_name: "fork/site" } },
    undefined,
    sha,
  ),
);
assert.throws(() => target({ ...run, conclusion: "failure" }, "true", sha));
assert.throws(() => target(run, "true", "b".repeat(40)));
assert.equal(target(run, "true", sha), "main");
checkEnvironment("main", "pages-production", "pages-production");
checkEnvironment("pr-1", "pages-preview", "pages-preview");
assert.throws(() =>
  checkEnvironment("main", "pages-preview", "pages-production"),
);
assert.throws(() =>
  checkEnvironment("main", "pages-production", "pages-preview"),
);
assert.throws(() =>
  checkEnvironment("preview-main", "pages-preview", "pages-production"),
);
const preview = { env_vars: {} };
const production = { env_vars: null };
const unexpected = { env_vars: { EXAMPLE: { type: "secret_text" } } };
checkBindings("main", { preview, production });
checkBindings("preview-main", { preview });
assert.throws(() => checkBindings("main", { preview }));
assert.throws(() => checkBindings("main", { preview, production: unexpected }));
assert.throws(() => checkBindings("pr-1", { preview: unexpected }));
assert.throws(() =>
  checkBindings("main", { production, preview: { services: { app: {} } } }),
);
assert.throws(() =>
  checkBindings("main", { preview, production: { r2_buckets: { files: {} } } }),
);
const files = ["index.html", "404.html", "_headers", "_redirects"];
checkArtifact("main", files);
checkArtifact("preview-main", [...files, "_worker.js"]);
assert.throws(() => checkArtifact("pr-1", files));
for (const extra of [
  "_worker.js",
  "_worker.js/index.js",
  "functions/test.js",
  "_routes.json",
])
  assert.throws(() => checkArtifact("main", [...files, extra]));
console.log("PASS deployment target, fork, failed CI and stale build guards");
