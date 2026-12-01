/**
 * The rest of the zoo: primates, small critters (rats!), the Americas, Asia and Australia.
 * Primates are knuckle-walking quadrupeds (long arms, short legs); kangaroos and wallabies are
 * bipeds that lean on a heavy tail.
 */
import type { SpeciesDef } from './species';

const PINK = '#d89890';

export const ZOO_SPECIES: Record<string, SpeciesDef> = {
  // ─────────────────────────────────────────────────── primates ──
  gorilla: {
    label: 'Gorilla', emoji: '🦍', category: 'primates',
    patch: {
      name: 'Harambe',
      body: { length: 0.62, chestDepth: 0.42, chestWidth: 0.28, rumpWidth: 0.2, waist: 0.9, belly: 0.25, shoulders: 1.4, haunch: 0.85, hump: 0.15 },
      legs: { front: 0.85, hind: 0.6, thickness: 0.11, stance: 'plantigrade', foot: 'paw', footSize: 1.2 },
      neck: { length: 0.16, thickness: 0.18, angle: 28 },
      head: { size: 0.16, muzzleLength: 0.06, muzzleWidth: 0.09, muzzleDepth: 0.08, muzzleTaper: 1, muzzleFlat: 0.8, muzzleSquare: 0.5, brow: 1.8, dome: 0.8, stop: 0.9, pitch: 18, cheeks: 1.1, noseSize: 1.2 },
      eyes: { size: 0.012, angle: 15, color: '#3a2216', lids: 0.4 },
      ears: { length: 0.035, width: 0.035, tip: 0, spread: 85, side: 1 },
      tail: { length: 0.02, thickness: 0.02, brush: 1, lift: -60, curl: 0 },
      coat: { base: '#2a2626', belly: '#3a3434', countershade: 0.2, pattern: 'solid', muzzle: '#1a1616', nose: '#141010', earInner: '#1a1616', jitter: 0.45 },
    },
  },
  chimpanzee: {
    label: 'Chimpanzee', emoji: '🐒', category: 'primates', base: 'gorilla',
    patch: {
      name: 'Bubbles', scale: 0.7,
      body: { shoulders: 1.15, hump: 0.05, chestDepth: 0.38 },
      head: { brow: 1.4, dome: 0.2, muzzleLength: 0.08, muzzleFlat: 0.6 },
      ears: { length: 0.06, width: 0.065 },
      coat: { base: '#1e1a18', belly: '#1e1a18', pattern: 'solid', muzzle: '#c8a890', earInner: '#c8a890' },
    },
  },
  orangutan: {
    label: 'Orangutan', emoji: '🦧', category: 'primates', base: 'gorilla',
    patch: {
      name: 'Clyde', scale: 0.72,
      body: { hump: 0.05, belly: 0.4 },
      legs: { front: 0.95, hind: 0.55, thickness: 0.09 },
      head: { cheeks: 2.1, headWidth: 1.4, brow: 1.2, muzzleLength: 0.07 },
      coat: { base: '#a04a1e', belly: '#a04a1e', pattern: 'solid', wool: 0.4, muzzle: '#5a3a2a', earInner: '#5a3a2a' },
    },
  },
  macaque: {
    label: 'Snow monkey', emoji: '🐒', category: 'primates',
    patch: {
      name: 'Onsen',
      body: { length: 0.3, chestDepth: 0.17, chestWidth: 0.08, rumpWidth: 0.08, waist: 0.9 },
      legs: { front: 0.3, hind: 0.32, thickness: 0.03, stance: 'plantigrade' },
      neck: { length: 0.06, thickness: 0.05, angle: 30 },
      head: { size: 0.05, muzzleLength: 0.035, muzzleWidth: 0.025, muzzleDepth: 0.025, muzzleTaper: 0.9, muzzleFlat: 0.5, brow: 1.3, pitch: 5 },
      eyes: { size: 0.007, angle: 15, color: '#3a2216' },
      ears: { length: 0.025, width: 0.025, tip: 0, spread: 85, side: 0.9 },
      tail: { length: 0.08, thickness: 0.02, lift: -40 },
      coat: { base: '#a8a090', belly: '#c8c0b0', countershade: 0.2, pattern: 'solid', wool: 0.4, muzzle: '#d87a70', nose: '#c0605a', earInner: '#d87a70' },
    },
  },
  baboon: {
    label: 'Baboon', emoji: '🐒', category: 'primates',
    patch: {
      name: 'Rafiki',
      body: { length: 0.45, chestDepth: 0.26, chestWidth: 0.12, rumpWidth: 0.11, waist: 0.85 },
      legs: { front: 0.45, hind: 0.42, thickness: 0.045, stance: 'plantigrade' },
      neck: { length: 0.08, thickness: 0.08, angle: 25, mane: 'ruff', maneSize: 0.7 },
      head: { size: 0.07, muzzleLength: 0.16, muzzleWidth: 0.04, muzzleDepth: 0.05, muzzleTaper: 0.9, muzzleSquare: 0.5, brow: 1.4, pitch: 25 },
      eyes: { size: 0.009, angle: 20, color: '#6a4a1a' },
      ears: { length: 0.025, width: 0.025, tip: 0, spread: 85, side: 0.9 },
      tail: { length: 0.4, thickness: 0.02, lift: -10, curl: -70 },
      coat: { base: '#8a7a5a', belly: '#9a8a6a', countershade: 0.2, pattern: 'solid', mane: '#9a8a6a', muzzle: '#3a2e2a', nose: '#2a2020', earInner: '#3a2e2a' },
    },
  },
  mandrill: {
    label: 'Mandrill', emoji: '🎨', category: 'primates', base: 'baboon',
    patch: {
      name: 'Rainbow',
      head: { muzzleBridge: 0.4, cheeks: 1.3 },
      tail: { length: 0.06 },
      coat: { base: '#5a5a4a', belly: '#e8dcc0', mane: '#c8a040', muzzle: '#3a5ad8', nose: '#d82020', earInner: '#3a2e2a' },
    },
  },
  capuchin: {
    label: 'Capuchin', emoji: '🐵', category: 'primates',
    patch: {
      name: 'Marcel',
      body: { length: 0.2, chestDepth: 0.1, chestWidth: 0.05, rumpWidth: 0.05, waist: 0.85 },
      legs: { front: 0.17, hind: 0.19, thickness: 0.018, stance: 'plantigrade' },
      neck: { length: 0.04, thickness: 0.03, angle: 35 },
      head: { size: 0.038, muzzleLength: 0.02, muzzleWidth: 0.018, muzzleDepth: 0.016, muzzleTaper: 0.9, muzzleFlat: 0.6, brow: 1.1, dome: 0.4, pitch: 0 },
      eyes: { size: 0.0065, angle: 15, color: '#3a2216' },
      ears: { length: 0.02, width: 0.02, tip: 0, spread: 85, side: 0.9 },
      tail: { length: 0.45, thickness: 0.014, lift: 0, curl: 100 },
      coat: { base: '#2a2420', belly: '#e8d8b8', countershade: 0.25, pattern: 'solid', muzzle: '#e8c8a8', earInner: '#e8c8a8' },
    },
  },
  spidermonkey: {
    label: 'Spider monkey', emoji: '🕷️', category: 'primates', base: 'capuchin',
    patch: {
      name: 'Longshanks',
      body: { length: 0.26, chestDepth: 0.12 },
      legs: { front: 0.4, hind: 0.38, thickness: 0.018 },
      tail: { length: 0.7, lift: 30, curl: 130 },
      coat: { base: '#2a2420', belly: '#3a302a', muzzle: '#c8a080' },
    },
  },
  howler: {
    label: 'Howler monkey', emoji: '📢', category: 'primates', base: 'spidermonkey',
    patch: {
      name: 'Loudmouth',
      head: { cheeks: 1.7, muzzleLength: 0.03 },
      coat: { base: '#7a3a1a', belly: '#6a3216', muzzle: '#2a2020' },
    },
  },
  lemur: {
    label: 'Ring-tailed lemur', emoji: '🐒', category: 'primates',
    patch: {
      name: 'Julien',
      body: { length: 0.22, chestDepth: 0.11, chestWidth: 0.05, rumpWidth: 0.055, waist: 0.85, haunch: 1.2 },
      legs: { front: 0.18, hind: 0.22, thickness: 0.017, stance: 'plantigrade' },
      neck: { length: 0.05, thickness: 0.032, angle: 35 },
      head: { size: 0.034, muzzleLength: 0.05, muzzleWidth: 0.014, muzzleDepth: 0.016, muzzleTaper: 0.6, pitch: 5 },
      eyes: { size: 0.008, angle: 25, color: '#f0a020' },
      ears: { length: 0.035, width: 0.03, tip: 0.4, spread: 45, side: 0.6 },
      tail: { length: 0.55, thickness: 0.022, brush: 1.2, lift: 40, curl: 60 },
      coat: { base: '#9a9590', belly: '#f2efea', countershade: 0.4, pattern: 'solid', muzzle: '#f2efea', eyePatch: '#1a1818', nose: '#1a1818', tail: '#ececea', tailTip: '#1a1818' },
    },
  },
  proboscis: {
    label: 'Proboscis monkey', emoji: '👃', category: 'primates', base: 'macaque',
    patch: {
      name: 'Schnozz', scale: 1.3,
      body: { belly: 0.6 },
      head: { muzzleLength: 0.05, muzzleBulb: 1, muzzleDrop: 0.9, noseSize: 2.2, nose: 'broad' },
      tail: { length: 0.3, lift: -70 },
      coat: { base: '#c07a40', belly: '#e8d8c0', wool: 0, muzzle: '#e8a888', nose: '#e8a888', socks: 0.5, sockColor: '#c8c0b0' },
    },
  },

  // ─────────────────────────────────────────────────── critters ──
  rat: {
    label: 'Rat', emoji: '🐀', category: 'critters',
    patch: {
      name: 'Remy',
      body: { length: 0.12, chestDepth: 0.06, chestWidth: 0.035, rumpWidth: 0.04, waist: 0.95, haunch: 1.2, arch: 0.035 },
      legs: { front: 0.045, hind: 0.055, thickness: 0.009, stance: 'plantigrade' },
      neck: { length: 0.03, thickness: 0.025, angle: 25 },
      head: { size: 0.025, muzzleLength: 0.035, muzzleWidth: 0.013, muzzleDepth: 0.015, muzzleTaper: 0.5, pitch: 10 },
      eyes: { size: 0.0042, angle: 55, color: '#100c0a' },
      ears: { length: 0.02, width: 0.02, tip: 0, spread: 50, side: 0.5 },
      tail: { length: 0.18, thickness: 0.008, brush: 0.6, lift: -20, curl: 20 },
      coat: { base: '#6a5e52', belly: '#a89c8c', countershade: 0.4, pattern: 'solid', nose: PINK, earInner: PINK, tail: '#c8a098', muzzle: '' },
    },
  },
  mouse: {
    label: 'Mouse', emoji: '🐁', category: 'critters', base: 'rat',
    patch: {
      name: 'Pip', scale: 0.55,
      head: { size: 0.028, muzzleLength: 0.03 },
      eyes: { size: 0.005 },
      ears: { length: 0.028, width: 0.027 },
      coat: { base: '#8a7e70', belly: '#d8d0c4' },
    },
  },
  hamster: {
    label: 'Hamster', emoji: '🐹', category: 'critters', base: 'rat',
    patch: {
      name: 'Nibbles', scale: 0.8,
      body: { length: 0.08, chestDepth: 0.07, chestWidth: 0.045, rumpWidth: 0.05, waist: 1.15, arch: 0.02 },
      legs: { front: 0.035, hind: 0.038 },
      head: { size: 0.03, muzzleLength: 0.015, cheeks: 1.8, muzzleFlat: 0.4 },
      ears: { length: 0.014, width: 0.016 },
      tail: { length: 0.01, thickness: 0.006 },
      coat: { base: '#d89a52', belly: '#f6eee2', countershade: 0.55, tail: '' },
    },
  },
  guineapig: {
    label: 'Guinea pig', emoji: '🐹', category: 'critters', base: 'rat',
    patch: {
      name: 'Squeak', scale: 1.4,
      body: { length: 0.11, chestDepth: 0.075, chestWidth: 0.05, rumpWidth: 0.055, waist: 1.1, arch: 0.01 },
      legs: { front: 0.035, hind: 0.035 },
      head: { size: 0.03, muzzleLength: 0.022, muzzleFlat: 0.5, cheeks: 1.3 },
      ears: { length: 0.014, width: 0.018, droop: 0.4 },
      tail: { length: 0.005, thickness: 0.005 },
      coat: { base: '#f2ece2', belly: '#f2ece2', pattern: 'patches', patternColor: '#a0582e', patternAmount: 0.5, tail: '' },
    },
  },
  rabbit: {
    label: 'Lop rabbit', emoji: '🐰', category: 'critters', base: 'hare',
    patch: {
      name: 'Thumper', scale: 0.75,
      body: { chestDepth: 0.18, waist: 1.0 },
      legs: { front: 0.15, hind: 0.2 },
      head: { cheeks: 1.3 },
      ears: { length: 0.12, width: 0.06, droop: 0.95, spread: 70, side: 0.7 },
      coat: { base: '#f2ece2', belly: '#f2ece2', pattern: 'patches', patternColor: '#6a5040', patternAmount: 0.35, earTip: '', tail: '#f2ece2', nose: PINK },
    },
  },
  chinchilla: {
    label: 'Chinchilla', emoji: '🐭', category: 'critters', base: 'rat',
    patch: {
      name: 'Dusty', scale: 1.5,
      body: { chestDepth: 0.075, waist: 1.1 },
      head: { size: 0.03, muzzleLength: 0.022, cheeks: 1.3 },
      ears: { length: 0.03, width: 0.03 },
      tail: { length: 0.1, thickness: 0.014, brush: 2, lift: 30, curl: 80 },
      coat: { base: '#a8a8a8', belly: '#f2f0ec', countershade: 0.4, wool: 0.4, tail: '#8a8a8a' },
    },
  },
  ferret: {
    label: 'Ferret', emoji: '🦦', category: 'critters', base: 'marten',
    patch: {
      name: 'Bandit', scale: 0.9,
      body: { length: 0.32 },
      tail: { brush: 1.2 },
      coat: { base: '#e8dcc4', belly: '#d8c8a8', countershade: 0.2, pattern: 'points', patternColor: '#4a3a2a', patternAmount: 0.4, eyePatch: '#4a3a2a', muzzle: '#f6f0e6', earInner: PINK, nose: PINK },
    },
  },
  porcupine: {
    label: 'Porcupine', emoji: '🦔', category: 'critters',
    patch: {
      name: 'Pokey',
      body: { length: 0.4, chestDepth: 0.22, chestWidth: 0.15, rumpWidth: 0.17, waist: 1.1, arch: 0.08, spines: 0.08, spineCount: 30 },
      legs: { front: 0.13, hind: 0.14, thickness: 0.035, stance: 'plantigrade' },
      neck: { length: 0.05, thickness: 0.09, angle: 25 },
      head: { size: 0.055, muzzleLength: 0.04, muzzleWidth: 0.028, muzzleDepth: 0.03, muzzleTaper: 0.8, muzzleFlat: 0.4, pitch: 8 },
      eyes: { size: 0.006, angle: 45, color: '#100c0a' },
      ears: { length: 0.015, width: 0.02, tip: 0, spread: 70, side: 0.7 },
      tail: { length: 0.12, thickness: 0.04, brush: 1.3, lift: -30 },
      coat: { base: '#3a302a', belly: '#4a3e34', countershade: 0.2, pattern: 'spots', patternColor: '#e8e0d0', patternAmount: 0.3, patternScale: 0.3, spine: '#f2ece2', wool: 0.5, jitter: 0.6 },
    },
  },
  molerat: {
    label: 'Naked mole-rat', emoji: '🥔', category: 'critters', base: 'rat',
    patch: {
      name: 'Rufus',
      body: { length: 0.1, chestDepth: 0.05, waist: 1.0 },
      legs: { front: 0.035, hind: 0.038 },
      head: { size: 0.024, muzzleLength: 0.025, muzzleFlat: 0.5, teeth: 0.6, teethCount: 1 },
      eyes: { size: 0.0022 },
      ears: { length: 0.004, width: 0.006 },
      tail: { length: 0.04, thickness: 0.006 },
      coat: { base: '#e8a8a0', belly: '#f0b8b0', countershade: 0.3, pattern: 'solid', horn: '#f2e8c8', jitter: 0.7 },
    },
  },
  mole: {
    label: 'Mole', emoji: '⛏️', category: 'critters', base: 'rat',
    patch: {
      name: 'Digby',
      body: { length: 0.11, chestDepth: 0.055, chestWidth: 0.04, rumpWidth: 0.035, waist: 1.05 },
      legs: { front: 0.03, hind: 0.032, thickness: 0.012, footSize: 1.8 },
      head: { size: 0.022, muzzleLength: 0.035, muzzleTaper: 0.4 },
      eyes: { size: 0.0015 },
      ears: { length: 0.003, width: 0.004 },
      tail: { length: 0.025, thickness: 0.006 },
      coat: { base: '#2a2628', belly: '#2a2628', countershade: 0, nose: PINK, tail: PINK, sockColor: PINK, socks: 0.4 },
    },
  },
  chipmunk: {
    label: 'Chipmunk', emoji: '🐿️', category: 'critters', base: 'squirrel',
    patch: {
      name: 'Chip', scale: 0.8,
      head: { cheeks: 1.4 },
      ears: { tip: 0.2 },
      tail: { brush: 1.6, lift: 70, curl: 40 },
      coat: { base: '#a86a3a', belly: '#f2ece2', pattern: 'saddle', patternColor: '#4a3020', patternAmount: 0.3, earInner: '#a86a3a' },
    },
  },

  // ──────────────────────────────────────────────────── Americas ──
  jaguar: {
    label: 'Jaguar', emoji: '🐆', category: 'americas', base: 'leopard',
    patch: {
      name: 'Onça', scale: 1.15,
      body: { chestDepth: 0.38, chestWidth: 0.16, shoulders: 1.2 },
      legs: { front: 0.5, hind: 0.54, thickness: 0.068 },
      head: { size: 0.115, cheeks: 1.35, muzzleWidth: 0.062 },
      tail: { length: 0.6 },
      coat: { base: '#d89a4a', belly: '#f2e6cc', patternScale: 1.1, patternAmount: 0.6 },
    },
  },
  cougar: {
    label: 'Cougar', emoji: '🐈', category: 'americas', base: 'lion',
    patch: {
      name: 'Puma', scale: 0.85,
      neck: { mane: 'none', thickness: 0.12 },
      head: { size: 0.11, muzzleSquare: 0.5 },
      tail: { tuft: 0, brush: 1.2 },
      coat: { base: '#b8875a', belly: '#efe2cc', countershade: 0.5, mane: '', muzzle: '#f6efe2', tailTip: '#3a2a1e', earTip: '#3a2a1e' },
    },
  },
  blackbear: {
    label: 'Black bear', emoji: '🐻', category: 'americas', base: 'bear',
    patch: {
      name: 'Smokey', scale: 0.85,
      body: { hump: 0.2 },
      head: { muzzleSquare: 0.4, muzzleFlat: 0.3 },
      ears: { length: 0.075, width: 0.06, tip: 0.2 },
      coat: { base: '#1e1a1a', belly: '#1e1a1a', muzzle: '#b0886a', earInner: '#1e1a1a' },
    },
  },
  grizzly: {
    label: 'Grizzly', emoji: '🐻', category: 'americas', base: 'bear',
    patch: {
      name: 'Ben', scale: 1.15,
      body: { hump: 0.95, shoulders: 1.45 },
      head: { muzzleBridge: -0.3 },
      coat: { base: '#7a5638', belly: '#5e4028', mane: '#a88a68', jitter: 0.6 },
    },
  },
  raccoon: {
    label: 'Raccoon', emoji: '🦝', category: 'americas',
    patch: {
      name: 'Rocket',
      body: { length: 0.3, chestDepth: 0.18, chestWidth: 0.09, rumpWidth: 0.1, waist: 0.95, arch: 0.05, haunch: 1.15 },
      legs: { front: 0.15, hind: 0.18, thickness: 0.022, stance: 'plantigrade' },
      neck: { length: 0.06, thickness: 0.06, angle: 25 },
      head: { size: 0.05, muzzleLength: 0.045, muzzleWidth: 0.02, muzzleDepth: 0.02, muzzleTaper: 0.55, pitch: 8, cheeks: 1.4 },
      eyes: { size: 0.007, angle: 30, color: '#100c0a' },
      ears: { length: 0.035, width: 0.035, tip: 0.3, spread: 35, side: 0.5 },
      tail: { length: 0.25, thickness: 0.035, brush: 1.4, lift: -30, curl: 0 },
      coat: { base: '#8a8580', belly: '#a8a49e', countershade: 0.3, pattern: 'solid', muzzle: '#f2f0ea', eyePatch: '#1a1818', earTip: '#f2f0ea', tail: '#6a6460', tailTip: '#1a1818', socks: 0.4, sockColor: '#3a3634' },
    },
  },
  skunk: {
    label: 'Skunk', emoji: '🦨', category: 'americas',
    patch: {
      name: 'Pepé',
      body: { length: 0.26, chestDepth: 0.15, chestWidth: 0.08, rumpWidth: 0.09, waist: 1.0, arch: 0.06 },
      legs: { front: 0.1, hind: 0.11, thickness: 0.02, stance: 'plantigrade' },
      neck: { length: 0.05, thickness: 0.05, angle: 25 },
      head: { size: 0.045, muzzleLength: 0.04, muzzleWidth: 0.018, muzzleDepth: 0.018, muzzleTaper: 0.55, pitch: 8 },
      eyes: { size: 0.006, angle: 35, color: '#100c0a' },
      ears: { length: 0.018, width: 0.022, tip: 0, spread: 50, side: 0.6 },
      tail: { length: 0.3, thickness: 0.04, brush: 2.2, lift: 60, curl: 50 },
      coat: { base: '#141212', belly: '#141212', countershade: 0, pattern: 'saddle', patternColor: '#f6f4ee', patternAmount: 0.3, tail: '#141212', tailTip: '#f6f4ee', blaze: true },
    },
  },
  coyote: {
    label: 'Coyote', emoji: '🐺', category: 'americas', base: 'wolf',
    patch: {
      name: 'Wile E.', scale: 0.78,
      head: { muzzleLength: 0.13, muzzleTaper: 0.6 },
      ears: { length: 0.11, width: 0.065 },
      coat: { base: '#a88a64', belly: '#efe6d6', patternColor: '#6a5a48', tailTip: '#2a2420' },
    },
  },
  bighorn: {
    label: 'Bighorn sheep', emoji: '🐏', category: 'americas', base: 'goat',
    patch: {
      name: 'Ramsey',
      body: { length: 0.72, chestDepth: 0.44, chestWidth: 0.18, rumpWidth: 0.17, belly: 0.1 },
      legs: { front: 0.52, hind: 0.55, thickness: 0.045 },
      neck: { thickness: 0.11, angle: 38 },
      head: { size: 0.09, muzzleBridge: 0.3 },
      ears: { droop: 0, spread: 60 },
      horns: { kind: 'ram', length: 0.75, thickness: 0.06 },
      tail: { length: 0.08, lift: -60 },
      coat: { base: '#8a6a4a', belly: '#f2ece2', countershade: 0.25, pattern: 'solid', muzzle: '#e8dcc8', horn: '#a8946a', tailTip: '#f2ece2' },
    },
  },
  pronghorn: {
    label: 'Pronghorn', emoji: '🦌', category: 'americas', base: 'impala',
    patch: {
      name: 'Zoom',
      body: { chestDepth: 0.36 },
      horns: { kind: 'lyre', length: 0.28, thickness: 0.025 },
      coat: { base: '#c8884a', belly: '#f6f2ea', countershade: 0.55, pattern: 'solid', horn: '#1e1a18', muzzle: '#2a2420', earTip: '' },
    },
  },
  opossum: {
    label: 'Opossum', emoji: '🐀', category: 'americas', base: 'rat',
    patch: {
      name: 'Possum', scale: 2.6,
      head: { muzzleLength: 0.04, muzzleTaper: 0.45 },
      ears: { length: 0.02, width: 0.02 },
      tail: { length: 0.15, thickness: 0.01, curl: 60 },
      coat: { base: '#b8b4ac', belly: '#d8d4cc', muzzle: '#f2f0ea', earInner: '#1a1818', tail: PINK, socks: 0.5, sockColor: '#2a2626', nose: PINK },
    },
  },
  armadillo: {
    label: 'Armadillo', emoji: '🛡️', category: 'americas',
    patch: {
      name: 'Dillo',
      body: { length: 0.3, chestDepth: 0.16, chestWidth: 0.1, rumpWidth: 0.11, waist: 1.05, arch: 0.08, sharp: 0.4 },
      legs: { front: 0.08, hind: 0.09, thickness: 0.02, stance: 'plantigrade' },
      neck: { length: 0.04, thickness: 0.05, angle: 20 },
      head: { size: 0.035, muzzleLength: 0.07, muzzleWidth: 0.015, muzzleDepth: 0.018, muzzleTaper: 0.5, pitch: 25 },
      eyes: { size: 0.004, angle: 55, color: '#100c0a' },
      ears: { length: 0.03, width: 0.02, tip: 0.5, spread: 30, side: 0.4 },
      tail: { length: 0.22, thickness: 0.03, brush: 0.7, lift: -30 },
      coat: { base: '#a89480', belly: '#d8c4b0', countershade: 0.3, pattern: 'scales', patternColor: '#6a5848', patternAmount: 0.6, patternScale: 0.5, jitter: 0.6 },
    },
  },
  anteater: {
    label: 'Giant anteater', emoji: '🐜', category: 'americas',
    patch: {
      name: 'Hoover',
      body: { length: 0.75, chestDepth: 0.4, chestWidth: 0.15, rumpWidth: 0.15, waist: 0.95, shoulders: 1.1 },
      legs: { front: 0.4, hind: 0.42, thickness: 0.055, stance: 'plantigrade', footSize: 1.2 },
      neck: { length: 0.25, thickness: 0.12, angle: 10, mane: 'crest', maneSize: 0.6 },
      head: { size: 0.05, muzzleLength: 0.36, muzzleWidth: 0.022, muzzleDepth: 0.026, muzzleTaper: 0.45, pitch: 25, nose: 'pad', noseSize: 0.5 },
      eyes: { size: 0.006, angle: 55, color: '#100c0a' },
      ears: { length: 0.03, width: 0.03, tip: 0, spread: 40, side: 0.5 },
      tail: { length: 0.75, thickness: 0.05, brush: 2.4, lift: -40, curl: 0 },
      coat: { base: '#6a5a4a', belly: '#4a3e32', countershade: 0.2, pattern: 'split', patternColor: '#1a1616', patternAmount: 0.1, socks: 0.6, sockColor: '#e8e0d0', mane: '#3a3028' },
    },
  },
  sloth: {
    label: 'Sloth', emoji: '🦥', category: 'americas',
    patch: {
      name: 'Flash',
      body: { length: 0.3, chestDepth: 0.2, chestWidth: 0.11, rumpWidth: 0.1, waist: 0.95 },
      legs: { front: 0.3, hind: 0.24, thickness: 0.025, stance: 'plantigrade', footSize: 1.3 },
      neck: { length: 0.08, thickness: 0.06, angle: 25 },
      head: { size: 0.05, muzzleLength: 0.02, muzzleWidth: 0.022, muzzleDepth: 0.02, muzzleTaper: 0.9, muzzleFlat: 0.6, pitch: 5 },
      eyes: { size: 0.006, angle: 25, color: '#100c0a', lids: 0.7 },
      ears: { length: 0.005, width: 0.006 },
      tail: { length: 0.02 },
      coat: { base: '#8a7a64', belly: '#9a8a74', countershade: 0.2, pattern: 'solid', wool: 0.5, muzzle: '#e8dcc4', eyePatch: '#3a2e24', jitter: 0.5 },
    },
  },
  capybara: {
    label: 'Capybara', emoji: '🧘', category: 'americas',
    patch: {
      name: 'Okay',
      body: { length: 0.55, chestDepth: 0.32, chestWidth: 0.17, rumpWidth: 0.18, waist: 1.08, arch: 0.04 },
      legs: { front: 0.24, hind: 0.27, thickness: 0.045, stance: 'unguligrade', foot: 'paw', footSize: 1.1 },
      neck: { length: 0.08, thickness: 0.13, angle: 15 },
      head: { size: 0.08, muzzleLength: 0.13, muzzleWidth: 0.055, muzzleDepth: 0.075, muzzleTaper: 1.0, muzzleSquare: 0.8, muzzleFlat: 0.6, pitch: 15, nose: 'broad', noseSize: 0.8 },
      eyes: { size: 0.009, angle: 60, color: '#1d1410', lids: 0.55 },
      ears: { length: 0.025, width: 0.025, tip: 0, spread: 40, side: 0.4 },
      tail: { length: 0.01 },
      coat: { base: '#8a6440', belly: '#9a7450', countershade: 0.2, pattern: 'solid', jitter: 0.5 },
    },
  },
  tapir: {
    label: 'Tapir', emoji: '🐽', category: 'americas',
    patch: {
      name: 'Snork',
      body: { length: 0.95, chestDepth: 0.55, chestWidth: 0.22, rumpWidth: 0.24, waist: 1.0, arch: 0.08, haunch: 1.15 },
      legs: { front: 0.5, hind: 0.52, thickness: 0.06, stance: 'unguligrade', foot: 'paw', footSize: 1.1 },
      neck: { length: 0.18, thickness: 0.17, angle: 12, mane: 'crest', maneSize: 0.4 },
      head: { size: 0.12, muzzleLength: 0.18, muzzleWidth: 0.055, muzzleDepth: 0.06, muzzleTaper: 0.7, pitch: 30, trunk: 0.12 },
      eyes: { size: 0.012, angle: 60, color: '#1d1410' },
      ears: { length: 0.06, width: 0.05, tip: 0.2, spread: 40, side: 0.5 },
      tail: { length: 0.05 },
      coat: { base: '#3a3230', belly: '#3a3230', countershade: 0, pattern: 'solid', earTip: '#e8e0d4', nose: '#2a2222', jitter: 0.5 },
    },
  },
  alpaca: {
    label: 'Alpaca', emoji: '🦙', category: 'americas', base: 'llama',
    patch: {
      name: 'Fluffernutter', scale: 0.8,
      head: { cheeks: 1.3, muzzleLength: 0.1 },
      ears: { length: 0.11 },
      coat: { base: '#e8d4b4', belly: '#e8d4b4', pattern: 'solid', wool: 1 },
    },
  },
  alligator: {
    label: 'Alligator', emoji: '🐊', category: 'americas', base: 'crocodile',
    patch: {
      name: 'Gator',
      head: { muzzleWidth: 0.14, muzzleTaper: 0.9, muzzleFlat: 0.4 },
      coat: { base: '#2e3324', belly: '#c8c4a0', patternColor: '#1a1e14' },
    },
  },
  condor: {
    label: 'Andean condor', emoji: '🦅', category: 'americas', base: 'eagle',
    patch: {
      name: 'Kuntur', scale: 1.25,
      neck: { length: 0.1, mane: 'ruff', maneSize: 0.4 },
      head: { beakHook: 0.8, crest: 0.4 },
      wings: { span: 1.4 },
      coat: { base: '#1a1818', belly: '#1a1818', pattern: 'solid', patternAmount: 0, wing: '#1a1818', tail: '#1a1818', muzzle: '#c87a6a', crest: '#8a4a40', mane: '#f2f0ea', beak: '#c8b8a0' },
    },
  },

  // ─────────────────────────────────────────────────────── Asia ──
  redpanda: {
    label: 'Red panda', emoji: '🦊', category: 'asia',
    patch: {
      name: 'Mei',
      body: { length: 0.32, chestDepth: 0.17, chestWidth: 0.09, rumpWidth: 0.09, waist: 0.95, arch: 0.04 },
      legs: { front: 0.16, hind: 0.18, thickness: 0.025, stance: 'plantigrade' },
      neck: { length: 0.06, thickness: 0.06, angle: 25 },
      head: { size: 0.055, muzzleLength: 0.035, muzzleWidth: 0.02, muzzleDepth: 0.02, muzzleTaper: 0.65, pitch: 5, cheeks: 1.5 },
      eyes: { size: 0.008, angle: 30, color: '#100c0a' },
      ears: { length: 0.04, width: 0.04, tip: 0.3, spread: 40, side: 0.55 },
      tail: { length: 0.38, thickness: 0.04, brush: 1.5, lift: -25, curl: 10 },
      coat: { base: '#c04a1e', belly: '#2a1e18', countershade: 0.4, pattern: 'solid', muzzle: '#f6f0e6', earInner: '#f6f0e6', earTip: '#f6f0e6', socks: 0.7, sockColor: '#2a1e18', tail: '#c8622e' },
    },
  },
  indianelephant: {
    label: 'Asian elephant', emoji: '🐘', category: 'asia', base: 'elephant',
    patch: {
      name: 'Raja', scale: 0.85,
      body: { arch: 0.12 },
      head: { dome: 0.7, stop: 0.6, tusks: 0.5 },
      ears: { length: 0.42, width: 0.4 },
      coat: { base: '#6a6460', earInner: '#c89a8a' },
    },
  },
  indianrhino: {
    label: 'Indian rhino', emoji: '🦏', category: 'asia', base: 'rhino',
    patch: {
      name: 'Armour',
      body: { sharp: 0.3 },
      horns: { length: 0.3, thickness: 0.08 },
      coat: { base: '#7a706a', pattern: 'scales', patternColor: '#5a524c', patternAmount: 0.35, patternScale: 1.4 },
    },
  },
  waterbuffalo: {
    label: 'Water buffalo', emoji: '🐃', category: 'asia', base: 'cow',
    patch: {
      name: 'Kerbau',
      body: { belly: 0.3 },
      legs: { front: 0.72, hind: 0.76 },
      head: { pitch: 35 },
      horns: { kind: 'goat', length: 0.75, thickness: 0.07 },
      coat: { base: '#3a3634', belly: '#3a3634', pattern: 'solid', nose: '#2a2624', horn: '#3a3430', tailTip: '#2a2624', earInner: '#5a504c' },
    },
  },
  sunbear: {
    label: 'Sun bear', emoji: '🐻', category: 'asia', base: 'bear',
    patch: {
      name: 'Honey', scale: 0.6,
      head: { muzzleLength: 0.09 },
      ears: { length: 0.04 },
      coat: { base: '#1e1a1a', belly: '#1e1a1a', muzzle: '#d8a860', blaze: false, eyePatch: '' },
    },
  },
  malayantapir: {
    label: 'Malayan tapir', emoji: '🐼', category: 'asia', base: 'tapir',
    patch: {
      name: 'Oreo',
      coat: { base: '#1e1a1a', belly: '#1e1a1a', pattern: 'saddle', patternColor: '#f2f0ea', patternAmount: 0.35 },
    },
  },
  pangolin: {
    label: 'Pangolin', emoji: '🌰', category: 'asia',
    patch: {
      name: 'Artichoke',
      body: { length: 0.35, chestDepth: 0.18, chestWidth: 0.1, rumpWidth: 0.11, waist: 1.0, arch: 0.1, spines: 0.015, spineCount: 30, sharp: 0.3 },
      legs: { front: 0.1, hind: 0.12, thickness: 0.022, stance: 'plantigrade', footSize: 1.3 },
      neck: { length: 0.05, thickness: 0.05, angle: 15 },
      head: { size: 0.03, muzzleLength: 0.06, muzzleWidth: 0.014, muzzleDepth: 0.016, muzzleTaper: 0.5, pitch: 20 },
      eyes: { size: 0.004, angle: 50, color: '#100c0a' },
      ears: { length: 0.004, width: 0.005 },
      tail: { length: 0.4, thickness: 0.05, brush: 0.8, lift: -25, curl: 20 },
      coat: { base: '#8a6a48', belly: '#c8a888', countershade: 0.25, pattern: 'scales', patternColor: '#4a3624', patternAmount: 0.65, patternScale: 0.45, spine: '#6a4e34', jitter: 0.5 },
    },
  },
  gaur: {
    label: 'Gaur', emoji: '🐂', category: 'asia', base: 'aurochs',
    patch: {
      name: 'Bhim',
      body: { hump: 0.6, shoulders: 1.45 },
      horns: { length: 0.45, thickness: 0.06 },
      coat: { base: '#2a1e18', belly: '#2a1e18', socks: 0.4, sockColor: '#f2e8d0', muzzle: '#a8a090' },
    },
  },
  markhor: {
    label: 'Markhor', emoji: '🐐', category: 'asia', base: 'goat',
    patch: {
      name: 'Screwball',
      body: { length: 0.72, chestDepth: 0.42 },
      legs: { front: 0.52, hind: 0.55 },
      neck: { mane: 'ruff', maneSize: 0.9 },
      ears: { droop: 0, spread: 60 },
      horns: { kind: 'spiral', length: 0.9, thickness: 0.045 },
      coat: { base: '#a89070', belly: '#e8dcc8', pattern: 'solid', mane: '#e8e0d0', horn: '#5a4a3a' },
    },
  },
  zebu: {
    label: 'Zebu', emoji: '🐄', category: 'asia', base: 'cow',
    patch: {
      name: 'Nandi',
      body: { hump: 1.0, belly: 0.4 },
      ears: { length: 0.2, droop: 0.8 },
      horns: { length: 0.28 },
      coat: { base: '#e8e2d8', belly: '#e8e2d8', pattern: 'solid', nose: '#2a2624', hoof: '#2a2624' },
    },
  },
  tarsier: {
    label: 'Tarsier', emoji: '👁️', category: 'asia', base: 'capuchin',
    patch: {
      name: 'Saucers', scale: 0.55,
      legs: { front: 0.12, hind: 0.2 },
      head: { size: 0.04, muzzleLength: 0.01 },
      eyes: { size: 0.016, color: '#c8a040' },
      ears: { length: 0.03, width: 0.03, side: 0.6, spread: 40 },
      tail: { length: 0.4, thickness: 0.006, curl: 30, lift: -20 },
      coat: { base: '#a8906c', belly: '#c8b49c', muzzle: '' },
    },
  },

  // ─────────────────────────────────────────────────── Australia ──
  kangaroo: {
    label: 'Kangaroo', emoji: '🦘', category: 'australia',
    patch: {
      name: 'Skippy', plan: 'biped',
      body: { length: 0.45, chestDepth: 0.3, chestWidth: 0.12, rumpWidth: 0.14, waist: 0.85, haunch: 1.0 },
      legs: { front: 0.95, hind: 0.55, thickness: 0.042, stance: 'digitigrade', foot: 'paw', footSize: 1.6 },
      neck: { length: 0.15, thickness: 0.06, angle: 70 },
      head: { size: 0.065, muzzleLength: 0.1, muzzleWidth: 0.03, muzzleDepth: 0.035, muzzleTaper: 0.75, pitch: 25, muzzleBulb: 0.3 },
      eyes: { size: 0.013, angle: 60, color: '#1d1410' },
      ears: { length: 0.13, width: 0.06, tip: 0.5, spread: 15, side: 0.3 },
      tail: { length: 0.95, thickness: 0.075, brush: 0.9, lift: -35, curl: 25 },
      coat: { base: '#b07a50', belly: '#e8d8c0', countershade: 0.4, pattern: 'solid', nose: '#2a2020', earInner: '#e8c8b0' },
    },
  },
  wallaby: {
    label: 'Wallaby', emoji: '🦘', category: 'australia', base: 'kangaroo',
    patch: { name: 'Joey', scale: 0.55, coat: { base: '#8a7a6a', belly: '#c8bcb0' } },
  },
  koala: {
    label: 'Koala', emoji: '🐨', category: 'australia',
    patch: {
      name: 'Blinky',
      body: { length: 0.3, chestDepth: 0.22, chestWidth: 0.12, rumpWidth: 0.13, waist: 1.05 },
      legs: { front: 0.2, hind: 0.19, thickness: 0.035, stance: 'plantigrade', footSize: 1.2 },
      neck: { length: 0.04, thickness: 0.09, angle: 30 },
      head: { size: 0.075, muzzleLength: 0.02, muzzleWidth: 0.035, muzzleDepth: 0.03, muzzleTaper: 1, muzzleFlat: 0.7, pitch: 0, nose: 'broad', noseSize: 1.6, cheeks: 1.4 },
      eyes: { size: 0.007, angle: 25, color: '#2a1a12' },
      ears: { length: 0.06, width: 0.065, tip: 0, spread: 75, side: 0.85 },
      tail: { length: 0.01 },
      coat: { base: '#9a9690', belly: '#e8e4dc', countershade: 0.4, pattern: 'solid', wool: 0.4, nose: '#1a1818', earInner: '#f2f0ea', earTip: '#f2f0ea' },
    },
  },
  wombat: {
    label: 'Wombat', emoji: '🧱', category: 'australia',
    patch: {
      name: 'Cubey',
      body: { length: 0.42, chestDepth: 0.2, chestWidth: 0.17, rumpWidth: 0.18, waist: 1.1, arch: 0.04 },
      legs: { front: 0.18, hind: 0.18, thickness: 0.05, stance: 'plantigrade', footSize: 1.2 },
      neck: { length: 0.05, thickness: 0.14, angle: 15 },
      head: { size: 0.085, muzzleLength: 0.04, muzzleWidth: 0.05, muzzleDepth: 0.045, muzzleTaper: 0.95, muzzleFlat: 0.6, muzzleSquare: 0.6, pitch: 8, nose: 'broad' },
      eyes: { size: 0.006, angle: 40, color: '#1d1410' },
      ears: { length: 0.035, width: 0.028, tip: 0.5, spread: 40, side: 0.5 },
      tail: { length: 0.01 },
      coat: { base: '#7a6a5a', belly: '#6a5a4a', countershade: 0.2, pattern: 'solid', nose: '#2a2020', jitter: 0.5 },
    },
  },
  platypus: {
    label: 'Platypus', emoji: '🦆', category: 'australia',
    patch: {
      name: 'Perry',
      body: { length: 0.3, chestDepth: 0.13, chestWidth: 0.09, rumpWidth: 0.09, waist: 1.0 },
      legs: { front: 0.07, hind: 0.075, thickness: 0.018, stance: 'sprawling', foot: 'paw' },
      neck: { length: 0.04, thickness: 0.06, angle: 10 },
      head: { size: 0.04, muzzleLength: 0.06, muzzleWidth: 0.03, muzzleDepth: 0.01, muzzleTaper: 1.0, pitch: 5, nose: 'beak', beakHook: 0 },
      eyes: { size: 0.004, angle: 50, color: '#100c0a' },
      ears: { length: 0.003, width: 0.004 },
      tail: { length: 0.14, thickness: 0.05, brush: 1.2, lift: -10 },
      coat: { base: '#5a3e2a', belly: '#9a8068', countershade: 0.4, pattern: 'solid', beak: '#3a3434', tail: '#4a3424' },
    },
  },
  echidna: {
    label: 'Echidna', emoji: '🦔', category: 'australia', base: 'porcupine',
    patch: {
      name: 'Spike', scale: 0.85,
      body: { spines: 0.05 },
      head: { muzzleLength: 0.09, muzzleWidth: 0.012, muzzleDepth: 0.012, muzzleTaper: 0.5, muzzleFlat: 0 },
      tail: { length: 0.02 },
      coat: { base: '#2a221e', pattern: 'spots', patternColor: '#e8d8a8', patternAmount: 0.35, patternScale: 0.3, spine: '#e8d8a8' },
    },
  },
  tasdevil: {
    label: 'Tasmanian devil', emoji: '😈', category: 'australia',
    patch: {
      name: 'Taz',
      body: { length: 0.32, chestDepth: 0.2, chestWidth: 0.1, rumpWidth: 0.09, waist: 0.95, shoulders: 1.2 },
      legs: { front: 0.17, hind: 0.16, thickness: 0.03, stance: 'plantigrade' },
      neck: { length: 0.05, thickness: 0.08, angle: 20 },
      head: { size: 0.07, muzzleLength: 0.05, muzzleWidth: 0.035, muzzleDepth: 0.035, muzzleTaper: 0.85, pitch: 10, cheeks: 1.5, teeth: 0.4, teethCount: 3 },
      eyes: { size: 0.007, angle: 30, color: '#100c0a', anger: 0.5 },
      ears: { length: 0.04, width: 0.035, tip: 0, spread: 50, side: 0.55 },
      tail: { length: 0.2, thickness: 0.035, brush: 1.1, lift: -40 },
      coat: { base: '#141212', belly: '#141212', countershade: 0, pattern: 'solid', muzzle: '#2a2224', earInner: PINK, nose: PINK },
    },
  },
  dingo: {
    label: 'Dingo', emoji: '🐕', category: 'australia', base: 'wolf',
    patch: {
      name: 'Bluey', scale: 0.82,
      coat: { base: '#d0904a', belly: '#f6eee2', countershade: 0.5, pattern: 'solid', tailTip: '#f6eee2', socks: 0.3, sockColor: '#f6eee2', muzzle: '' },
    },
  },
  quokka: {
    label: 'Quokka', emoji: '😊', category: 'australia', base: 'kangaroo',
    patch: {
      name: 'Smiles', scale: 0.4,
      head: { muzzleLength: 0.06, cheeks: 1.5 },
      ears: { length: 0.06, width: 0.05, tip: 0 },
      tail: { length: 0.55, thickness: 0.05 },
      coat: { base: '#8a6e52', belly: '#a88c70' },
    },
  },
  emu: {
    label: 'Emu', emoji: '🪶', category: 'australia', base: 'ostrich',
    patch: {
      name: 'Kevin', scale: 0.85,
      neck: { length: 0.6 },
      wings: { span: 0.25 },
      coat: { base: '#5a4a3a', belly: '#5a4a3a', wing: '#5a4a3a', tail: '#5a4a3a', sockColor: '#4a4a48', hoof: '#4a4a48', wool: 0.5, muzzle: '#4a5a6a' },
    },
  },
  cassowary: {
    label: 'Cassowary', emoji: '🦖', category: 'australia', base: 'ostrich',
    patch: {
      name: 'Velociraptor', scale: 0.8,
      neck: { length: 0.45, thickness: 0.06 },
      head: { crest: 1.0, beakHook: 0.2 },
      eyes: { anger: 0.6 },
      wings: { span: 0.2 },
      coat: { base: '#141212', belly: '#141212', wing: '#141212', tail: '#141212', crest: '#a87a4a', muzzle: '#2a6ad8', sockColor: '#4a4a48', hoof: '#4a4a48', wool: 0.6 },
    },
  },

  // ─────────────────────────────────────────── fantasy primates ──
  yeti: {
    label: 'Yeti', emoji: '❄️', category: 'fantasy', base: 'gorilla',
    patch: {
      name: 'Abominable', scale: 1.35,
      head: { brow: 1.4 },
      eyes: { color: '#7ec4f0', glow: true },
      horns: { kind: 'ram', length: 0.3, thickness: 0.04 },
      coat: { base: '#eef0f2', belly: '#eef0f2', pattern: 'solid', wool: 0.9, muzzle: '#7a8a9a', earInner: '#7a8a9a', horn: '#a8b0b8' },
    },
  },
  bigfoot: {
    label: 'Bigfoot', emoji: '👣', category: 'fantasy', base: 'gorilla',
    patch: {
      name: 'Harry', scale: 1.25,
      legs: { front: 0.85, hind: 0.75, footSize: 1.8 },
      coat: { base: '#5a3e2a', belly: '#5a3e2a', pattern: 'solid', wool: 0.6, muzzle: '#3a2a20' },
    },
  },
};

/** existing species moved into the new wings */
export const ZOO_MOVED: Record<string, SpeciesDef['category']> = {
  panda: 'asia', lizard: 'asia', tiger: 'asia', bison: 'americas', llama: 'americas',
};
