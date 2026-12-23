import { blogPostSummaries } from "@/components/data/blogIndex";

export type RelatedPost = { href: string; label: string };

/**
 * Next posts in the same category, going round in a circle, so every post links to and is
 * linked from a few others (many posts were linked only from the blog listing).
 * Posts the article already links to in its text are skipped.
 */
export function relatedPosts(slug: string, articleText: string, count = 4): RelatedPost[] {
  const current = blogPostSummaries.find((post) => post.id === slug);
  if (!current) return [];
  const group = blogPostSummaries.filter((post) => post.category === current.category);
  const pool = group.length > count ? group : blogPostSummaries;
  const start = pool.findIndex((post) => post.id === slug);
  const picked: RelatedPost[] = [];
  for (let i = 1; i < pool.length && picked.length < count; i++) {
    const post = pool[(start + i) % pool.length];
    if (articleText.includes(`/blog/${post.id}`)) continue;
    picked.push({ href: `/blog/${post.id}`, label: post.title });
  }
  return picked;
}
