import symbols from './symbols.json' with { type: 'json' };

export const SYMBOLS = symbols;
export const SYMBOL_GROUPS = [...new Set(symbols.map((symbol) => symbol.group))];

export const symbolById = (id) => symbols.find((symbol) => symbol.id === id) ?? symbols[0];

/** `id` is the Fontsource package name. */
export const FONTS = [
    { id: 'bricolage-grotesque', name: 'Bricolage Grotesque', weights: [400, 600, 700, 800] },
    { id: 'inter', name: 'Inter', weights: [300, 400, 500, 600, 700, 800, 900] },
    { id: 'outfit', name: 'Outfit', weights: [300, 400, 500, 600, 700, 800, 900] },
    { id: 'archivo', name: 'Archivo', weights: [400, 500, 600, 700, 800, 900] },
    { id: 'syne', name: 'Syne', weights: [400, 500, 600, 700, 800] },
    { id: 'unbounded', name: 'Unbounded', weights: [300, 400, 500, 600, 700, 800, 900] },
    { id: 'big-shoulders-display', name: 'Big Shoulders', weights: [400, 600, 700, 800, 900] },
    { id: 'michroma', name: 'Michroma', weights: [400] },
    { id: 'righteous', name: 'Righteous', weights: [400] },
    { id: 'dela-gothic-one', name: 'Dela Gothic One', weights: [400] },
    { id: 'playfair-display', name: 'Playfair Display', weights: [400, 500, 600, 700, 800, 900] },
    { id: 'fraunces', name: 'Fraunces', weights: [300, 400, 500, 600, 700, 800, 900] },
    { id: 'cormorant-garamond', name: 'Cormorant', weights: [300, 400, 500, 600, 700] },
    { id: 'bodoni-moda', name: 'Bodoni Moda', weights: [400, 500, 600, 700, 800, 900] },
    { id: 'young-serif', name: 'Young Serif', weights: [400] },
    { id: 'caprasimo', name: 'Caprasimo', weights: [400] },
    { id: 'zilla-slab', name: 'Zilla Slab', weights: [300, 400, 500, 600, 700] },
    { id: 'jetbrains-mono', name: 'JetBrains Mono', weights: [300, 400, 500, 600, 700, 800] },
];

export const WEIGHT_NAMES = {
    300: 'Light',
    400: 'Regular',
    500: 'Medium',
    600: 'Semibold',
    700: 'Bold',
    800: 'Extra bold',
    900: 'Black',
};

export const fontById = (id) => FONTS.find((font) => font.id === id) ?? FONTS[0];

/** The available weight closest to the one asked for. */
export const nearestWeight = (id, weight) =>
    fontById(id).weights.reduce((best, next) => (Math.abs(next - weight) < Math.abs(best - weight) ? next : best));

export const PALETTES = [
    { name: 'Horizon', paper: '#d4e7f7', ink: '#10243e', primary: '#f4512c', secondary: '#ffab2e' },
    { name: 'Midnight', paper: '#0d1526', ink: '#eef3ff', primary: '#5b8cff', secondary: '#9fd0ff' },
    { name: 'Royal', paper: '#ece6ff', ink: '#25104f', primary: '#6d35e8', secondary: '#c04be8' },
    { name: 'Lagoon', paper: '#0f5257', ink: '#eafbf7', primary: '#ffd166', secondary: '#ff9f5a' },
    { name: 'Blush', paper: '#ffdfe6', ink: '#4a1026', primary: '#e0245e', secondary: '#ff8a5c' },
    { name: 'Cyber', paper: '#07170f', ink: '#dffbe9', primary: '#2fe07f', secondary: '#b6f23c' },
    { name: 'Meadow', paper: '#dff0d0', ink: '#16321f', primary: '#1f7a3f', secondary: '#7fb832' },
    { name: 'Sunset', paper: '#3a0d2b', ink: '#ffe3d6', primary: '#ff5d5d', secondary: '#ffb35c' },
    { name: 'Citrus', paper: '#ffe14d', ink: '#1c1a12', primary: '#1c1a12', secondary: '#c93f1d' },
    { name: 'Gold', paper: '#16130d', ink: '#f7ecd2', primary: '#e9b949', secondary: '#b97a1c' },
    { name: 'Signal', paper: '#f04a26', ink: '#ffffff', primary: '#ffffff', secondary: '#ffd9b0' },
    { name: 'Ink', paper: '#ffffff', ink: '#111214', primary: '#111214', secondary: '#6a6e76' },
];

export const DEFAULTS = {
    // Words
    name: 'Tidewatch',
    tagline: 'Coastal forecasts',
    letterCase: 'typed', // typed | upper | lower | title
    font: 'bricolage-grotesque',
    weight: 800,
    tracking: -3,
    taglineFont: 'match',
    taglineWeight: 400,
    taglineTracking: 1,
    taglineSize: 34,
    taglineFit: false,

    // Symbol
    symbolKind: 'symbol', // symbol | monogram
    symbol: 'horizon',
    letters: '',
    stroke: 2,
    symbolScale: 100,
    rotation: 0,
    offsetX: 0,
    offsetY: 0,
    flipX: false,
    flipY: false,
    badge: 'none', // none | circle | square | squircle | hexagon | shield | arch | seal
    badgeStyle: 'solid', // solid | outline
    cutout: false,
    border: 5,
    corner: 24,
    dashed: false,

    // Layout
    content: 'both', // both | symbol | name
    layout: 'inline', // inline | stacked
    side: 'left',
    align: 'center',
    wrap: false,
    symbolSize: 100,
    gap: 40,

    // Color
    primary: '#f4512c',
    secondary: '#ffab2e',
    ink: '#10243e',
    paper: '#d4e7f7',
    fill: 'gradient', // solid | gradient
    angle: 180,
    namePaint: 'ink', // ink | symbol
    taglinePaint: 'ink',
    background: 'color', // color | none
    shadow: false,
};
