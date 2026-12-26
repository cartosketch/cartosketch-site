const timeoutMs = 1200;

const allowed = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

export async function touch(request, env, out, landing) {
  const visitor = new URL(request.url);
  const target = new URL("/internal/first-touch", env.RUST_ORIGIN);
  const headers = new Headers({
    "X-Preview-Key": env.SIGNER_KEY,
    "X-CS-Origin-Key": env.ORIGIN_KEY,
    "X-CS-Landing": landing,
  });
  for (const key of allowed) {
    if (visitor.searchParams.has(key))
      target.searchParams.set(key, visitor.searchParams.get(key));
  }
  const referrer = request.headers.get("Referer");

  if (referrer && URL.canParse(referrer)) {
    const source = new URL(referrer);
    if (["http:", "https:"].includes(source.protocol))
      headers.set("Referer", source.origin);
  }
  const controller = new AbortController();
  const start = Date.now();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(target, {
      headers,
      redirect: "manual",
      signal: controller.signal,
      cache: "no-store",
    });
    // A failing signer may stream an error body indefinitely.
    response.body?.cancel().catch(() => {});
    if (controller.signal.aborted || Date.now() - start >= timeoutMs)
      return "timeout";
    if (response.status !== 204) return "http-" + response.status;

    const cookies = (
      response.headers.getSetCookie?.() ?? response.headers.getAll("Set-Cookie")
    ).filter((v) => v.startsWith("cs_utm="));
    if (!cookies.length) return "missing";
    const cookie = cookies[0];
    const flags = cookie.toLowerCase().split(/;\s*/);
    if (
      cookies.length !== 1 ||
      !/^cs_utm=[^;,\s]+;/.test(cookie) ||
      !["path=/", "secure", "httponly", "samesite=lax"].every((flag) =>
        flags.includes(flag),
      ) ||
      flags.some((flag) => flag.startsWith("domain="))
    )
      return "malformed";
    out.append("Set-Cookie", cookie);
    return "signed";
  } catch {
    return controller.signal.aborted ? "timeout" : "network";
  } finally {
    clearTimeout(timer);
    out.set("X-P1-Sign-Ms", String(Date.now() - start));
  }
}
