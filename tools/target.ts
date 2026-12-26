import { validOrigin } from "../worker/origin";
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
  configs: Record<
    string,
    {
      env_vars?: Record<string, { type?: string; value?: string }> | null;
    }
  >,
) {
  const preview = configs.preview?.env_vars ?? {};
  assert(
    Object.keys(preview).every((key) => key === "MODE"),
    "Unexpected preview binding",
  );
  if (preview.MODE) assert.equal(preview.MODE.value, "preview");
  if (branch !== "main") return;
  const bindings = configs.production?.env_vars ?? {};
  assert(
    bindings.MODE?.value === "rust" && validOrigin(bindings.RUST_ORIGIN?.value),
    "Invalid production routing",
  );
  for (const name of ["ORIGIN_KEY", "SIGNER_KEY", "INDEXNOW_KEY"]) {
    assert.equal(
      bindings[name]?.type,
      "secret_text",
      "Missing Pages secret " + name,
    );
  }
  return bindings.RUST_ORIGIN.value;
}
