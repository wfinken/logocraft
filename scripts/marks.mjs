/**
 * Geometric marks, drawn in a 100 × 100 square and filled with the even-odd
 * rule. Each entry is [id, name, search words, path].
 */
const TAU = Math.PI * 2;
const n = (value) => String(+value.toFixed(2));
const at = (r, turn, cx = 50, cy = 50) => [cx + r * Math.sin(turn * TAU), cy - r * Math.cos(turn * TAU)];
const M = ([x, y]) => `M${n(x)} ${n(y)}`;
const L = ([x, y]) => `L${n(x)} ${n(y)}`;
const A = (r, [x, y], { large = 0, sweep = 1 } = {}) => `A${n(r)} ${n(r)} 0 ${large} ${sweep} ${n(x)} ${n(y)}`;
const each = (count, draw) => Array.from({ length: count }, (_, i) => draw(i, i / count)).join('');

const circle = (cx, cy, r) => `${M([cx - r, cy])}${A(r, [cx + r, cy])}${A(r, [cx - r, cy])}Z`;
const polygon = (...points) => `${M(points[0])}${points.slice(1).map(L).join('')}Z`;
const pill = (x, y, w, h) => {
    const r = Math.min(w, h) / 2;
    return `${M([x + r, y])}${L([x + w - r, y])}${A(r, [x + w, y + r])}${L([x + w, y + h - r])}${A(r, [x + w - r, y + h])}${L([x + r, y + h])}${A(r, [x, y + h - r])}${L([x, y + r])}${A(r, [x + r, y])}Z`;
};
/** A leaf between two points; `bulge` is the arc radius over the length. */
const leaf = (a, b, bulge = 0.7) => {
    const r = Math.hypot(b[0] - a[0], b[1] - a[1]) * bulge;
    return `${M(a)}${A(r, b)}${A(r, a)}Z`;
};
/** Quarter disc with its corner at (x, y), opening toward (dx, dy). */
const quarter = (x, y, dx, dy, r) => `${M([x, y])}${L([x + dx * r, y])}${A(r, [x, y + dy * r], { sweep: dx * dy > 0 ? 1 : 0 })}Z`;
/** Horizontal slice of a disc between two heights measured from its center. */
const slice = (cx, cy, r, top, bottom) => {
    const half = (y) => Math.sqrt(Math.max(0, r * r - y * y));
    return `${M([cx - half(top), cy + top])}${L([cx + half(top), cy + top])}${A(r, [cx + half(bottom), cy + bottom])}${L([cx - half(bottom), cy + bottom])}${A(r, [cx - half(top), cy + top])}Z`;
};
const arch = (cx, base, outer, inner) =>
    `${M([cx - outer, base])}${A(outer, [cx + outer, base])}${L([cx + inner, base])}${A(inner, [cx - inner, base], { sweep: 0 })}Z`;
const wave = (y, thickness) => {
    const run = (from, dir) => {
        let path = '';
        for (let i = 0; i < 4; i++) {
            const step = 24 * dir;
            const up = (dir > 0 ? i : i + 1) % 2 === 0 ? -1 : 1;
            path += `q${n(step / 2)} ${n(up * 15)} ${n(step)} 0`;
        }
        return path;
    };
    return `M2 ${n(y)}${run(2, 1)}v${n(thickness)}${run(98, -1)}Z`;
};

