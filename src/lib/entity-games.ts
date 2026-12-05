import type { Card } from './cards';
import { GAME_BY_KEY } from '../data/games';

export interface GameAppearance {
  key: string;
  game: string;
  role: string;
  detail: string;
  href: string;
}

type FamilyKey = 'bulwark' | 'skirmisher' | 'breaker' | 'siphon';

interface FamilyText {
  tcg: string[];
  online: string[];
  crypts: string[];
  chronicles: string[];
  idle: string[];
}

const FAMILY: Record<FamilyKey, FamilyText> = {
  bulwark: {
    tcg: [
      'Play it on the turn you expect the swing, not the turn after; a bulwark bought late is only a stat line.',
      'Its value is measured in turns survived, so pair it with anything that rewards a board that holds.',
      'It does not win the damage race. It makes the damage race long enough for the rest of the deck to matter.',
    ],
    online: [
      'On the plate it patrols the shrine roads in a slow loop, shield up. Break the window behind it rather than through it.',
      'It holds a bridge encounter and refuses to be pulled. The reliable answer is a dash through, not a trade.',
      'It guards a Relic cache in the open, turning a simple pickup into a positioning problem.',
    ],
    crypts: [
      'the room seals until it falls, and its shield arc leaves only a narrow flank open.',
      'it anchors the room while the trash mobs circle, so clearing the adds first is the safer line.',
      'it stands between you and the exit and only moves when struck from behind.',
    ],
    chronicles: [
      'It takes the front row and converts blocked turns into stacking guard for the back line.',
      'It taunts on its first clock and eats the party\u2019s opening burst, which is exactly what the enemy wants.',
      'It is a slow CTB unit that becomes genuinely dangerous if the fight runs past four rotations.',
    ],
    idle: [
      'It anchors the front slot so the back line keeps its damage uptime through the offline window.',
      'It is the squad\u2019s damage sponge: low yield per hour, but it keeps the timer from resetting.',
      'It buys the squad two extra waves per session, which compounds across a night of idling.',
    ],
  },
  skirmisher: {
    tcg: [
      'It wants an empty lane and a reason to move; every turn it stays in one place, its cost gets worse.',
      'Trade it early or not at all - it is at its best before the opponent can set a blocker.',
      'It is a tempo card. Play it on curve and make the opponent answer it, not the other way around.',
    ],
    online: [
      'It circles the encounter at range and never commits to a straight line. Cut the corner, not the distance.',
      'It is a roamer, so the trick is to make it come to you: hold a corridor and let the pattern repeat.',
      'It appears on the high ledges and dives when the fight starts, punishing anyone who opens with a long cast.',
    ],
    crypts: [
      'it strafes the room in a fixed loop, and the safe damage window is when its dash is on cooldown.',
      'it flanks from the side doors after the first volley, so the corner is safer than the centre.',
      'it never stops moving, which makes it the room\u2019s timer as much as its threat.',
    ],
    chronicles: [
      'It sits high on the CTB clock and acts twice before the party\u2019s tank gets a turn.',
      'It opens with a repositioning skill and spends the rest of the fight avoiding the front row.',
      'Its evasion punishes single-target rotations; multi-hit skills are the intended answer.',
    ],
    idle: [
      'It takes the flank slot and adds burst to the first wave rather than steady damage across the night.',
      'Its dodge stat keeps the squad alive longer than its raw yield suggests.',
      'It is the squad\u2019s opener: front-loaded damage that shortens each session\u2019s ramp.',
    ],
  },
  breaker: {
    tcg: [
      'Point it at the biggest thing on the board and let the opponent spend resources moving out of the way.',
      'It is the deck\u2019s answer to a stalled board: one attack, one hole, everything else follows through it.',
      'Its damage is not the point; the fact that it cannot be chump-blocked efficiently is.',
    ],
    online: [
      'It is a World Boss add that ignores guard and walks straight at the healer. Interrupt the wind-up or lose the phase.',
      'It breaks formations - literally. The break window opens after its third slam, never before.',
      'It patrols the caldera rim and charges anything that stands still for more than two seconds.',
    ],
    crypts: [
      'it charges in a straight line and shatters the floor behind it, opening a shortcut if you survive the pass.',
      'it ignores cover, so the room\u2019s pillars are for you, not for it.',
      'it is the room\u2019s closer: slow, loud, and able to end a run in one connected hit.',
    ],
    chronicles: [
      'It is a heavy CTB unit with a long wind-up and a break that removes the party\u2019s guard for two turns.',
      'It targets the lowest-defence unit and does not respect the front row.',
      'Its charge attack lands on a fixed clock, so the fight is a countdown rather than a race.',
    ],
    idle: [
      'It is the squad\u2019s wave-clearer: high damage in the first thirty seconds, then a long cooldown.',
      'It shortens boss timers in the offline sim, at the cost of squad survivability.',
      'It is assigned to the break slot, where its one big hit matters more than sustained output.',
    ],
  },
  siphon: {
    tcg: [
      'It converts the opponent\u2019s board into your life total, so the longer the game goes the better it looks.',
      'Every trade it survives is a two-point swing; force trades it can win.',
      'It is a stabiliser, not a finisher. Play it when you are behind on life, not on board.',
    ],
    online: [
      'It drains the encounter\u2019s aura and heals itself, so bursting it down is the only clean answer.',
      'It is a roaming siphon that links to nearby Wild Echoes; kill the link source first.',
      'It feeds on the fallen, growing stronger the longer the fight runs. End it early or leave.',
    ],
    crypts: [
      'it drains health from every room it touches, so the fight gets harder the longer you take.',
      'it links to the crypt\u2019s memory well, healing as long as the well stands. Break the well first.',
      'it steals a portion of each hit and gives it back as armour, which makes burst better than chip damage.',
    ],
    chronicles: [
      'It drains MP on every turn and returns it to the enemy party, so long fights feed it.',
      'It is a sustain unit: low damage, but it undoes the party\u2019s chip damage every rotation.',
      'Its drain scales with the number of fallen allies, making it the last unit you want to leave standing.',
    ],
    idle: [
      'It returns a share of damage taken as squad healing, which quietly extends every offline run.',
      'It is the squad\u2019s sustain slot: lower yield, far fewer resets.',
      'It converts the squad\u2019s losses into recovery, so it pairs well with fragile high-yield units.',
    ],
  },
};

