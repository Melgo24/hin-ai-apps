import type { DoodleAsset } from '../types';

/**
 * 22 original clean-room hand-drawn doodles in a 0..100 local coordinate box.
 * Each has marker strokePaths, optional pastel tintPaths (for icons mode),
 * and optional fillPaths (tiny dots/eyes).
 */
export const BUILTIN_DOODLES: DoodleAsset[] = [
  {
    id: 'sun',
    name: 'Sun',
    tintPaths: ['M50 28 A22 22 0 1 0 49.9 28 Z'],
    strokePaths: [
      'M50 28 A22 22 0 1 0 49.9 28 Z',
      'M50 8 V18 M50 82 V92 M8 50 H18 M82 50 H92 M20 20 L28 28 M72 72 L80 80 M80 20 L72 28 M28 72 L20 80',
    ],
  },
  {
    id: 'rocket',
    name: 'Rocket',
    tintPaths: ['M50 10 C68 24 70 50 66 72 H34 C30 50 32 24 50 10 Z'],
    strokePaths: [
      'M50 10 C68 24 70 50 66 72 H34 C30 50 32 24 50 10 Z',
      'M34 56 L18 70 L32 72 M66 56 L82 70 L68 72',
      'M50 36 A8 8 0 1 0 49.9 36 Z',
      'M42 78 L42 90 M50 78 L50 94 M58 78 L58 90',
    ],
  },
  {
    id: 'cat',
    name: 'Cat',
    tintPaths: ['M22 40 L26 16 L42 30 H58 L74 16 L78 40 C84 54 80 82 50 84 C20 82 16 54 22 40 Z'],
    strokePaths: [
      'M22 40 L26 16 L42 30 H58 L74 16 L78 40 C84 54 80 82 50 84 C20 82 16 54 22 40 Z',
      'M44 62 Q50 68 56 62 M12 56 H26 M12 64 H26 M74 56 H88 M74 64 H88',
    ],
    fillPaths: ['M38 48 A4 4 0 1 0 37.9 48 Z', 'M62 48 A4 4 0 1 0 61.9 48 Z'],
  },
  {
    id: 'fish',
    name: 'Fish',
    tintPaths: ['M28 50 C36 26 68 26 86 50 C68 74 36 74 28 50 Z'],
    strokePaths: [
      'M28 50 C36 26 68 26 86 50 C68 74 36 74 28 50 Z',
      'M28 50 L10 34 V66 Z',
      'M52 36 Q46 50 52 64',
    ],
    fillPaths: ['M70 46 A4 4 0 1 0 69.9 46 Z'],
  },
  {
    id: 'heart',
    name: 'Heart',
    tintPaths: ['M50 84 C24 66 12 50 14 34 C16 18 34 14 50 30 C66 14 84 18 86 34 C88 50 76 66 50 84 Z'],
    strokePaths: [
      'M50 84 C24 66 12 50 14 34 C16 18 34 14 50 30 C66 14 84 18 86 34 C88 50 76 66 50 84 Z',
    ],
  },
  {
    id: 'crown',
    name: 'Crown',
    tintPaths: ['M16 74 L12 32 L34 50 L50 22 L66 50 L88 32 L84 74 Z'],
    strokePaths: [
      'M16 74 L12 32 L34 50 L50 22 L66 50 L88 32 L84 74 Z',
      'M16 82 H84',
    ],
  },
  {
    id: 'ghost',
    name: 'Ghost',
    tintPaths: ['M22 84 V44 C22 20 78 20 78 44 V84 L66 74 L56 84 L44 74 L34 84 Z'],
    strokePaths: ['M22 84 V44 C22 20 78 20 78 44 V84 L66 74 L56 84 L44 74 L34 84 Z'],
    fillPaths: ['M40 46 A4.5 4.5 0 1 0 39.9 46 Z', 'M60 46 A4.5 4.5 0 1 0 59.9 46 Z'],
  },
  {
    id: 'lightbulb',
    name: 'Lightbulb',
    tintPaths: ['M34 62 C22 50 24 22 50 16 C76 22 78 50 66 62 L62 72 H38 Z'],
    strokePaths: [
      'M34 62 C22 50 24 22 50 16 C76 22 78 50 66 62 L62 72 H38 Z',
      'M38 80 H62 M42 88 H58 M50 72 V50 M42 46 Q50 54 58 46',
    ],
  },
  {
    id: 'paper-plane',
    name: 'Paper Plane',
    tintPaths: ['M12 48 L88 16 L66 84 L46 60 Z'],
    strokePaths: ['M12 48 L88 16 L66 84 L46 60 Z', 'M88 16 L46 60 V78 L56 68'],
  },
  {
    id: 'star',
    name: 'Star',
    tintPaths: ['M50 10 L62 36 L90 40 L68 58 L74 86 L50 72 L26 86 L32 58 L10 40 L38 36 Z'],
    strokePaths: ['M50 10 L62 36 L90 40 L68 58 L74 86 L50 72 L26 86 L32 58 L10 40 L38 36 Z'],
  },
  {
    id: 'flower',
    name: 'Flower',
    tintPaths: [
      'M50 22 A14 14 0 1 0 49.9 22 Z',
      'M74 42 A14 14 0 1 0 73.9 42 Z',
      'M64 70 A14 14 0 1 0 63.9 70 Z',
      'M36 70 A14 14 0 1 0 35.9 70 Z',
      'M26 42 A14 14 0 1 0 25.9 42 Z',
    ],
    strokePaths: [
      'M50 38 A12 12 0 1 0 49.9 38 Z',
      'M50 12 C62 12 64 28 56 36 C68 32 82 40 78 52 C74 62 60 60 56 54 C64 66 58 82 46 82 C36 82 36 66 44 56 C32 64 18 58 20 46 C22 36 36 36 44 40 C34 28 38 12 50 12 Z',
    ],
  },
  {
    id: 'coffee',
    name: 'Coffee',
    tintPaths: ['M20 40 H70 V70 C70 82 60 88 45 88 C30 88 20 82 20 70 Z'],
    strokePaths: [
      'M20 40 H70 V70 C70 82 60 88 45 88 C30 88 20 82 20 70 Z',
      'M70 46 H80 C88 46 88 68 78 68 H70',
      'M34 28 Q30 20 36 14 M52 28 Q48 20 54 14',
    ],
  },
  {
    id: 'mushroom',
    name: 'Mushroom',
    tintPaths: ['M14 54 C14 24 86 24 86 54 Z'],
    strokePaths: [
      'M14 54 C14 24 86 24 86 54 Z',
      'M38 54 V84 C38 88 62 88 62 84 V54',
      'M34 38 A5 5 0 1 0 33.9 38 Z M58 34 A6 6 0 1 0 57.9 34 Z M72 44 A4 4 0 1 0 71.9 44 Z',
    ],
  },
  {
    id: 'lightning',
    name: 'Lightning',
    tintPaths: ['M58 10 L22 54 H48 L40 90 L78 44 H52 Z'],
    strokePaths: ['M58 10 L22 54 H48 L40 90 L78 44 H52 Z'],
  },
  {
    id: 'umbrella',
    name: 'Umbrella',
    tintPaths: ['M12 52 C14 22 86 22 88 52 Q70 44 50 52 Q30 44 12 52 Z'],
    strokePaths: [
      'M12 52 C14 22 86 22 88 52 Q70 44 50 52 Q30 44 12 52 Z',
      'M50 18 V78 C50 88 36 88 36 78',
    ],
  },
  {
    id: 'trophy',
    name: 'Trophy',
    tintPaths: ['M26 18 H74 V44 C74 60 62 68 50 68 C38 68 26 60 26 44 Z'],
    strokePaths: [
      'M26 18 H74 V44 C74 60 62 68 50 68 C38 68 26 60 26 44 Z',
      'M26 26 H14 C14 44 20 50 26 50 M74 26 H86 C86 44 80 50 74 50',
      'M50 68 V82 M34 84 H66',
    ],
  },
  {
    id: 'smiley',
    name: 'Smiley',
    tintPaths: ['M50 14 A36 36 0 1 0 49.9 14 Z'],
    strokePaths: ['M50 14 A36 36 0 1 0 49.9 14 Z', 'M34 58 Q50 74 66 58'],
    fillPaths: ['M38 42 A4 4 0 1 0 37.9 42 Z', 'M62 42 A4 4 0 1 0 61.9 42 Z'],
  },
  {
    id: 'music',
    name: 'Music Note',
    tintPaths: ['M32 76 A10 8 0 1 0 31.9 76 Z', 'M72 68 A10 8 0 1 0 71.9 68 Z'],
    strokePaths: [
      'M40 72 V24 L80 16 V64',
      'M40 38 L80 30',
      'M30 76 A10 8 0 1 0 29.9 76 Z',
      'M70 68 A10 8 0 1 0 69.9 68 Z',
    ],
  },
  {
    id: 'tent',
    name: 'Tent',
    tintPaths: ['M50 16 L88 82 H12 Z'],
    strokePaths: ['M50 16 L88 82 H12 Z', 'M50 16 V82 M38 82 L50 56 L62 82'],
  },
  {
    id: 'cherry',
    name: 'Cherry',
    tintPaths: ['M32 68 A14 14 0 1 0 31.9 68 Z', 'M68 72 A14 14 0 1 0 67.9 72 Z'],
    strokePaths: [
      'M32 68 A14 14 0 1 0 31.9 68 Z',
      'M68 72 A14 14 0 1 0 67.9 72 Z',
      'M34 54 Q46 26 56 14 Q62 34 66 58',
      'M56 14 Q74 12 78 24 Q64 28 56 14',
    ],
  },
  {
    id: 'dice',
    name: 'Dice',
    tintPaths: ['M18 18 H82 V82 H18 Z'],
    strokePaths: ['M18 18 H82 V82 H18 Z'],
    fillPaths: [
      'M34 34 A5 5 0 1 0 33.9 34 Z',
      'M50 50 A5 5 0 1 0 49.9 50 Z',
      'M66 66 A5 5 0 1 0 65.9 66 Z',
    ],
  },
  {
    id: 'watermelon',
    name: 'Watermelon',
    tintPaths: ['M14 40 H86 C86 74 14 74 14 40 Z'],
    strokePaths: ['M14 40 H86 C86 74 14 74 14 40 Z', 'M10 46 C16 84 84 84 90 46'],
    fillPaths: [
      'M36 52 A3 3 0 1 0 35.9 52 Z',
      'M50 58 A3 3 0 1 0 49.9 58 Z',
      'M64 52 A3 3 0 1 0 63.9 52 Z',
    ],
  },
];

