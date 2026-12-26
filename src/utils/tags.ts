import type { CollectionEntry } from 'astro:content';

export function tagToSlug(tag: string): string {
  return tag
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface TagInfo {
  name: string;
  slug: string;
  count: number;
}

export function getAllTags(posts: CollectionEntry<'posts'>[]): TagInfo[] {
  const bySlug = new Map<string, TagInfo>();

  for (const post of posts) {
    const seenInPost = new Set<string>();
    for (const rawTag of post.data.tags) {
      const name = rawTag.trim();
      const slug = tagToSlug(name);
      if (!slug || seenInPost.has(slug)) continue;
      seenInPost.add(slug);

      const existing = bySlug.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        bySlug.set(slug, { name, slug, count: 1 });
      }
    }
  }

  return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
}