const ARCHETYPE_LABEL: Record<string, string> = {
  Guard: 'Bulwark',
  Shield: 'Bulwark',
  Spellshield: 'Spellward',
  Evasive: 'Skirmisher',
  Stealth: 'Stalker',
  Charge: 'Opener',
  Overwhelm: 'Breaker',
  Lethal: 'Executioner',
  Piercing: 'Lancer',
  Lifesteal: 'Siphon',
  Echo: 'Echo',
};

const KEYWORD_FAMILY: Record<string, FamilyKey> = {
  Guard: 'bulwark',
  Shield: 'bulwark',
  Spellshield: 'bulwark',
  Evasive: 'skirmisher',
  Stealth: 'skirmisher',
  Charge: 'skirmisher',
  Overwhelm: 'breaker',
  Lethal: 'breaker',
  Piercing: 'breaker',
  Lifesteal: 'siphon',
  Echo: 'siphon',
};

const FACTION_META: Record<
  Card['faction'],
  { zone: string; crypt: string; plate: string; discipline: string; garrison: string }
> = {
  Solari: {
    zone: 'the Sunward Roads',
    crypt: 'the Dawnvault',
    plate: 'the Helios Spire',
    discipline: 'Rites',
    garrison: 'Dawnforge garrison',
  },
  Umbri: {
    zone: 'the Duskveil undercity',
    crypt: 'the Graveglass Ossuary',
    plate: 'the Obsidian Veil',
    discipline: 'Extraction',
    garrison: 'Court of Graveglass',
  },
  Terra: {
    zone: 'the Rootdeep expanse',
    crypt: 'the Rootbound Barrow',
    plate: 'the Verdant Fault',
    discipline: 'Binding',
    garrison: 'Rootbound Conclave',
  },
  Aether: {
    zone: 'the Mirrorgate rings',
    crypt: 'the Mirrorgate Labyrinth',
    plate: 'the Chronos Ring',
    discipline: 'Weaving',
    garrison: 'Architects of Singularity',
  },
};

