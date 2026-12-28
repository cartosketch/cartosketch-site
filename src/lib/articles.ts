import { getCollection, type CollectionEntry } from "astro:content";
import { languages, og } from "./urls";
export type Post = CollectionEntry<"articles">;
export async function catalogue() {
  const entries = await getCollection("articles");
  const posts = new Map<string, Map<string, Post>>();
  for (const post of entries) {
    const [group, slug, lang] = post.id.split("/");
    if (!Object.hasOwn(og, lang) || !slug)
      throw new Error("Unexpected source " + post.id);
    const path = "/" + group + "/" + slug;
    if (!posts.has(path)) posts.set(path, new Map());
    posts.get(path)!.set(lang, post);
  }
  for (const [path, all] of posts)
    for (const lang of languages) {
      const article = all.get(lang);
      if (!article?.body?.trim())
        throw Error("Missing translation: " + path + "/" + lang);
      if (lang !== "en" && article.body.trim() === all.get("en")?.body?.trim())
        throw Error("Untranslated article: " + path + "/" + lang);
    }
  return posts;
}
