export interface GameEntry {
  key: string;
  title: string;
  short: string;
  genre: string;
  platform: string;
  status: string;
  site: string;
  stack: string;
  article: string;
  blurb: string;
  preview: string;
}

const BLOB = 'https://wqnuijtdmorxprhl.public.blob.vercel-storage.com/glimmerfall';
const NETWORK = 'https://crypts.glimmerfall.online/previews';

/**
 * The six playable and readable worlds of the seven-world GlimmerFall Universe Network,
 * alongside the Codex itself at wiki.glimmerfall.online.
 */
export const GAMES: GameEntry[] = [
  {
    key: 'online',
    title: 'GlimmerFall Online',
    short: 'Online',
    genre: '2D pixel action MMORPG',
    platform: 'Browser · desktop and mobile web',
    status: 'Open beta / launch',
    site: 'https://www.glimmerfall.online',
    stack: 'TypeScript',
    article: '/wiki/games/glimmerfall-online/',
    blurb:
      'Seven disciplines, Paragon 100, Relics and Echoes across the four plates of the Fractured Nexus.',
    preview: `${NETWORK}/mmorpg.webp`,
  },
  {
    key: 'tcg',
    title: 'GlimmerFall TCG',
    short: 'TCG',
    genre: 'Trading card game',
    platform: 'Tabletop · digital Arena',
    status: 'First Edition: The Awakening',
    site: 'https://www.glimmerfalltcg.com',
    stack: 'TypeScript',
    article: '/wiki/games/glimmerfall-tcg/',
    blurb:
      'The 322-card First Edition — 151 Entities, 82 Rites, 51 Flashes and 38 Relics across four Covenants.',
    preview: `${BLOB}/awk-cards/AWK_011_trim.webp`,
  },
  {
    key: 'manga',
    title: 'GlimmerFall Manga',
    short: 'Manga',
    genre: 'Serialised manga',
    platform: 'Web reader',
    status: 'Season 1 · Chapters 1-10',
    site: 'https://www.manga.glimmerfall.online',
    stack: 'TypeScript',
    article: '/manga/',
    blurb:
      'The Fractured Nexus — ten chapters following four survivors from each plate to the Nexus Outpost Caldera.',
    preview: 'https://uviycqegnbsx1wu2.public.blob.vercel-storage.com/manga/ch-01/001.jpg',
  },
  {
    key: 'idle',
    title: 'GlimmerFall Idle',
    short: 'Idle',
    genre: 'Idle RPG',
    platform: 'Browser · mobile web',
    status: 'Live companion',
    site: 'https://www.idle.glimmerfall.online',
    stack: 'TypeScript',
    article: '/wiki/games/glimmerfall-idle/',
    blurb:
      'Squad-based Node tending at level 99: assign Entities, bank memories offline and return to a fuller ledger.',
    preview: `${NETWORK}/idle.webp`,
  },
  {
    key: 'crypts',
    title: 'GlimmerFall: Crypts',
    short: 'Crypts',
    genre: 'Twin-stick roguelike',
    platform: 'Browser',
    status: 'Live in the network',
    site: 'https://www.crypts.glimmerfall.online',
    stack: 'Browser',
    article: '/wiki/games/glimmerfall-crypts/',
    blurb:
      'Run-based twin-stick delves into the crypts beneath the plates, where Entities guard the memories the Heart left behind.',
    preview: `${NETWORK}/crypts.webp`,
  },
  {
    key: 'chronicles',
    title: 'GlimmerFall Chronicles',
    short: 'Chronicles',
    genre: 'Turn-based JRPG',
    platform: 'Browser',
    status: 'CTB · Chapters 1-10',
    site: 'https://www.jrpg.glimmerfall.online',
    stack: 'TypeScript · Next.js',
    article: '/wiki/games/glimmerfall-chronicles/',
    blurb:
      'A Final-Fantasy-style charge-turn-battle RPG retelling the ten chapters of the Fractured Nexus.',
    preview: `${NETWORK}/jrpg.webp`,
  },
];

export const GAME_BY_KEY = Object.fromEntries(
  GAMES.map((game) => [game.key, game])
) as Record<string, GameEntry>;
