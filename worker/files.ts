// Only the private origin can select the object. Do not copy browser headers,
// cookies or origin credentials to R2, or object metadata back to the browser.
export async function digest(value: string) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return Array.from(new Uint8Array(bytes), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

function objectURL(value: string) {
  const url = new URL(value);
  if (
    !/^https:\/\/[a-f0-9]{32}\.r2\.cloudflarestorage\.com$/.test(url.origin) ||
    url.username ||
    url.password ||
    url.hash ||
    !/^\/[a-z0-9-]{3,63}(?:\/[a-zA-Z0-9_.-]+)+$/.test(url.pathname) ||
    url.searchParams.get("X-Amz-Expires") !== "60" ||
    !/^[0-9a-f]{64}$/.test(url.searchParams.get("X-Amz-Signature") ?? "")
  )
    throw Error("Invalid object instruction");
  return url;
}

// Ignore unsupported units and multipart requests. A valid single byte range
// must be satisfiable; clip an oversized end to the last byte.
function interval(range: string | null, size: number) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range ?? "");
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1]
    ? Number(match[1])
    : Math.max(0, size - Number(match[2]));
  const end =
    match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
  return start <= end ? { start, end } : false;
}

export async function fileResponse(request: Request, origin: Response) {
  origin.body?.cancel().catch(() => {});
  const fields = origin.headers;
  const head = request.method === "HEAD";
  const size = Number(fields.get("x-cs-r2-size"));
  const type = fields.get("content-type") ?? "";
  const disposition = fields.get("content-disposition") ?? "";
  if (
    origin.status !== 200 ||
    (!head && request.method !== "GET") ||
    !Number.isSafeInteger(size) ||
    size < 1 ||
    ![
      "image/png",
      "image/jpeg",
      "model/gltf-binary",
      "application/zip",
      "application/octet-stream",
    ].includes(type) ||
    !/^(inline|attachment); filename="/.test(disposition)
  )
    throw Error("Invalid file response");
  const url = objectURL(fields.get("x-cs-r2-get") ?? "");
  // Active Storage blob keys are immutable. Omit the rotating signature from
  // the validator so a resumed transfer can use a newly authorized request.
  const tag =
    '"' + (await digest(url.origin + url.pathname + ":" + size)) + '"';
  const validator = request.headers.get("if-range");
  const range =
    head || (validator !== null && validator !== tag)
      ? null
      : interval(request.headers.get("range"), size);
  const headers = new Headers({
    "Accept-Ranges": "bytes",
    "Cache-Control": "private, no-store, no-transform",
    "CDN-Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "X-Robots-Tag": "noindex",
    "Referrer-Policy": "no-referrer",
    "Cross-Origin-Resource-Policy": "same-origin",
    "X-Cartosketch-Delivery": "edge",
    ETag: tag,
  });
  if (range === false) {
    headers.set("Content-Range", "bytes */" + size);
    return new Response(null, { status: 416, headers });
  }
  // HEAD uses a one-byte GET, since the capability only permits GET.
  const part = head ? { start: 0, end: 0 } : range;
  const upstream = new Headers({ "accept-encoding": "identity" });
  if (part) upstream.set("range", "bytes=" + part.start + "-" + part.end);
  const object = await fetch(
    new Request(url, { headers: upstream, redirect: "manual" }),
    { cache: "no-store" },
  );
  const length = part ? part.end - part.start + 1 : size;
  const contentRange = part
    ? "bytes " + part.start + "-" + part.end + "/" + size
    : null;
  if (
    object.status !== (part ? 206 : 200) ||
    !object.body ||
    object.headers.get("content-range") !== contentRange ||
    Number(object.headers.get("content-length")) !== length ||
    ![null, "identity"].includes(object.headers.get("content-encoding"))
  ) {
    object.body?.cancel().catch(() => {});
    return new Response(null, {
      status: object.status === 404 ? 404 : 502,
      headers,
    });
  }
  headers.set("Content-Type", type);
  headers.set("Content-Disposition", disposition);
  headers.set("Content-Length", String(head ? size : length));
  if (range) headers.set("Content-Range", contentRange!);
  if (head) object.body.cancel().catch(() => {});
  return new Response(head ? null : object.body, {
    status: range ? 206 : 200,
    headers,
  });
}
