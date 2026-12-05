#!/usr/bin/env node
/**
 * Sync the canonical First Edition card list from the GlimmerFall Blob archive.
 *
 * The manifest is the single source of truth for all 322 cards: names, factions,
 * costs, rules text and the public framed-card / portrait art URLs. Running this
 * script regenerates src/data/cards.json, which the Astro build validates.
 *
 *   node scripts/sync-cards.mjs
 */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const MANIFEST_URL =
  'https://wqnuijtdmorxprhl.public.blob.vercel-storage.com/glimmerfall/manifest/awk_322_manifest.json';

const ELEMENT_BY_FACTION = {
  Solari: 'Solar Light',
  Umbri: 'Void',
  Terra: 'Verdant Root',
  Aether: 'Celestial Mist',
};

const SET_NAME = 'First Edition: The Awakening';

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const keywordsOf = (value) =>
  (value ?? '')
    .split(',')
    .map((keyword) => keyword.trim())
    .filter((keyword) => keyword && keyword.toLowerCase() !== 'none');

const response = await fetch(MANIFEST_URL);
if (!response.ok) {
  throw new Error(`Manifest fetch failed: ${response.status} ${response.statusText}`);
}

const manifest = await response.json();
if (!Array.isArray(manifest.cards) || manifest.cards.length !== 322) {
  throw new Error(`Expected 322 cards, received ${manifest.cards?.length ?? 0}`);
}

const seen = new Set();
const cards = manifest.cards
  .map((card) => {
    const element = ELEMENT_BY_FACTION[card.faction];
    if (!element) throw new Error(`Unknown faction for ${card.code}: ${card.faction}`);

    let id = slugify(card.name);
    if (seen.has(id)) id = `${id}-${String(card.collector_number).padStart(3, '0')}`;
    seen.add(id);

    return {
      id,
      number: card.collector_number,
      collectorNumber: `${String(card.collector_number).padStart(3, '0')}/322`,
      code: card.code,
      name: card.name,
      faction: card.faction,
      element,
      type: card.card_type,
      rarity: card.rarity,
      cost: card.cost,
      power: card.power,
      health: card.health,
      keywords: keywordsOf(card.keywords),
      text: card.description ?? '',
      flavor: card.lore || null,
      image: card.framed_card_url,
      portrait: card.portrait_art_url,
      set: SET_NAME,
    };
  })
  .sort((a, b) => a.number - b.number);

const target = path.resolve(process.cwd(), 'src/data/cards.json');
await writeFile(target, `${JSON.stringify(cards, null, 2)}\n`);

const factions = cards.reduce((counts, card) => {
  counts[card.faction] = (counts[card.faction] ?? 0) + 1;
  return counts;
}, {});

console.log(`Synced ${cards.length} cards from ${manifest.set_code} -> src/data/cards.json`);
console.log(factions);
