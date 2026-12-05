import { CARDS, type Card } from './cards';
import { COVENANTS } from './site';

export { entitySummary } from './entity-games';

/** Every Entity card in First Edition - 151 of the 322. */
export const ENTITIES: Card[] = CARDS.filter((card) => card.type === 'Entity');

export const ENTITY_COUNT = ENTITIES.length;

/** One high-cost Entity per Covenant for gallery sections. */
export const FEATURED_ENTITIES: Card[] = COVENANTS.map((covenant) => {
  const candidates = ENTITIES.filter((card) => card.faction === covenant.name).sort(
    (a, b) => b.cost - a.cost || (b.power ?? 0) - (a.power ?? 0)
  );
  return candidates[0];
}).filter((card): card is Card => Boolean(card));

export const ENTITY_RARITIES = ['Common', 'Uncommon', 'Rare', 'Epic'] as const;

export function entityHref(entity: Card): string {
  return `/entities/${entity.id}/`;
}

export function entityBody(entity: Card): string | null {
  return entity.power !== null && entity.health !== null
    ? `${entity.power}/${entity.health}`
    : null;
}

export function relatedEntities(entity: Card, limit = 4): Card[] {
  const pool = ENTITIES.filter((card) => card.id !== entity.id);
  const sameFaction = pool
    .filter((card) => card.faction === entity.faction)
    .sort(
      (a, b) =>
        Math.abs(a.cost - entity.cost) - Math.abs(b.cost - entity.cost) ||
        a.number - b.number
    );
  const sameKeyword = pool.filter(
    (card) =>
      card.faction !== entity.faction &&
      card.keywords.some((keyword) => entity.keywords.includes(keyword))
  );
  return [...sameFaction, ...sameKeyword].slice(0, limit);
}

export function neighbouringEntities(entity: Card): { previous: Card; next: Card } {
  const index = ENTITIES.findIndex((card) => card.id === entity.id);
  return {
    previous: ENTITIES[(index - 1 + ENTITIES.length) % ENTITIES.length],
    next: ENTITIES[(index + 1) % ENTITIES.length],
  };
}
