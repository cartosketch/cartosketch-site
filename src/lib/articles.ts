import { getCollection, type CollectionEntry } from "astro:content";
import { languages } from "./urls";
export type Post = CollectionEntry<"articles">;
export async function catalogue() {
  const entries = await getCollection("articles");
  const posts = new Map<string, Map<string, Post>>();
  for (const post of entries) {
    const [group, slug, lang] = post.id.split("/");
    if (!languages.includes(lang) || !slug)
      throw new Error("Unexpected source " + post.id);
    const path = "/" + group + "/" + slug;
    if (!posts.has(path)) posts.set(path, new Map());
    posts.get(path)!.set(lang, post);
  }
  for (const [path, all] of posts)
    if (!all.has("en")) throw Error("Missing English source " + path);
  return posts;
}
