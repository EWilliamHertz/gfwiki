import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, wikiUrl, type CategoryMeta } from './site';

export type WikiEntry = CollectionEntry<'wiki'>;

export interface NavGroup {
  category: CategoryMeta;
  entries: { title: string; href: string; id: string; factionKey?: string }[];
}

function sortEntries(entries: WikiEntry[]): WikiEntry[] {
  return [...entries].sort(
    (a, b) => a.data.sortOrder - b.data.sortOrder || a.data.title.localeCompare(b.data.title)
  );
}

export async function getSortedArticles(): Promise<WikiEntry[]> {
  const entries = await getCollection('wiki');
  return sortEntries(entries);
}

export async function getNavGroups(): Promise<NavGroup[]> {
  const entries = await getSortedArticles();
  return CATEGORIES.filter((category) => category.wiki).map((category) => ({
    category,
    entries: entries
      .filter((entry) => entry.data.category === category.key)
      .map((entry) => ({
        id: entry.id,
        title: entry.data.title,
        href: wikiUrl(entry.id),
        factionKey: entry.data.factionKey,
      })),
  }));
}

export async function getCategoryEntries(category: string): Promise<WikiEntry[]> {
  const entries = await getCollection('wiki', ({ data }) => data.category === category);
  return sortEntries(entries);
}

export async function getFeatured(): Promise<WikiEntry | undefined> {
  const entries = await getCollection('wiki', ({ data }) => data.featured);
  return sortEntries(entries)[0];
}

export function articlePath(entry: WikiEntry): string {
  return wikiUrl(entry.id);
}
