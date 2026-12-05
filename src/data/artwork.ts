const BLOB_ROOT =
  'https://wqnuijtdmorxprhl.public.blob.vercel-storage.com/glimmerfall';
const BLOB_BASE = `${BLOB_ROOT}/art`;

export const ARTWORK = {
  hero: {
    src: `${BLOB_BASE}/hero-nexus.jpg`,
    alt: 'The shattered Crystal Heart adrift above the four plates of the Fractured Nexus',
    credit: 'Codex Commission - Blob archive',
  },
  solari: {
    src: `${BLOB_BASE}/solari-sunspire.jpg`,
    alt: 'The gilded spires of Sunspire rising above a sea of dawn clouds',
    credit: 'Codex Commission - Blob archive',
  },
  umbri: {
    src: `${BLOB_BASE}/umbri-duskveil.jpg`,
    alt: 'The obsidian towers and violet lanterns of the Duskveil Undercity',
    credit: 'Codex Commission - Blob archive',
  },
  terra: {
    src: `${BLOB_BASE}/terra-rootdeep.jpg`,
    alt: 'Luminous roots winding through the cavern city of Rootdeep',
    credit: 'Codex Commission - Blob archive',
  },
  aether: {
    src: `${BLOB_BASE}/aether-mirrorgate.jpg`,
    alt: 'The mirrored rings of the Mirrorgate Spire adrift in celestial mist',
    credit: 'Codex Commission - Blob archive',
  },
  nexus: {
    src: `${BLOB_BASE}/fractured-nexus.jpg`,
    alt: 'Four floating tectonic plates orbiting the remains of the Crystal Heart',
    credit: 'Codex Commission - Blob archive',
  },
} as const;

/** Canon faction emblems. `icon` is the cut-out PNG for badges; `plate` is the square webp. */
export const FACTION_ART = {
  solari: {
    icon: `${BLOB_ROOT}/factions/solari_nobg.png`,
    plate: `${BLOB_ROOT}/factions/solari.webp`,
    alt: 'Solari covenant emblem - a winged solar shield',
  },
  umbri: {
    icon: `${BLOB_ROOT}/factions/umbri_nobg.png`,
    plate: `${BLOB_ROOT}/factions/umbri.webp`,
    alt: 'Umbri covenant emblem - a crescent moon behind a dagger',
  },
  terra: {
    icon: `${BLOB_ROOT}/factions/terra_nobg.png`,
    plate: `${BLOB_ROOT}/factions/terra.webp`,
    alt: 'Terra covenant emblem - a crystal mountain with roots',
  },
  aether: {
    icon: `${BLOB_ROOT}/factions/aether_nobg.png`,
    plate: `${BLOB_ROOT}/factions/aether.webp`,
    alt: 'Aether covenant emblem - a prismatic star within a triangle',
  },
} as const;

export type FactionKey = keyof typeof FACTION_ART;

export const BRAND = {
  logo: `${BLOB_ROOT}/logos/glimmerfall-logo-256.png`,
  logoLarge: `${BLOB_ROOT}/logos/glimmerfall-logo.png`,
  cardBack: `${BLOB_ROOT}/frames/cardback.webp`,
  heroBackdrop: `${BLOB_ROOT}/static/hero_bg-LEXvPiF25DW4GwYAIML7yqFaTveuiz.png`,
  manifest: `${BLOB_ROOT}/manifest/awk_322_manifest.json`,
} as const;

/** Physical product renders from the launch line. */
export const PRODUCTS = {
  boosterBox: `${BLOB_ROOT}/products/the_awakening_booster_box-OkNL5TcTMOZNqLnch2Dq2o7DIEz0WC.webp`,
  solarSingularity: `${BLOB_ROOT}/products/solar_singularity-7aoGGTo4BFyfxhFP79YrG2wMQy5vp9.png`,
  graveglassVeil: `${BLOB_ROOT}/products/the_graveglass_veil-WFyCmuLQzJpgJP9VzxGkZo9PQx7XdM.png`,
  gaiasLoop: `${BLOB_ROOT}/products/gaias_loop-LjnY7YErLHbKki6W6dqXrWdBR1Yz1Z.png`,
  fracturedContinuum: `${BLOB_ROOT}/products/fractured_continuum-Qd7bcnvGOrEk7bAAIn6DXmDedfjjMk.png`,
} as const;
