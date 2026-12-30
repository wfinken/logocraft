import { parse } from 'opentype.js';
import { fontById } from '../logo/catalog.js';

const FILES = import.meta.glob(
    '/node_modules/@fontsource/*/files/*-{latin,latin-ext,vietnamese,cyrillic,cyrillic-ext,greek}-{300,400,500,600,700,800,900}-normal.woff',
    { query: '?url', import: 'default', eager: true },
);

/** Which file of a family to try for a character, by Unicode block. */
const subsetsFor = (char) => {
    const code = char.codePointAt(0);
    if (code < 0x100) return ['latin'];
    if (code >= 0x370 && code < 0x400) return ['greek'];
    if (code >= 0x400 && code < 0x460) return ['cyrillic'];
    if (code >= 0x460 && code < 0x530) return ['cyrillic-ext', 'cyrillic'];
    if (code < 0x300 || (code >= 0x1e00 && code < 0x2c80)) return ['latin', 'latin-ext', 'vietnamese'];
    return ['latin'];
};

const loaded = new Map(); // path → parsed font, or null when it doesn't exist
const pending = new Map();

const pathOf = (family, weight, subset) => `/node_modules/@fontsource/${family}/files/${family}-${subset}-${weight}-normal.woff`;

function load(path) {
    if (!pending.has(path)) {
        const work = async () => {
            if (!FILES[path]) return loaded.set(path, null);
            const response = await fetch(FILES[path]);
            if (!response.ok) throw new Error(`Font request failed: ${response.status}`);
            loaded.set(path, parse(await response.arrayBuffer()));
        };
        // Forget failures so the next change tries again.
        pending.set(path, work().catch((error) => {
            pending.delete(path);
            throw error;
        }));
    }
    return pending.get(path);
}

/** Load what `needs` lists, then report characters no file could supply. */
export async function loadFonts(needs) {
    await Promise.all(
        needs.flatMap(([family, weight, text]) =>
            [...new Set(Array.from(text).flatMap(subsetsFor))].map((subset) => load(pathOf(family, weight, subset)))),
    );
    return needs.flatMap(([family, weight, text]) => {
        const missing = [...new Set(text.normalize('NFC'))].filter((char) => char.trim() && !fontFor(family, weight, char));
        return missing.length ? [{ font: fontById(family).name, characters: missing.join(' ') }] : [];
    });
}

/** The parsed font holding a character, or null. Load it first. */
export function fontFor(family, weight, char) {
    for (const subset of subsetsFor(char)) {
        const font = loaded.get(pathOf(family, weight, subset));
        if (font && font.charToGlyphIndex(char) > 0) return font;
    }
    return null;
}
