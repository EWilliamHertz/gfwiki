export const SITE = {
  name: 'The GlimmerFall Codex',
  shortName: 'GlimmerFall',
  tagline: 'The canonical record of the Fractured Nexus',
  description:
    'A community-maintained encyclopedia of the GlimmerFall universe: cosmology, the four elemental Covenants, games, classes, the world atlas, the manga, the 322-card Oracle and the Master Realm OST.',
  studio: 'Hatake Kommanditbolag (GlimmerFall Studios)',
  launch: 'December 5, 2026',
} as const;

export interface CategoryMeta {
  key: string;
  label: string;
  short: string;
  blurb: string;
  href: string;
  tone: string;
  wiki: boolean;
  index: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    key: 'universe',
    label: 'Universe & Cosmology',
    short: 'Cosmology',
    blurb:
      'The Crystal Heart, the Primordial Shattering, and the four drifting plates of the Fractured Nexus.',
    href: '/category/universe/',
    tone: '#9db1ff',
    wiki: true,
    index: 'I',
  },
  {
    key: 'covenants',
    label: 'Covenants',
    short: 'Covenants',
    blurb:
      'Four elemental pacts sworn to Light, Shadow, Earth and Magic — each with its own citadel and martial order.',
    href: '/category/covenants/',
    tone: '#d4b273',
    wiki: true,
    index: 'II',
  },
  {
    key: 'games',
    label: 'Games',
    short: 'Games',
    blurb:
      'The 322-card TCG, the browser MMORPG of the seven disciplines, and the idle companion game.',
    href: '/category/games/',
    tone: '#7fd8c0',
    wiki: true,
    index: 'III',
  },
  {
    key: 'classes',
    label: 'Classes & Mechanics',
    short: 'Classes',
    blurb:
      'Eight playable classes, seven Level-99 disciplines, Paragon Resonance and the Echoes that outlive death.',
    href: '/category/classes/',
    tone: '#e79a7a',
    wiki: true,
    index: 'IV',
  },
  {
    key: 'world',
    label: 'World Atlas',
    short: 'Atlas',
    blurb:
      'Sanctuary Haven, the four home realms, and the endgame biomes that circle the Nexus Outpost Caldera.',
    href: '/category/world/',
    tone: '#86c79a',
    wiki: true,
    index: 'V',
  },
  {
    key: 'manga',
    label: 'Manga',
    short: 'Manga',
    blurb:
      'The Fractured Nexus — the ten-chapter launch arc, its cast, and the 322-card lore archive.',
    href: '/category/manga/',
    tone: '#c79ae7',
    wiki: true,
    index: 'VI',
  },
  {
    key: 'entities',
    label: 'Entity Archive',
    short: 'Entities',
    blurb:
      'All 151 Entities of the First Edition, each with character art, card stats and its role in every GlimmerFall game.',
    href: '/entities/',
    tone: '#d4b273',
    wiki: false,
    index: 'VII',
  },
  {
    key: 'cards',
    label: '322-Card Oracle',
    short: 'Oracle',
    blurb:
      'The searchable First Edition database: all 322 Entities, Rites, Flashes and Relics.',
    href: '/cards/',
    tone: '#d4b273',
    wiki: false,
    index: 'VIII',
  },
  {
    key: 'ost',
    label: 'Master Realm OST',
    short: 'OST',
    blurb:
      'The 15-track, 48 kHz orchestral score — from Awakening of the Cosmos to the CrystalEcho.',
    href: '/ost/',
    tone: '#8fb8ff',
    wiki: false,
    index: 'IX',
  },
];

export const COVENANTS = [
  {
    key: 'solari',
    name: 'Solari',
    epithet: 'The Light',
    element: 'Solar Light',
    plate: 'The Helios Spire',
    citadel: 'Solari Golden Citadel (Sunspire)',
    order: 'Keepers of the Dawnforge',
    tone: '#e8c06a',
    sigil: 'sun',
  },
  {
    key: 'umbri',
    name: 'Umbri',
    epithet: 'The Shadow',
    element: 'Void',
    plate: 'The Obsidian Veil',
    citadel: 'Umbri Duskveil Undercity',
    order: 'Court of Graveglass',
    tone: '#a48bd8',
    sigil: 'moon',
  },
  {
    key: 'terra',
    name: 'Terra',
    epithet: 'The Earth',
    element: 'Verdant Root',
    plate: 'The Verdant Fault',
    citadel: 'Terra Rootdeep Expanse',
    order: 'The Rootbound Conclave',
    tone: '#86c79a',
    sigil: 'leaf',
  },
  {
    key: 'aether',
    name: 'Aether',
    epithet: 'The Magic',
    element: 'Celestial Mist',
    plate: 'The Chronos Ring',
    citadel: 'Aether Mirrorgate Spire',
    order: 'Architects of Singularity',
    tone: '#8fb8ff',
    sigil: 'star',
  },
] as const;

export type CovenantKey = (typeof COVENANTS)[number]['key'];

export const COVENANT_BY_KEY = Object.fromEntries(
  COVENANTS.map((covenant) => [covenant.key, covenant])
) as Record<CovenantKey, (typeof COVENANTS)[number]>;

export function categoryByKey(key: string): CategoryMeta | undefined {
  return CATEGORIES.find((category) => category.key === key);
}

export function wikiUrl(id: string): string {
  return `/wiki/${id.replace(/\.md$/, '')}/`;
}

export function slugifyHeading(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
