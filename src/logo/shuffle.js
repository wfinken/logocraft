import { BADGES } from './badges.js';
import { DEFAULTS, FONTS, PALETTES, SYMBOLS, nearestWeight } from './catalog.js';

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const chance = (share) => Math.random() < share;

/** How each family likes to be set: weight, tracking and cases that suit it. */
const SETTING = {
    'bricolage-grotesque': [800, -3],
    inter: [800, -4],
    outfit: [700, -2],
    archivo: [900, -2],
    syne: [800, -2],
    unbounded: [700, -3],
    'big-shoulders-display': [800, 1],
    michroma: [400, 0],
    righteous: [400, 0],
    'dela-gothic-one': [400, 0],
    'playfair-display': [700, -1],
    fraunces: [600, -2],
    'cormorant-garamond': [600, 2, 'upper'],
    'bodoni-moda': [600, 1],
    'young-serif': [400, -1],
    caprasimo: [400, 0],
    'zilla-slab': [700, -1],
    'jetbrains-mono': [700, -4],
};

/** A new look for the same words. */
export function shuffle(settings) {
    const font = pick(FONTS.filter(({ id }) => id !== settings.font)).id;
    const [weight, tracking, needsCase] = SETTING[font];
    const palette = pick(PALETTES.filter(({ primary }) => primary !== settings.primary));
    const initials = chance(0.12);
    // Bare initials beside a name look like a typo; a badge makes them a symbol.
    const badge = !initials && chance(0.5) ? 'none' : pick(BADGES.slice(1))[0];
    const upper = needsCase === 'upper' || chance(0.2);
    const marks = SYMBOLS.filter(({ group }) => group === 'Marks');
    // A symbol the user picked by hand to mean something is kept half the time.
    const meaningful = !marks.some(({ id }) => id === settings.symbol);

    return {
        ...settings,
        font,
        weight: nearestWeight(font, weight),
        tracking: upper ? tracking + 5 : tracking,
        letterCase: upper ? 'upper' : 'typed',
        symbol: meaningful && chance(0.5) ? settings.symbol : pick(marks).id,
        symbolKind: initials ? 'monogram' : 'symbol',
        badge,
        badgeStyle: chance(0.8) ? 'solid' : 'outline',
        cutout: chance(0.4),
        dashed: false,
        corner: DEFAULTS.corner,
        border: DEFAULTS.border,
        layout: chance(0.6) ? 'inline' : 'stacked',
        side: 'left',
        align: 'center',
        symbolSize: 100,
        symbolScale: 100,
        gap: DEFAULTS.gap,
        rotation: 0,
        offsetX: 0,
        offsetY: 0,
        flipX: false,
        flipY: false,
        fill: chance(0.6) ? 'gradient' : 'solid',
        angle: pick([90, 135, 180]),
        namePaint: 'ink',
        taglinePaint: 'ink',
        primary: palette.primary,
        secondary: palette.secondary,
        ink: palette.ink,
        paper: palette.paper,
    };
}