export const MARKS = [
    ['bloom', 'Bloom', 'flower petal floral beauty wellness', each(8, (_, t) => leaf(at(9, t), at(49, t), 0.68))],
    ['lotus', 'Lotus', 'flower overlap petal yoga spa', each(6, (_, t) => leaf(at(0, t), at(49, t), 0.56))],
    ['horizon', 'Horizon', 'sun sunset stripe coast travel', [[-48, 2], [7, 16], [21, 28], [33, 39], [43.5, 48]].map(([a, b]) => slice(50, 50, 48, a, b)).join('')],
    ['tide', 'Tide', 'wave water sea ocean surf', [18, 41, 64].map((y) => wave(y, 13)).join('')],
    ['crest', 'Crest', 'moon ring tangent echo ripple', [48, 38, 28, 18, 8].map((r) => circle(50, 98 - r, r)).join('')],
    ['arches', 'Arches', 'rainbow bridge arc architecture', [[48, 37], [29, 18], [10, 0.01]].map(([o, i]) => arch(50, 74, o, i)).join('')],
    ['pinwheel', 'Pinwheel', 'spin wind toy quarter rotate', quarter(50, 50, -1, -1, 47) + quarter(97, 3, -1, 1, 47) + quarter(50, 50, 1, 1, 47) + quarter(3, 97, 1, -1, 47)],
    ['tiles', 'Tiles', 'bauhaus quarter grid block studio', quarter(4, 4, 1, 1, 44) + quarter(96, 48, -1, -1, 44) + quarter(48, 52, -1, 1, 44) + circle(74, 74, 22)],
    ['aperture-mark', 'Aperture', 'camera lens blade shutter photo', each(6, (_, t) => polygon(at(48, t + 0.012), at(48, t + 1 / 6 - 0.012), at(20, t + 1 / 6 + 0.055)))],
    ['burst', 'Burst', 'sun ray star energy light', each(16, (i, t) => polygon(at(15, t), at(i % 2 ? 37 : 49, t - 0.017), at(i % 2 ? 37 : 49, t + 0.017)))],
    ['spark', 'Spark', 'star sparkle shine ai magic', `M50 1C53 32 68 47 99 50C68 53 53 68 50 99C47 68 32 53 1 50C32 47 47 32 50 1Z`],
    ['union', 'Union', 'circle overlap venn partner join', circle(34, 50, 32) + circle(66, 50, 32)],
    ['trefoil', 'Trefoil', 'three circle overlap trinity community', [0, 1 / 3, 2 / 3].map((t) => circle(...at(20, t, 50, 54), 28)).join('')],
    ['links', 'Links', 'ring chain connect network loop', [-1, 1].map((s) => circle(50 + s * 19, 50, 29) + circle(50 + s * 19, 50, 18)).join('')],
    ['cube', 'Cube', 'hexagon box block 3d build', [0, 1, 2].map((i) => {
        const t = i / 3;
        const [ox, oy] = at(2.6, t);
        const move = ([x, y]) => [x + ox - 50, y + oy - 50];
        return polygon([ox, oy], ...[t - 1 / 6, t, t + 1 / 6].map((turn) => move(at(46, turn))));
    }).join('')],
    ['facet', 'Facet', 'diamond square nested gem jewel', [49, 36, 23, 10].map((r) => polygon(...[0, 0.25, 0.5, 0.75].map((t) => at(r, t)))).join('')],
    ['summit', 'Summit', 'mountain peak triangle outdoor climb', polygon([2, 86], [38, 18], [52, 44.5], [30, 86]) + polygon([38, 86], [66, 34], [98, 86])],
    ['ascend', 'Ascend', 'bar chart growth finance rise', [[6, 58, 34], [30, 40, 52], [54, 22, 70], [78, 6, 86]].map(([x, y, h]) => pill(x, y, 16, h)).join('')],
    ['stride', 'Stride', 'slash speed stripe sport motion', [0, 1, 2].map((i) => polygon([22 + i * 26, 12], [42 + i * 26, 12], [24 + i * 26 - 6, 88], [4 + i * 26 - 6, 88])).join('')],
    ['rise', 'Rise', 'chevron arrow up rank forward', [6, 34, 62].map((y) => polygon([50, y], [94, y + 30 - 4], [94, y + 44 - 4], [50, y + 14], [6, y + 44 - 4], [6, y + 30 - 4])).join('')],
    ['signal', 'Signal', 'broadcast radio wifi arc podcast', [[92, 74], [58, 40]].map(([o, i]) => `${M([4, 96 - o])}${A(o, [4 + o, 96])}${L([4 + i, 96])}${A(i, [4, 96 - i], { sweep: 0 })}Z`).join('') + quarter(4, 96, 1, -1, 24)],
    ['halftone', 'Halftone', 'dot spiral gradient data tech', each(12, (i, t) => circle(...at(40, t), 2.6 + i * 0.6)) + each(8, (i, t) => circle(...at(20, t), 1.8 + i * 0.6))],
    ['clover-mark', 'Clover', 'quatrefoil lucky four tile', `${M([50, 26])}${[[74, 50], [50, 74], [26, 50], [50, 26]].map((p) => A(24.5, p, { large: 1 })).join('')}Z${polygon([50, 38], [62, 50], [50, 62], [38, 50])}`],
    ['shift', 'Shift', 'half circle split offset change', 'M46 2A44 44 0 0 0 46 90Z' + 'M54 10A44 44 0 0 1 54 98Z'],
    ['hourglass-mark', 'Hourglass', 'time semicircle bow meet', 'M6 4H94A44 44 0 0 1 6 4ZM6 96H94A44 44 0 0 0 6 96Z'],
    ['sprig', 'Sprig', 'leaf plant grow organic nature', leaf([50, 98], [50, 64], 0.66) + leaf([46, 62], [6, 26], 0.66) + leaf([54, 62], [94, 26], 0.66) + leaf([50, 44], [50, 2], 0.66)],
    ['iris', 'Iris', 'eye vision lens look see', leaf([1, 50], [99, 50], 0.6) + circle(50, 50, 21) + circle(50, 50, 10)],
    ['eclipse', 'Eclipse', 'moon night crescent planet', `${M([64, 6])}${A(46, [94, 62], { large: 1, sweep: 0 })}${A(36, [64, 6])}Z${circle(74, 30, 13)}`],
    ['weave', 'Weave', 'grid textile basket craft pattern', [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ((r + c) % 2 ? [0, 1, 2].map((i) => pill(4 + c * 32 + i * 10, 4 + r * 32, 7, 28)).join('') : [0, 1, 2].map((i) => pill(4 + c * 32, 4 + r * 32 + i * 10, 28, 7)).join('')))).join('')],
    ['hive', 'Hive', 'hexagon honey bee cell team', [[50, 50], ...[0, 1, 2, 3, 4, 5].map((i) => at(31, i / 6 + 1 / 12))].map(([x, y]) => polygon(...[0, 1, 2, 3, 4, 5].map((i) => at(16.5, i / 6, x, y)))).join('')],
    ['compass-mark', 'Bearing', 'compass star north navigate direction', circle(50, 50, 49) + circle(50, 50, 43) + [0, 1, 2, 3].map((i) => polygon(at(38, i / 4), at(11, i / 4 + 1 / 8), [50, 50], at(11, i / 4 - 1 / 8))).join('')],
];
