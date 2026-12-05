export interface Track {
  number: number;
  title: string;
  act: 'I. Dawn of the Shattered Sky' | 'II. Four Wounds' | 'III. The Long War' | 'IV. Awakening';
  seconds: number;
  motif: 'Solari' | 'Umbri' | 'Terra' | 'Aether' | 'Nexus';
  description: string;
}

export const OST = {
  title: 'GlimmerFall: Master Realm OST',
  subtitle: 'The complete 15-track orchestral score',
  format: '48 kHz / 24-bit orchestral recording',
  composer: 'The GlimmerFall Orchestra, conducted by A. Kestrel',
  release: 'December 5, 2026',
  description:
    'The Master Realm OST is the canonical score of the GlimmerFall universe: fifteen orchestral tracks, one per defining place or event of the Fractured Nexus, each built on a Covenant motif and combined for the first time in the title track.',
} as const;

export const TRACKS: Track[] = [
  {
    number: 1,
    title: 'Awakening of the Cosmos',
    act: 'I. Dawn of the Shattered Sky',
    seconds: 252,
    motif: 'Nexus',
    description:
      'The title theme. Opens on a single sustained note for the nine days of the Dimming, then breaks into the four Covenant motifs in succession.',
  },
  {
    number: 2,
    title: 'Starlight Sanctuary Haven',
    act: 'I. Dawn of the Shattered Sky',
    seconds: 228,
    motif: 'Nexus',
    description:
      'The Haven theme: four melodic lines in different keys, never resolving, played simultaneously.',
  },
  {
    number: 3,
    title: 'The Fourfold Oath',
    act: 'I. Dawn of the Shattered Sky',
    seconds: 302,
    motif: 'Nexus',
    description:
      'A ceremonial march that quotes each Covenant theme in turn, then discards all four for a single unison line.',
  },
  {
    number: 4,
    title: 'Sun Cathedral March',
    act: 'I. Dawn of the Shattered Sky',
    seconds: 266,
    motif: 'Solari',
    description:
      "Solari's brass-heavy processional. The Dawn Ledger is read aloud in the first eight bars by the choir.",
  },
  {
    number: 5,
    title: 'Whispers in the Obsidian Veil',
    act: 'II. Four Wounds',
    seconds: 295,
    motif: 'Umbri',
    description:
      "Umbri's theme for low strings and prepared piano. The nine judges' names are whispered in reverse.",
  },
  {
    number: 6,
    title: 'Rootdeep Lullaby',
    act: 'II. Four Wounds',
    seconds: 211,
    motif: 'Terra',
    description:
      'The shortest track on the album, recorded with living woodwinds grown in the Rootdeep Expanse.',
  },
  {
    number: 7,
    title: 'Mirrorgate Reverie',
    act: 'II. Four Wounds',
    seconds: 284,
    motif: 'Aether',
    description:
      'Eleven time-signature changes, one for each ring. The final change arrives without resolution.',
  },
  {
    number: 8,
    title: 'The Fractured Nexus',
    act: 'II. Four Wounds',
    seconds: 368,
    motif: 'Nexus',
    description:
      'The title track: all four motifs superimposed in a single eight-minute movement. The only track to use the full orchestra.',
  },
  {
    number: 9,
    title: 'Ember of the Dawnforge',
    act: 'III. The Long War',
    seconds: 237,
    motif: 'Solari',
    description:
      'A forge-rhythm percussion piece. Every strike is a promise being remade.',
  },
  {
    number: 10,
    title: 'Graveglass Waltz',
    act: 'III. The Long War',
    seconds: 259,
    motif: 'Umbri',
    description:
      'The only 3/4 certified as accurate by the Ninefold Court. Written for a single viol and a debt-bell.',
  },
  {
    number: 11,
    title: "Bramble Warden's Vigil",
    act: 'III. The Long War',
    seconds: 312,
    motif: 'Terra',
    description:
      'A slow growth passacaglia: the theme adds one instrument every ninety seconds and never removes one.',
  },
  {
    number: 12,
    title: 'Chronos Ring Ascendant',
    act: 'III. The Long War',
    seconds: 276,
    motif: 'Aether',
    description:
      'A brass fanfare built on a loop that shortens by one beat each repetition, ending mid-phrase.',
  },
  {
    number: 13,
    title: 'CrystalEcho',
    act: 'IV. Awakening',
    seconds: 224,
    motif: 'Nexus',
    description:
      'The Echo theme: a choral recording of the previous twelve tracks, played back at half speed.',
  },
  {
    number: 14,
    title: 'Caldera of the Granite Colossus',
    act: 'IV. Awakening',
    seconds: 328,
    motif: 'Terra',
    description:
      'The world boss theme. The percussion section is scored for actual stone, recorded in the World Boss Caldera.',
  },
  {
    number: 15,
    title: 'Awakening of the Cosmos (Reprise)',
    act: 'IV. Awakening',
    seconds: 375,
    motif: 'Nexus',
    description:
      'The finale. The four motifs finally resolve into one chord - which is, per the score, the same chord the album opened on.',
  },
];

export const TOTAL_SECONDS = TRACKS.reduce((total, track) => total + track.seconds, 0);

export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
}
