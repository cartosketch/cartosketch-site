import assert from "node:assert/strict";
type Run = {
  conclusion: string;
  head_repository: { full_name: string };
  event: string;
  head_branch: string;
  head_sha: string;
  pull_requests?: { number: number }[];
};
export function target(run: Run, enabled: string | undefined, head: string) {
  assert.equal(run.conclusion, "success");
  assert.equal(run.head_repository.full_name, "cartosketch/cartosketch-site");
  assert.match(run.head_sha, /^[a-f0-9]{40}$/);
  if (run.event === "pull_request") {
    const n = run.pull_requests?.[0]?.number;
    assert(n && Number.isSafeInteger(n) && n > 0);
    return "pr-" + n;
  }
  assert(
    run.event === "push" && run.head_branch === "main" && run.head_sha === head,
    "Stale or unexpected main build",
  );
  return enabled === "true" ? "main" : "preview-main";
}

export function checkEnvironment(
  branch: string,
  selected: string | undefined,
  built: string,
) {
  const expected = branch === "main" ? "pages-production" : "pages-preview";
  assert.equal(selected, expected, "Deployment environment changed");
  assert.equal(built, expected, "Rebuild after changing the Pages switch");
}

export function checkBindings(
  branch: string,
  configs: Record<string, Record<string, unknown>>,
) {
  for (const name of branch === "main"
    ? ["preview", "production"]
    : ["preview"]) {
    assert(configs[name], "Missing Pages environment");
    for (const binding of [
      "env_vars",
      "kv_namespaces",
      "r2_buckets",
      "d1_databases",
      "durable_object_namespaces",
      "services",
      "queue_producers",
      "hyperdrive_bindings",
    ]) {
      assert.equal(
        Object.keys(configs[name][binding] ?? {}).length,
        0,
        "Remove Pages runtime bindings before publication",
      );
    }
  }
}

export function checkArtifact(branch: string, files: string[]) {
  for (const file of ["index.html", "404.html", "_redirects", "_headers"])
    assert(files.includes(file), file);
  assert(
    !files.some(
      (file) =>
        file.startsWith("_worker.js/") ||
        file.startsWith("functions/") ||
        file === "_routes.json",
    ),
  );
  assert.equal(
    files.includes("_worker.js"),
    branch !== "main",
    "Only previews may include the isolation guard",
  );
}
