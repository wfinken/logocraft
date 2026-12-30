/** Letters as outlines, so a logo looks the same with or without its font. */

export const applyCase = (text, letterCase) => {
    if (letterCase === 'upper') return text.toLocaleUpperCase();
    if (letterCase === 'lower') return text.toLocaleLowerCase();
    if (letterCase === 'title') {
        return text.toLocaleLowerCase().replace(/(^|[\s\-–—/&])(\p{L})/gu, (_, before, letter) => before + letter.toLocaleUpperCase());
    }
    return text;
};

/** The monogram: letters the user typed, or the initials of the first words. */
export const monogram = (settings) => {
    const own = settings.letters.trim();
    if (own) return Array.from(own).slice(0, 3).join('');
    const words = settings.name.trim().split(/\s+/).filter(Boolean);
    return words.slice(0, 2).map((word) => Array.from(word)[0]).join('').toLocaleUpperCase() || 'A';
};

export const union = (boxes) => {
    const real = boxes.filter(Boolean);
    if (!real.length) return null;
    const x = Math.min(...real.map((b) => b.x));
    const y = Math.min(...real.map((b) => b.y));
    return {
        x,
        y,
        w: Math.max(...real.map((b) => b.x + b.w)) - x,
        h: Math.max(...real.map((b) => b.y + b.h)) - y,
    };
};

const capRatio = (font) => {
    const declared = font.tables.os2?.sCapHeight;
    return (declared || font.charToGlyph('H').getMetrics().yMax || font.unitsPerEm * 0.7) / font.unitsPerEm;
};

/**
 * Set one line with its baseline at y = 0 and capitals `cap` units tall.
 * `font(char)` returns the parsed font holding that character, or null.
 * Tracking is in hundredths of an em; `fit` spaces the line to that width.
 */
export function setLine(text, { font, cap, tracking = 0, fit = 0 }) {
    const base = font('H');
    const size = cap / capRatio(base);
    const chars = Array.from(text.normalize('NFC')).map((char) => {
        const face = font(char);
        return { face, glyph: face?.charToGlyph(char) };
    }).filter(({ glyph }) => glyph);

    const layout = (space) => {
        let x = 0;
        return chars.map(({ face, glyph }, i) => {
            const scale = size / face.unitsPerEm;
            const start = x;
            const next = chars[i + 1];
            const kern = next?.face === face ? face.getKerningValue(glyph, next.glyph) : 0;
            x += (glyph.advanceWidth + kern) * scale + space;
            return start;
        });
    };
    const inkOf = (starts) =>
        union(chars.map(({ glyph }, i) => {
            const b = glyph.getPath(starts[i], 0, size).getBoundingBox();
            return b.x2 > b.x1 ? { x: b.x1, y: b.y1, w: b.x2 - b.x1, h: b.y2 - b.y1 } : null;
        }));

    let space = (tracking / 100) * size;
    if (fit && chars.length > 1) {
        const natural = inkOf(layout(0));
        if (natural) space = Math.max(-0.04 * size, (fit - natural.w) / (chars.length - 1));
    }
    const starts = layout(space);
    return {
        d: chars.map(({ glyph }, i) => glyph.getPath(starts[i], 0, size).toPathData(2)).join(''),
        box: inkOf(starts),
        cap,
    };
}
