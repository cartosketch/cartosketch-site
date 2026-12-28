import blogCopy from "../i18n/Blog.json";
import galleryCopy from "../i18n/Gallery.json";
import { catalogue } from "./articles";
import { absolute, canonical, channelTitle, type Language } from "./urls";
import { article, escape } from "./markdown";

export async function feedPosts(group: string, lang: Language) {
  return [...(await catalogue())]
    .filter(([path]) => path.startsWith("/" + group + "/"))
    .map(([path, posts]) => ({ path, post: posts.get(lang)! }))
    .sort(
      (a, b) =>
        (b.post.data.date || "").localeCompare(a.post.data.date || "") ||
        b.path.localeCompare(a.path),
    );
}

export async function feed(group: "blog" | "gallery", lang: Language = "en") {
  const posts = await feedPosts(group, lang);
  const gallery = group === "gallery";
  const base = canonical(lang, "/" + group);
  const date = (value: string) => new Date(value).toUTCString();
  const items = posts.map(({ path, post }) => {
    const { title, description, date: published, category, author } = post.data;
    const image = escape(
      absolute(
        post.data.coverImage ||
          article(post.body || "", lang).image ||
          "/og/cartosketch.jpg",
      ),
    );
    const url = canonical(lang, path);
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
      url +
      '</link><guid isPermaLink="true">' +
      url +
      "</guid><pubDate>" +
      date(published!) +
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
  });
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
      base +
      (gallery ? "/feed.xml" : "/feed") +
      '" rel="self" type="application/rss+xml"/><description>' +
      desc +
      "</description><language>" +
      (lang === "en" ? "en-us" : lang) +
      "</language><lastBuildDate>" +
      date(posts[0].post.data.date!) +
      "</lastBuildDate>" +
      items.join("\n") +
      "</channel></rss>",
  );
}
