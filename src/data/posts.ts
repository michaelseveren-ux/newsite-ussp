// Blog posts data
// This will be replaced by Sanity CMS queries later

import type { Post, PostCategory } from '../types/post';

export const posts: Post[] = [
  // Sample posts removed Dec 2026. Add real press releases, articles and videos here.
];

// Helper functions

export function getAllPosts(): Post[] {
  return [...posts].sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: PostCategory): Post[] {
  return getAllPosts().filter((post) => post.category === category);
}
