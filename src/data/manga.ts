export interface Chapter {
  number: number;
  title: string;
  logline: string;
  arc: string;
  pages: number;
  release: string;
  featuredCard: string;
}

export const MANGA = {
  title: 'The Fractured Nexus',
  studio: 'GlimmerFall Manga',
  site: 'manga.glimmerfall.online',
  synopsis:
    'Nine years after the Shattering, a Covenant-less Node-tender named Wren finds a fragment of the Crystal Heart that plays the future instead of the past. Four survivors - one from each plate - are drawn toward the Nexus Outpost Caldera, where the recording ends and the argument begins.',
  author: 'GlimmerFall Studios Story Team',
  art: 'Studio Hatake Art Unit',
  schedule: 'Weekly, beginning December 5, 2026',
} as const;

export const CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: 'The Sky That Broke',
    logline:
      'The Shattering, nine years on. Wren finds a Glimmer Node in the Undermarket that plays a recording of a city falling upward.',
    arc: 'Embers',
    pages: 24,
    release: 'December 5, 2026',
    featuredCard: 'Astral Beacon',
  },
  {
    number: 2,
    title: 'Four Shards, Four Wounds',
    logline:
      'The four Covenants are introduced through their capitals. Elowen is ordered to find the fragment; Corvin is ordered to collect it.',
    arc: 'Embers',
    pages: 24,
    release: 'December 12, 2026',
    featuredCard: 'Solari Spellblade',
  },
  {
    number: 3,
    title: 'The Girl Who Remembered Light',
    logline:
      'Wren is taken in by the Lantern Row boarding houses. The fragment plays a future conversation between her and Elowen that has not happened yet.',
    arc: 'Embers',
    pages: 24,
    release: 'December 19, 2026',
    featuredCard: 'Sunspire Acolyte',
  },
  {
    number: 4,
    title: "Duskveil's Debt",
    logline:
      "Corvin's chapter. The Court of Graveglass enters Wren's name in the Ledger, and Corvin must decide whether to collect.",
    arc: 'Debts',
    pages: 24,
    release: 'December 26, 2026',
    featuredCard: 'Void Leviathan',
  },
  {
    number: 5,
    title: 'Roots Beneath the Ruin',
    logline:
      'Marrow discovers that the Root Shard has grown through a recording of the Shattering - and that the recording is still growing.',
    arc: 'Debts',
    pages: 24,
    release: 'January 2, 2027',
    featuredCard: 'Tectonic Counter-Upheaval',
  },
  {
    number: 6,
    title: 'The Mirrorgate Opens',
    logline:
      'Sable-9 arrives. The Aether confirm that the fragment is not a prophecy but a replay - and that someone has been editing it.',
    arc: 'Debts',
    pages: 24,
    release: 'January 9, 2027',
    featuredCard: 'Phasewing Drake',
  },
  {
    number: 7,
    title: 'Graveglass Waltz',
    logline:
      'The four survivors meet in Duskveil. Their first fight is not against a Covenant but against a Wild Echo wearing all four of their faces.',
    arc: 'Convergence',
    pages: 24,
    release: 'January 16, 2027',
    featuredCard: 'Graveglass Oracle',
  },
  {
    number: 8,
    title: 'War of the Nexus Outpost',
    logline:
      'The Caldera ceasefire collapses. The four survivors choose sides and immediately regret it.',
    arc: 'Convergence',
    pages: 24,
    release: 'January 23, 2027',
    featuredCard: 'Tectonic Colossus',
  },
  {
    number: 9,
    title: 'Echo of the Heart',
    logline:
      'The last eleven hours begin to play in full. Wren learns what the Heart was recording when it broke: the four Covenants agreeing to break it.',
    arc: 'Convergence',
    pages: 24,
    release: 'January 30, 2027',
    featuredCard: 'Void Leviathan',
  },
  {
    number: 10,
    title: 'Awakening of the Cosmos',
    logline:
      'The four shards are aligned and the Caldera opens. The recording ends with Wren speaking a line from Chapter 1. The arc closes; the story does not.',
    arc: 'Convergence',
    pages: 48,
    release: 'February 6, 2027',
    featuredCard: 'Aether Leviathan',
  },
];

export const ARCS = ['Embers', 'Debts', 'Convergence'] as const;