/**
 * 6 original alignment-pattern-wrapping icons for `icons` mode.
 * Coordinates 25..75 (center 50,50) stay open to frame the 5x5 QR alignment square!
 */
export const ALIGNMENT_ICONS: DoodleAsset[] = [
  {
    id: 'align-alarm',
    name: 'Alarm Clock',
    alignmentFrame: true,
    tintPaths: ['M50 18 A34 34 0 1 0 49.9 18 Z'],
    strokePaths: [
      'M50 18 A34 34 0 1 0 49.9 18 Z',
      'M20 26 A10 10 0 1 1 34 16 M80 26 A10 10 0 1 0 66 16',
      'M28 80 L20 90 M72 80 L80 90',
    ],
  },
  {
    id: 'align-gift',
    name: 'Gift Box',
    alignmentFrame: true,
    tintPaths: ['M16 30 H84 V86 H16 Z'],
    strokePaths: [
      'M16 30 H84 V86 H16 Z',
      'M12 22 H88 V32 H12 Z',
      'M50 22 C38 8 24 14 34 22 M50 22 C62 8 76 14 66 22',
    ],
  },
  {
    id: 'align-robot',
    name: 'Robot',
    alignmentFrame: true,
    tintPaths: ['M18 26 H82 V84 H18 Z'],
    strokePaths: [
      'M18 26 H82 V84 H18 Z',
      'M50 26 V10 M46 10 A4 4 0 1 0 54 10',
      'M10 46 H18 M82 46 H90 M36 84 V94 M64 84 V94',
    ],
  },
  {
    id: 'align-cottage',
    name: 'Cottage',
    alignmentFrame: true,
    tintPaths: ['M20 42 L50 14 L80 42 V86 H20 Z'],
    strokePaths: ['M12 46 L50 12 L88 46', 'M22 40 V86 H78 V40'],
  },
  {
    id: 'align-tv',
    name: 'Retro TV',
    alignmentFrame: true,
    tintPaths: ['M14 26 H86 V84 H14 Z'],
    strokePaths: [
      'M14 26 H86 V84 H14 Z',
      'M34 10 L50 26 L66 10',
      'M26 84 L20 92 M74 84 L80 92',
    ],
  },
  {
    id: 'align-frame',
    name: 'Picture Frame',
    alignmentFrame: true,
    tintPaths: ['M16 24 H84 V86 H16 Z'],
    strokePaths: ['M16 24 H84 V86 H16 Z', 'M32 24 L50 10 L68 24'],
  },
];
