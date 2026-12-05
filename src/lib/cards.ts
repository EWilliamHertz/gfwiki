import { z } from 'zod';
import rawCards from '../data/cards.json';
import { COVENANTS } from './site';

export const cardSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  number: z.number().int().min(1).max(322),
  collectorNumber: z.string().regex(/^\d{3}\/322$/),
  code: z.string().regex(/^AWK_\d{3}$/),
  name: z.string().min(1),
  faction: z.enum(['Solari', 'Umbri', 'Terra', 'Aether']),
  element: z.enum(['Solar Light', 'Void', 'Verdant Root', 'Celestial Mist']),
  type: z.enum(['Entity', 'Rite', 'Flash', 'Relic']),
  rarity: z.enum(['Common', 'Uncommon', 'Rare', 'Epic']),
  cost: z.number().int().min(0).max(12),
  power: z.number().int().min(0).max(20).nullable(),
  health: z.number().int().min(0).max(20).nullable(),
  keywords: z.array(z.string().min(1)).default([]),
  text: z.string().max(600),
  flavor: z.string().max(400).nullable(),
  image: z.string().url(),
  portrait: z.string().url(),
  set: z.literal('First Edition: The Awakening'),
});

export type Card = z.infer<typeof cardSchema>;

export const CARDS: Card[] = z
  .array(cardSchema)
  .parse(rawCards)
  .sort((a, b) => a.number - b.number);

export const CARD_TYPES = ['Entity', 'Rite', 'Flash', 'Relic'] as const;
export const CARD_RARITIES = ['Common', 'Uncommon', 'Rare', 'Epic'] as const;

export const RARITY_TONE: Record<Card['rarity'], string> = {
  Common: '#8d8798',
  Uncommon: '#86c79a',
  Rare: '#8fb8ff',
  Epic: '#c79ae7',
};

export const FACTION_TONE: Record<Card['faction'], string> = Object.fromEntries(
  COVENANTS.map((covenant) => [covenant.name, covenant.tone])
) as Record<Card['faction'], string>;

export const FACTION_GLYPH: Record<Card['faction'], string> = {
  Solari: 'sun',
  Umbri: 'moon',
  Terra: 'leaf',
  Aether: 'star',
};

export function cardHref(card: Card): string {
  return `/cards/#card-${card.id}`;
}

export function cardCountLabel(): string {
  return `${CARDS.length} cards`;
}
