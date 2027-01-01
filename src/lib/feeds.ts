import { catalogue } from "./articles";
import { absolute, type Language } from "./urls";
import { article } from "./markdown";
import { renderFeed, type FeedGroup } from "./rss";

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

async function items(group: FeedGroup, lang: Language) {
  return (await feedPosts(group, lang)).map(({ path, post }) => ({
    path,
    ...post.data,
    date: post.data.date!,
    image: absolute(
      post.data.coverImage ||
        article(post.body || "", lang).image ||
        "/og/cartosketch.jpg",
    ),
  }));
}

export async function feed(group: FeedGroup, lang: Language = "en") {
  return renderFeed(group, lang, await items(group, lang));
}

export async function pinterestFeed(group: FeedGroup) {
  // Share the exclusion and image checks across both English feeds.
  const posts = await Promise.all([
    items("blog", "en"),
    items("gallery", "en"),
  ]);
  return renderFeed(group, "en", posts.flat(), "pinterest");
}