const pick = <T,>(values: T[], seed: number): T => values[seed % values.length];

function familyOf(card: Card): FamilyKey {
  for (const keyword of card.keywords) {
    const family = KEYWORD_FAMILY[keyword];
    if (family) return family;
  }
  if (card.cost >= 7) return 'breaker';
  if ((card.power ?? 0) >= (card.health ?? 0) + 2) return 'skirmisher';
  if ((card.health ?? 0) > (card.power ?? 0)) return 'bulwark';
  return 'siphon';
}

export function entityArchetype(card: Card): string {
  for (const keyword of card.keywords) {
    const label = ARCHETYPE_LABEL[keyword];
    if (label) return label;
  }
  if (card.cost >= 7) return 'Colossus';
  if (card.cost >= 4) return 'Line-holder';
  return 'Scout';
}

export function entitySummary(card: Card): string {
  const body =
    card.power !== null && card.health !== null ? `${card.power}/${card.health}` : 'variable';
  const keywords = card.keywords.length
    ? `carrying ${card.keywords.join(' and ')}`
    : 'with no printed keywords';
  return `${card.name} is a ${card.rarity} ${card.faction} Entity from First Edition: The Awakening - a ${card.cost}-cost ${entityArchetype(card).toLowerCase()} on a ${body} body, ${keywords}.`;
}

const chapterOf = (card: Card) => 1 + (card.number % 10);
const depthOf = (card: Card) => 1 + (card.number % 12);

export function gameAppearances(card: Card): GameAppearance[] {
  const family = familyOf(card);
  const text = FAMILY[family];
  const meta = FACTION_META[card.faction];
  const seed = card.number;
  const archetype = entityArchetype(card);

  const tcg = {
    key: 'tcg',
    game: 'GlimmerFall TCG',
    role: `${archetype} · ${card.rarity}`,
    detail: card.text
      ? `${card.text} ${pick(text.tcg, seed)}`
      : `Printed without rules text, it is a pure stat line. ${pick(text.tcg, seed)}`,
    href: '/cards/#card-' + card.id,
  };

  const online = {
    key: 'online',
    game: 'GlimmerFall Online',
    role: `Wild Echo · ${archetype}`,
    detail: `Remembered as a Wild Echo on ${meta.zone}, where it repeats the ${archetype.toLowerCase()} pattern it had in the set. ${pick(text.online, seed)} Break the window and it leaves a Relic memory keyed to ${meta.discipline}.`,
    href: GAME_BY_KEY.online.site,
  };

  const crypts = {
    key: 'crypts',
    game: 'GlimmerFall: Crypts',
    role: `Depth ${depthOf(card)} · ${archetype}`,
    detail: `A ${archetype.toLowerCase()} room encounter in ${meta.crypt}: ${pick(text.crypts, seed)} Clear the room for a Glimmer shard and a fragment of the Heart\u2019s recording.`,
    href: GAME_BY_KEY.crypts.site,
  };

  const chronicles = {
    key: 'chronicles',
    game: 'GlimmerFall Chronicles',
    role: `Chapter ${chapterOf(card)} · ${archetype}`,
    detail: `Fields on the ${card.faction} side of the charge-turn queue in Chapter ${chapterOf(card)}, alongside the ${meta.garrison}. ${pick(text.chronicles, seed)}`,
    href: GAME_BY_KEY.chronicles.site,
  };

  const idle = {
    key: 'idle',
    game: 'GlimmerFall Idle',
    role: `Squad slot · ${archetype}`,
    detail: `${pick(text.idle, seed)} Assigned to a ${card.faction} Node squad it adds ${Math.max(1, card.cost)} memory yield per offline hour.`,
    href: GAME_BY_KEY.idle.site,
  };

  const chapter = chapterOf(card);
  const manga = {
    key: 'manga',
    game: 'GlimmerFall Manga',
    role: `Chapter ${chapter} plate`,
    detail: `Part of the Chapter ${chapter} card plate and the First Edition lore archive; its portrait is one of the 151 Entity illustrations that accompany the Fractured Nexus arc.`,
    href: '/manga/#chapter-' + chapter,
  };

  return [tcg, online, crypts, chronicles, idle, manga];
}
