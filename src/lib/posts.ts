import { getCollection, type CollectionEntry } from 'astro:content';
import { categories } from '../data/categoriesOrder';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// 카테고리 이름 목록: categories.json 순서 먼저, 그 밖의 것은 뒤에
export function categoryNames(posts: Post[]): string[] {
  const used = new Set(posts.map((p) => p.data.category));
  const ordered = categories.map((c) => c.name).filter((n) => used.has(n));
  const rest = [...used].filter((n) => !ordered.includes(n)).sort();
  return [...ordered, ...rest];
}

export function tagCounts(posts: Post[]): [string, number][] {
  const map = new Map<string, number>();
  for (const p of posts) for (const t of p.data.tags) map.set(t, (map.get(t) || 0) + 1);
  return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function fmtDate(d?: Date): string {
  if (!d) return '';
  return d.toISOString().slice(0, 10);
}
