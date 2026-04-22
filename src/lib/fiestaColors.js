// Fiestaware color catalog.
// Hex values are approximate — they're for the UI swatch only,
// not for authoritative identification. Feel free to tweak.
//
// `era` is 'vintage' (1936–1973) or 'post_1986'.
// You can edit this list freely — it drives the color dropdown
// and the paired-colors selector throughout the app.

export const FIESTA_COLORS = [
  // --- Vintage (1936–1973) ---
  { name: 'Red (Vintage)',        hex: '#d33522', era: 'vintage' },
  { name: 'Cobalt Blue',          hex: '#1f3a8a', era: 'vintage' },
  { name: 'Yellow (Vintage)',     hex: '#f2c14e', era: 'vintage' },
  { name: 'Light Green',          hex: '#a6c99a', era: 'vintage' },
  { name: 'Old Ivory',            hex: '#ead6a8', era: 'vintage' },
  { name: 'Turquoise (Vintage)',  hex: '#3fb8b0', era: 'vintage' },
  { name: 'Forest Green',         hex: '#3b5f3a', era: 'vintage' },
  { name: 'Rose (Vintage)',       hex: '#e3808a', era: 'vintage' },
  { name: 'Gray',                 hex: '#9c9c9c', era: 'vintage' },
  { name: 'Chartreuse (Vintage)', hex: '#c9d64a', era: 'vintage' },
  { name: 'Medium Green',         hex: '#5aa36a', era: 'vintage' },
  { name: 'Mango Red',            hex: '#c53a1e', era: 'vintage' },
  { name: 'Antique Gold',         hex: '#b08a3a', era: 'vintage' },
  { name: 'Turf Green',           hex: '#6a7a3a', era: 'vintage' },

  // --- Post-1986 standard + limited/retired ---
  { name: 'White',          hex: '#f4f1ea', era: 'post_1986' },
  { name: 'Black',          hex: '#1a1a1a', era: 'post_1986' },
  { name: 'Cobalt',         hex: '#1e3a8a', era: 'post_1986' },
  { name: 'Rose',           hex: '#e88fa2', era: 'post_1986' },
  { name: 'Apricot',        hex: '#f2b48a', era: 'post_1986' },
  { name: 'Turquoise',      hex: '#3cb6c9', era: 'post_1986' },
  { name: 'Yellow',         hex: '#f4cf52', era: 'post_1986' },
  { name: 'Periwinkle Blue',hex: '#8a9edb', era: 'post_1986' },
  { name: 'Seamist Green',  hex: '#b4d2ba', era: 'post_1986' },
  { name: 'Lilac',          hex: '#b59ec9', era: 'post_1986' },
  { name: 'Persimmon',      hex: '#e0663a', era: 'post_1986' },
  { name: 'Sapphire',       hex: '#1f4e96', era: 'post_1986' },
  { name: 'Chartreuse',     hex: '#cfd84a', era: 'post_1986' },
  { name: 'Pearl Gray',     hex: '#b7b7b1', era: 'post_1986' },
  { name: 'Juniper',        hex: '#2f6d5a', era: 'post_1986' },
  { name: 'Cinnabar',       hex: '#8a2b1f', era: 'post_1986' },
  { name: 'Sunflower',      hex: '#f4b93a', era: 'post_1986' },
  { name: 'Plum',           hex: '#5a2c4a', era: 'post_1986' },
  { name: 'Shamrock',       hex: '#2f8a4a', era: 'post_1986' },
  { name: 'Tangerine',      hex: '#ef8a3a', era: 'post_1986' },
  { name: 'Scarlet',        hex: '#c0272a', era: 'post_1986' },
  { name: 'Peacock',        hex: '#2a6b9a', era: 'post_1986' },
  { name: 'Heather',        hex: '#8a7aa8', era: 'post_1986' },
  { name: 'Evergreen',      hex: '#2a5a3a', era: 'post_1986' },
  { name: 'Ivory',          hex: '#efe6cf', era: 'post_1986' },
  { name: 'Chocolate',      hex: '#5a3a2a', era: 'post_1986' },
  { name: 'Lemongrass',     hex: '#c8d46a', era: 'post_1986' },
  { name: 'Flamingo',       hex: '#f28aa0', era: 'post_1986' },
  { name: 'Marigold',       hex: '#e8a63a', era: 'post_1986' },
  { name: 'Paprika',        hex: '#a8442a', era: 'post_1986' },
  { name: 'Lapis',          hex: '#2a4a8a', era: 'post_1986' },
  { name: 'Claret',         hex: '#6a1a2a', era: 'post_1986' },
  { name: 'Poppy',          hex: '#e23a2a', era: 'post_1986' },
  { name: 'Slate',          hex: '#4a5a6a', era: 'post_1986' },
  { name: 'Sage',           hex: '#94a68a', era: 'post_1986' },
  { name: 'Twilight',       hex: '#3a4a7a', era: 'post_1986' },
  { name: 'Mulberry',       hex: '#7a3a6a', era: 'post_1986' },
  { name: 'Meadow',         hex: '#5a9a5a', era: 'post_1986' },
  { name: 'Daffodil',       hex: '#f4d84a', era: 'post_1986' },
  { name: 'Butterscotch',   hex: '#c8954a', era: 'post_1986' },
  { name: 'Foundry',        hex: '#3a3a3a', era: 'post_1986' },
  { name: 'Jade',           hex: '#5aa89a', era: 'post_1986' },
  { name: 'Mauve',          hex: '#a87a8a', era: 'post_1986' },
  { name: 'Amethyst',       hex: '#7a5a9a', era: 'post_1986' },
  { name: 'Breeze',         hex: '#a8c8d8', era: 'post_1986' }
]

export const findColor = (name) =>
  FIESTA_COLORS.find((c) => c.name.toLowerCase() === String(name || '').toLowerCase())

export const hexFor = (name) => findColor(name)?.hex || '#cccccc'
