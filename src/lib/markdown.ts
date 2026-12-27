import { asset, localize } from "./urls";
import labels from "../i18n/articles.json";

const escaped: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
export const escape = (s = "") => s.replace(/[&<>"']/g, (c) => escaped[c]);
function inline(value: string, lang: string) {
  const tokens =
    /\[([^\]\n]+)\]\(([^)\s]+)\)|\x60([^\x60\n]+)\x60|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;
  let text = "",
    cursor = 0;
  for (const m of value.matchAll(tokens)) {
    text += escape(value.slice(cursor, m.index));
    cursor = m.index + m[0].length;
    if (m[1]) {
      let url = m[2];
      if (!/^(?:https?:\/\/|#|\/(?!\/))/.test(url) || /[\\<>"']/.test(url)) {
        text += escape(m[0]);
        continue;
      }
      if (
        /^\/(?:$|(?:about|ai-map-art-generator|blog|changelog|gpx-route-art-generator|guides|gallery|pricing|privacy|real-world-minecraft-generator|refund|terms|use-cases)(?:\/|[?#]|$))/.test(
          url,
        )
      )
        url = localize(lang, url);
      text +=
        '<a class="font-medium text-primary underline-offset-4 hover:underline" href="' +
        escape(url) +
        '">' +
        escape(m[1]) +
        "</a>";
    } else if (m[3])
      text +=
        '<code class="rounded bg-muted px-1 py-0.5 font-mono text-[0.9em]">' +
        escape(m[3]) +
        "</code>";
    else if (m[4]) text += "<strong>" + escape(m[4]) + "</strong>";
    else text += "<em>" + escape(m[5]) + "</em>";
  }
  return text + escape(value.slice(cursor));
}

function matrix(lines: string[], left: string, right: string, lang: string) {
  const score = (raw = "") =>
    /^(yes|y|true|✓)$/i.test(raw)
      ? 2
      : /^(no|n|false|✗|x|)$/i.test(raw)
        ? 0
        : 1;
  const totals = [0, 0, 0];
  const rows = lines
    .map((l) => {
      if (/^###? /.test(l))
        return (
          '<tr class="bg-muted/20"><td colspan="3" class="px-4 py-2 text-xs uppercase font-semibold">' +
          escape(l.replace(/^#+ /, "")) +
          "</td></tr>"
        );
      if (!l.startsWith("- ")) return "";
      const [label, x, y] = l
        .slice(2)
        .split("|")
        .map((v) => v.trim());
      const a = score(x),
        b = score(y);
      totals[Math.sign(b - a) + 1]++;
      const cell = (n: number) =>
        '<td class="p-3 text-center">' +
        (n === 2
          ? '<span class="text-emerald-600" aria-label="Yes">✓</span>'
          : n === 0
            ? '<span class="text-muted-foreground" aria-label="No">✗</span>'
            : '<span class="rounded-full bg-amber-500/10 text-xs px-2 py-1">Limited</span>') +
        "</td>";
      return (
        '<tr class="border-t border-border/60"><td class="px-4 py-3 text-muted-foreground">' +
        inline(label, lang) +
        "</td>" +
        cell(a) +
        cell(b) +
        "</tr>"
      );
    })
    .join("");
  const cards = [left + " wins", "Tied", right + " wins"].map(
    (label, i) =>
      '<div class="rounded-lg border border-border bg-card/50 p-4 text-center"><p class="text-3xl font-bold font-heading">' +
      totals[i] +
      '</p><p class="mt-1 text-xs text-muted-foreground">' +
      label +
      "</p></div>",
  );
  return (
    '<div class="space-y-4"><div class="grid grid-cols-3 gap-3">' +
    cards.join("") +
    '</div><figure class="overflow-x-auto rounded-lg border border-border bg-card/50"><table class="w-full text-sm"><thead class="bg-muted/40"><tr><th class="px-4 py-3 text-start">Feature</th><th>' +
    left +
    "</th><th>" +
    right +
    "</th></tr></thead><tbody>" +
    rows +
    "</tbody></table></figure></div>"
  );
}

// Only the documented Markdown subset is accepted. Do not pass raw HTML through.
export function article(body: string, lang: string) {
  const words = labels[lang as keyof typeof labels];
  const lines = body
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim());
  const faq: { question: string; answer: string }[] = [];
  const render = (s: string) => inline(s, lang);
  const list = /^(-|\d+\.)\s+/;
  const heading = /^(##|###)\s+(.+)$/;
  const html: string[] = [];
  let image = "";
  for (let i = 0; i < lines.length;) {
    const line = lines[i++];
    if (!line) continue;
    const title = line.match(heading);
    if (title) {
      const [tag, style] =
        title[1] === "##"
          ? ["h2", "text-2xl font-bold pt-4"]
          : ["h3", "text-xl font-semibold"];
      const id = title[2]
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      html.push(
        "<" +
          tag +
          ' id="' +
          id +
          '" class="' +
          style +
          ' font-heading text-foreground scroll-mt-24">' +
          render(title[2]) +
          "</" +
          tag +
          ">",
      );
    } else if (list.test(line)) {
      const items = [line];
      while (i < lines.length && list.test(lines[i])) items.push(lines[i++]);
      const [tag, style] = line.startsWith("-")
        ? ["ul", "list-disc"]
        : ["ol", "list-decimal"];
      html.push(
        "<" +
          tag +
          ' class="' +
          style +
          ' list-outside ps-6 space-y-2 text-muted-foreground marker:text-primary">' +
          items
            .map(
              (t) =>
                '<li class="leading-relaxed ps-1">' +
                render(t.replace(list, "")) +
                "</li>",
            )
            .join("") +
          "</" +
          tag +
          ">",
      );
    } else if (line.startsWith("|")) {
      const cells = (s: string) =>
        s
          .slice(1, -1)
          .split("|")
          .map((c) => render(c.trim()));
      const rows: string[][] = [];
      while (lines[i]?.startsWith("|")) {
        const row = lines[i++];
        if (!/^\|[\s:|-]+\|$/.test(row)) rows.push(cells(row));
      }
      const caption = lines[i]?.startsWith("Caption:")
        ? render(lines[i++].slice(8).trim())
        : "";
      html.push(
        '<figure class="my-2 overflow-x-auto rounded-lg border border-border bg-card/50"><table class="w-full text-sm"><thead class="bg-muted/40"><tr>' +
          cells(line)
            .map(
              (h) =>
                '<th class="px-4 py-3 text-start font-heading font-semibold">' +
                h +
                "</th>",
            )
            .join("") +
          "</tr></thead><tbody>" +
          rows
            .map(
              (r) =>
                '<tr class="border-t border-border/60">' +
                r
                  .map(
                    (c) =>
                      '<td class="px-4 py-3 text-muted-foreground align-top">' +
                      c +
                      "</td>",
                  )
                  .join("") +
                "</tr>",
            )
            .join("") +
          "</tbody></table>" +
          (caption
            ? '<figcaption class="p-3 text-xs">' + caption + "</figcaption>"
            : "") +
          "</figure>",
      );
    } else if (line.startsWith(":::")) {
      const type = line.slice(3).split(/\s/)[0];
      const raw = Object.fromEntries(
        [...line.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]),
      );
      const a = (key: string) => escape(raw[key] || "");
      const url = (key: string) => escape(asset(raw[key] || ""));
      const end = lines.indexOf(":::", i);
      if (end < 0) throw Error("Unclosed " + type);
      const inner = lines.slice(i, end).filter(Boolean);
      i = end + 1;
      const text = () => render(inner.join(" "));
      const caption = raw.caption
        ? '<figcaption class="mt-2 text-xs text-center text-muted-foreground">' +
          render(raw.caption) +
          "</figcaption>"
        : "";
      switch (type) {
        case "lead":
          html.push(
            '<p class="text-lg leading-relaxed text-foreground/90 border-s-2 border-primary/60 ps-4">' +
              text() +
              "</p>",
          );
          break;
        case "callout":
          html.push(
            '<aside class="rounded-lg border border-primary/30 bg-primary/5 p-4"><p class="font-heading font-semibold text-foreground mb-1">' +
              a("title") +
              '</p><p class="text-sm text-muted-foreground leading-relaxed">' +
              text() +
              "</p></aside>",
          );
          break;
        case "summary":
          html.push(
            '<aside class="rounded-lg border border-border bg-muted/30 p-5"><p class="font-heading font-semibold text-foreground mb-2">' +
              (a("title") || "Summary") +
              '</p><ul class="list-disc list-outside ps-5 space-y-1.5 text-sm text-muted-foreground marker:text-primary">' +
              inner
                .filter((t) => list.test(t))
                .map(
                  (t) =>
                    '<li class="leading-relaxed">' +
                    render(t.replace(list, "")) +
                    "</li>",
                )
                .join("") +
              "</ul></aside>",
          );
          break;
        case "pair": {
          const panel = (side: "left" | "right") =>
            '<div><img loading="lazy" class="w-full rounded-lg aspect-[8/5] object-contain bg-muted" src="' +
            url(side) +
            '" alt="' +
            a(side + "Alt") +
            '"><p class="mt-2 text-center text-sm font-semibold">' +
            a(side + "Label") +
            "</p></div>";
          html.push(
            '<figure><div class="grid gap-4 sm:grid-cols-2">' +
              panel("left") +
              panel("right") +
              "</div>" +
              caption +
              "</figure>",
          );
          break;
        }
        case "compare": {
          if (!image) image = raw.after;
          const before =
            a("beforeLabel") || escape(words["use_cases_page.routeMap"]);
          const after =
            a("afterLabel") || escape(words["use_cases_page.cartosketchLabel"]);
          html.push(
            '<figure class="my-2"><div dir="ltr" class="image-comparison relative w-full touch-none select-none overflow-hidden rounded-xl border border-border bg-muted" data-image-comparison style="--comparison-position:50%"><img src="' +
              url("before") +
              '" alt="' +
              a("alt") +
              " — " +
              before +
              '" class="block h-auto w-full" loading="lazy"><span class="absolute end-2 top-2 rounded-full bg-background/85 px-2 py-0.5 text-xs">' +
              before +
              '</span><div class="absolute inset-0" style="clip-path:inset(0 calc(100% - var(--comparison-position)) 0 0)"><img src="' +
              url("after") +
              '" alt="' +
              a("alt") +
              " — " +
              after +
              '" class="h-full w-full object-cover" loading="lazy"><span class="absolute start-2 top-2 rounded-full bg-primary/90 px-2 py-0.5 text-xs text-primary-foreground">' +
              after +
              '</span></div><div class="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white" style="left:var(--comparison-position)"><span class="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-primary text-primary-foreground shadow-lg">↔</span></div><input type="range" min="0" max="100" value="50" aria-label="' +
              before +
              " / " +
              after +
              '" class="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0" data-image-comparison-slider></div>' +
              caption +
              "</figure>",
          );
          break;
        }
        case "image":
          html.push(
            '<figure class="my-2 overflow-hidden rounded-xl border border-border bg-card ' +
              (raw.size === "compact" ? "mx-auto max-w-sm" : "") +
              '"><button type="button" class="group block w-full cursor-zoom-in" data-marketing-lightbox-trigger data-src="' +
              url("src") +
              '" data-alt="' +
              a("alt") +
              '" data-caption="' +
              a("caption") +
              '" aria-label="' +
              a("alt") +
              '"><img src="' +
              url("src") +
              '" alt="' +
              a("alt") +
              '" class="block h-auto w-full" loading="lazy"></button>' +
              caption +
              "</figure>",
          );
          break;
        case "video":
          html.push(
            '<figure><video class="block aspect-video w-full" controls playsinline preload="none" src="' +
              url("src") +
              '" poster="' +
              url("poster") +
              '" aria-label="' +
              a("title") +
              '"><a href="' +
              url("src") +
              '">' +
              a("title") +
              "</a></video>" +
              caption +
              "</figure>",
          );
          break;
        case "youtube":
          if (!/^[\w-]{11}$/.test(raw.id)) throw Error("Video id");
          html.push(
            '<figure><iframe loading="lazy" class="aspect-video w-full" src="https://www.youtube-nocookie.com/embed/' +
              a("id") +
              '" title="' +
              a("title") +
              '" allowfullscreen></iframe>' +
              caption +
              "</figure>",
          );
          break;
        case "matrix":
          html.push(
            matrix(
              inner,
              a("left") || "Cartosketch",
              a("right") || "Other",
              lang,
            ),
          );
          break;
        case "faq": {
          const items: typeof faq = [];
          for (const row of inner) {
            const q = row.match(heading);
            if (q) items.push({ question: q[2], answer: "" });
            else if (items.length) {
              const item = items[items.length - 1];
              item.answer = (item.answer + " " + row).trim();
            }
          }
          faq.push(...items);
          html.push(
            '<dl class="space-y-4">' +
              items
                .map(
                  (it) =>
                    '<div class="rounded-lg border border-border bg-card/40 p-4"><dt class="font-heading font-semibold text-foreground">' +
                    escape(it.question) +
                    '</dt><dd class="mt-1.5 text-sm text-muted-foreground leading-relaxed">' +
                    render(it.answer) +
                    "</dd></div>",
                )
                .join("") +
              "</dl>",
          );
          break;
        }
        default:
          throw Error("Unsupported directive " + type);
      }
    } else {
      const p = [line];
      while (lines[i] && !/^(:::|\||###? |(?:-|\d+\.)\s)/.test(lines[i]))
        p.push(lines[i++]);
      html.push(
        '<p class="leading-relaxed text-muted-foreground">' +
          render(p.join(" ")) +
          "</p>",
      );
    }
  }
  return { html: html.join("\n"), faq, image };
}
