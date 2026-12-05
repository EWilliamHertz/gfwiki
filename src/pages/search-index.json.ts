import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CATEGORIES, wikiUrl } from '../lib/site';
import { CARDS, FACTION_TONE } from '../lib/cards';
import { ENTITIES, entityHref, entitySummary } from '../lib/entities';
import { entityArchetype, gameAppearances } from '../lib/entity-games';
import { TRACKS } from '../data/ost';
import { CHAPTERS } from '../data/manga';

const plain = (markdown: string) =>
  markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_match, target: string, label?: string) => label ?? target)
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[>*_`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const GET: APIRoute = async () => {
  const entries = await getCollection('wiki');

  const articles = entries.map((entry) => {
    const category = CATEGORIES.find((item) => item.key === entry.data.category);
    return {
      title: entry.data.title,
      description: entry.data.description,
      url: wikiUrl(entry.id),
      category: entry.data.category,
      categoryLabel: category?.label ?? 'Wiki',
      kind: entry.data.kind,
      tags: entry.data.tags,
      body: plain(entry.body ?? ''),
      tone: category?.tone ?? '#d4b273',
    };
  });

  const cardBody = CARDS.map(
    (card) =>
      `${card.name} ${card.code} ${card.collectorNumber} ${card.faction} ${card.element} ${card.type} ${card.rarity} ${card.keywords.join(' ')} ${card.text} ${card.flavor ?? ''}`
  ).join(' ');

  const entityEntries = ENTITIES.map((entity) => ({
    title: entity.name,
    description: entitySummary(entity),
    url: entityHref(entity),
    category: 'entities',
    categoryLabel: 'Entity Archive',
    kind: `${entity.rarity} Entity`,
    tags: [
      entity.faction,
      entity.rarity,
      entity.element,
      entityArchetype(entity),
      ...entity.keywords,
    ],
    body: [
      entity.code,
      entity.collectorNumber,
      entity.text,
      entity.flavor ?? '',
      ...gameAppearances(entity).map(
        (appearance) => `${appearance.game} ${appearance.role} ${appearance.detail}`
      ),
    ].join(' '),
    tone: FACTION_TONE[entity.faction],
  }));

  const trackBody = TRACKS.map((track) => `${track.title} ${track.act} ${track.motif} ${track.description}`).join(' ');

  const chapterBody = CHAPTERS.map(
    (chapter) => `Chapter ${chapter.number} ${chapter.title} ${chapter.logline}`
  ).join(' ');

  const references = [
    {
      title: '322-Card Oracle Database',
      description:
        'The complete First Edition checklist: all 322 Entities, Rites, Flashes and Relics, with framed card renders, character art and filters.',
      url: '/cards/',
      category: 'cards',
      categoryLabel: '322-Card Oracle',
      kind: 'Database',
      tags: ['cards', 'oracle', 'tcg', 'first edition'],
      body: cardBody,
      tone: '#d4b273',
    },
    {
      title: 'The Fractured Nexus - Manga Chapter Index',
      description:
        'Chapters 1-10 of the launch manga, with loglines, arcs and release dates.',
      url: '/manga/',
      category: 'manga',
      categoryLabel: 'Manga',
      kind: 'Chapter index',
      tags: ['manga', 'chapters', 'wren', 'sable'],
      body: chapterBody,
      tone: '#c79ae7',
    },
    {
      title: 'Master Realm OST',
      description:
        'The complete 15-track orchestral score, with act structure, Covenant motifs and track notes.',
      url: '/ost/',
      category: 'ost',
      categoryLabel: 'Master Realm OST',
      kind: 'Soundtrack',
      tags: ['ost', 'music', 'score', 'tracks'],
      body: trackBody,
      tone: '#8fb8ff',
    },
  ];

  return new Response(JSON.stringify([...articles, ...entityEntries, ...references]), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
};
