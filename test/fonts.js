import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';

const cache = new Map();
/** The font lookup drawLogo expects, reading Latin files from node_modules. */
export const fonts = (family, weight, char) => {
    const key = `${family}-latin-${weight}-normal`;
    if (!cache.has(key)) {
        const file = readFileSync(new URL(`../node_modules/@fontsource/${family}/files/${key}.woff`, import.meta.url));
        cache.set(key, opentype.parse(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength)));
    }
    const font = cache.get(key);
    return font.charToGlyphIndex(char) > 0 ? font : null;
};
