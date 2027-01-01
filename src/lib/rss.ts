import blogCopy from "../i18n/Blog.json";
import galleryCopy from "../i18n/Gallery.json";
import history from "../data/pinterest-history.json";
import { canonical, channelTitle, type Language } from "./urls";
import { escape } from "./escape";

export type FeedGroup = "blog" | "gallery";
type Item = {
  path: string;
  title: string;
  date: string;
  image: string;
  description: string;
  category?: string;
  author?: string;
};

// Freeze pre-cutover identities even when an old page gets a new date or cover.
function newPins(items: Item[], today: string) {
  const paths = new Set(history.paths);
  const images = new Set(history.images);
  const fresh: Item[] = [];
  for (const item of [...items].sort(
    (a, b) => a.date.localeCompare(b.date) || a.path.localeCompare(b.path),
  )) {
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(item.date) ||
      !Number.isFinite(Date.parse(item.date))
    )
      throw Error("Expected a publication date for " + item.path);
    const image = new URL(item.image).pathname;
    if (
      item.date <= history.through ||
      item.date > today ||
      paths.has(item.path) ||
      images.has(image)
    )
      continue;
    paths.add(item.path);
    images.add(image);
    fresh.push(item);
  }
  return fresh.reverse();
}

export function renderFeed(
  group: FeedGroup,
  lang: Language,
  itemsIn: Item[],
  audience: "public" | "pinterest" = "public",
  today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Shanghai",
  }).format(new Date()),
) {
  const pinterest = audience === "pinterest";
  const gallery = group === "gallery";
  const base = canonical(lang, "/" + group);
  const self = pinterest
    ? canonical("en", "/pinterest/" + group + ".xml")
    : base + (gallery ? "/feed.xml" : "/feed");
  const posts = pinterest
    ? newPins(itemsIn, today).filter((item) =>
        item.path.startsWith("/" + group + "/"),
      )
    : itemsIn;
  const date = (value: string) => new Date(value).toUTCString();
  const items = posts.map(
    ({
      path,
      title,
      description,
      date: published,
      category,
      author,
      image: src,
    }) => {
      const image = escape(src);
      const url = canonical(lang, path);
      const link = pinterest
        ? url +
          "?utm_source=pinterest&utm_medium=organic_social&utm_campaign=cs_2027q1&cs_placement=pin&utm_content=rss_" +
          group
        : url;
      const rich =
        '<img src="' +
        image +
        '" alt="' +
        escape(title) +
        '" /><p>' +
        escape(description) +
        "</p>";
      return (
        "<item><title>" +
        escape(title) +
        "</title><link>" +
        escape(link) +
        '</link><guid isPermaLink="true">' +
        escape(url) +
        "</guid><pubDate>" +
        date(published) +
        "</pubDate><description>" +
        escape(description) +
        "</description>" +
        (category ? "<category>" + escape(category) + "</category>" : "") +
        (author ? "<dc:creator>" + escape(author) + "</dc:creator>" : "") +
        '<media:content url="' +
        image +
        '" medium="image"/><enclosure url="' +
        image +
        '" type="' +
        (image.endsWith(".webp") ? "image/webp" : "image/jpeg") +
        '" length="0"/><content:encoded>' +
        escape(rich) +
        "</content:encoded></item>"
      );
    },
  );
  const title = escape(channelTitle(group, lang));
  const desc = escape(
    (gallery
      ? galleryCopy.textTurnThreeCityModelsTo
      : blogCopy.textStartWithTheViewYou)[lang],
  );
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>' +
      title +
      "</title><link>" +
      base +
      '</link><atom:link href="' +
      self +
      '" rel="self" type="application/rss+xml"/><description>' +
      desc +
      "</description><language>" +
      (lang === "en" ? "en-us" : lang) +
      "</language>" +
      (posts.length
        ? "<lastBuildDate>" + date(posts[0].date) + "</lastBuildDate>"
        : "") +
      items.join("\n") +
      "</channel></rss>",
  );
}
