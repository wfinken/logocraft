/**
 * Writes src/logo/symbols.json from the geometric marks and a hand-picked set
 * of Lucide icons. Run `npm run symbols` after changing either list.
 */
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import svgpath from 'svgpath';
import bounds from 'svg-path-bounds';
import { MARKS } from './marks.mjs';

const require = createRequire(import.meta.url);
const nodes = require('lucide-static/icon-nodes.json');
const tags = require('lucide-static/tags.json');

const ICONS = {
    Nature: 'leaf sprout flower flower-2 clover trees tree-pine tree-palm mountain mountain-snow volcano waves-horizontal sun moon flame droplet cloud wind snowflake zap rainbow earth',
    Animals: 'bird fish cat dog rabbit turtle squirrel snail paw-print bug shell shrimp panda feather',
    Food: 'coffee utensils chef-hat wine beer martini cup-soda pizza croissant cake cookie ice-cream-cone apple cherry grape carrot wheat citrus salad soup egg hop',
    Places: 'compass map-pin globe plane rocket ship sailboat anchor car truck train-front tent tent-tree house building store castle landmark lighthouse umbrella',
    Making: 'pencil pen-tool brush palette camera aperture film scissors spool hammer wrench drill axe paintbrush puzzle origami lightbulb',
    Culture: 'eighth-notes headphones mic guitar piano drum book-open graduation-cap gamepad-2 dices drama ticket popcorn swords',
    Business: 'briefcase handshake scale banknote coins piggy-bank chart-line shopping-bag gift tag package key lock shield bell',
    Technology: 'code terminal cpu bot brain atom dna microscope flask-conical orbit satellite telescope radar wifi database layers box hexagon component command infinity',
    Wellbeing: 'heart heart-pulse activity stethoscope pill baby dumbbell volleyball target trophy medal flag armchair lamp sofa bed',
    Symbols: 'star sparkles gem crown eye hand footprints ghost skull ribbon hourglass torus cone pyramid',
};

const num = Number;
const arc = (r, x, y) => `A${r} ${r} 0 0 1 ${x} ${y}`;

/** Every Lucide primitive as path data, so one element draws any symbol. */
const toPath = ([type, a]) => {
    switch (type) {
        case 'path':
            // Absolute, so a leading move doesn't start from the previous path's end.
            return svgpath(a.d).abs().toString();
        case 'circle':
        case 'ellipse': {
            const [cx, cy, rx, ry] = [num(a.cx), num(a.cy), num(a.rx ?? a.r), num(a.ry ?? a.r)];
            const half = (x) => `A${rx} ${ry} 0 0 1 ${x} ${cy}`;
            return `M${cx - rx} ${cy}${half(cx + rx)}${half(cx - rx)}Z`;
        }
        case 'line':
            return `M${a.x1} ${a.y1}L${a.x2} ${a.y2}`;
        case 'rect': {
            const [x, y, w, h] = [num(a.x ?? 0), num(a.y ?? 0), num(a.width), num(a.height)];
            const r = Math.min(num(a.rx ?? a.ry ?? 0), w / 2, h / 2);
            if (!r) return `M${x} ${y}h${w}v${h}h${-w}Z`;
            return `M${x + r} ${y}H${x + w - r}${arc(r, x + w, y + r)}V${y + h - r}${arc(r, x + w - r, y + h)}H${x + r}${arc(r, x, y + h - r)}V${y + r}${arc(r, x + r, y)}Z`;
        }
        case 'polyline':
        case 'polygon':
            return `M${a.points.trim()}${type === 'polygon' ? 'Z' : ''}`;
        default:
            throw new Error(`Unknown element <${type}>`);
    }
};

const box = (d) => {
    const [left, top, right, bottom] = bounds(svgpath(d).unarc().abs().toString());
    return [left, top, right - left, bottom - top].map((v) => +v.toFixed(2));
};
const title = (id) => {
    const words = id.replace(/-(\d|horizontal|pattern)$/, '').replaceAll('-', ' ');
    return words[0].toUpperCase() + words.slice(1);
};

const symbols = MARKS.map(([id, name, words, d]) => ({ id, name, group: 'Marks', words, d, box: box(d) }));
for (const [group, ids] of Object.entries(ICONS)) {
    for (const id of ids.split(' ')) {
        if (!nodes[id]) throw new Error(`Lucide has no icon called ${id}`);
        const d = nodes[id].map(toPath).join('');
        symbols.push({ id, name: title(id), group, words: (tags[id] ?? []).join(' '), d, line: true, box: box(d) });
    }
}

const seen = new Set();
for (const { id } of symbols) {
    if (seen.has(id)) throw new Error(`Two symbols are called ${id}`);
    seen.add(id);
}

writeFileSync(
    new URL('../src/logo/symbols.json', import.meta.url),
    `[\n${symbols.map((symbol) => JSON.stringify(symbol)).join(',\n')}\n]\n`,
);
console.log(`${symbols.length} symbols, ${MARKS.length} of them marks`);
