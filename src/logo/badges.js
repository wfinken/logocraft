/** Badge outlines in a 100 × 100 square. */
const point = (x, y) => `${+x.toFixed(2)} ${+y.toFixed(2)}`;

const superellipse = (power) => {
    const points = Array.from({ length: 96 }, (_, i) => {
        const a = (i / 96) * Math.PI * 2;
        const bend = (v) => Math.sign(v) * Math.abs(v) ** (2 / power);
        return [50 + 50 * bend(Math.cos(a)), 50 + 50 * bend(Math.sin(a))];
    });
    // Smooth the samples with quadratic curves through their midpoints.
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const first = mid(points[95], points[0]);
    return `M${point(...first)}${points.map((p, i) => `Q${point(...p)} ${point(...mid(p, points[(i + 1) % 96]))}`).join('')}Z`;
};
const squircle = superellipse(4.4);

const roundedPolygon = (points, radius) => {
    const toward = (a, b, distance) => {
        const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
        return [a[0] + ((b[0] - a[0]) * distance) / length, a[1] + ((b[1] - a[1]) * distance) / length];
    };
    return `${points.map((p, i) => {
        const before = points.at(i - 1);
        const after = points[(i + 1) % points.length];
        return `${i ? 'L' : 'M'}${point(...toward(p, before, radius))}Q${point(...p)} ${point(...toward(p, after, radius))}`;
    }).join('')}Z`;
};
const hexagon = roundedPolygon(
    Array.from({ length: 6 }, (_, i) => [50 + 50 * Math.sin((i * Math.PI) / 3), 50 - 50 * Math.cos((i * Math.PI) / 3)]),
    7,
);

const seal = (() => {
    const lobes = 12;
    const at = (i) => [50 + 43.4 * Math.sin((i / lobes) * Math.PI * 2), 50 - 43.4 * Math.cos((i / lobes) * Math.PI * 2)];
    const r = 43.4 * Math.sin(Math.PI / lobes) * 1.06;
    return `M${point(...at(0))}${Array.from({ length: lobes }, (_, i) => `A${+r.toFixed(2)} ${+r.toFixed(2)} 0 0 1 ${point(...at(i + 1))}`).join('')}Z`;
})();

const square = (corner) => {
    const r = Math.min(50, corner);
    const turn = (x, y) => (r ? `A${r} ${r} 0 0 1 ${x} ${y}` : '');
    return `M${r} 0H${100 - r}${turn(100, r)}V${100 - r}${turn(100 - r, 100)}H${r}${turn(0, 100 - r)}V${r}${turn(r, 0)}Z`;
};

export const BADGES = [
    ['none', 'None'],
    ['circle', 'Circle'],
    ['square', 'Square'],
    ['squircle', 'Squircle'],
    ['hexagon', 'Hexagon'],
    ['shield', 'Shield'],
    ['arch', 'Arch'],
    ['seal', 'Seal'],
];

export function badgePath(badge, corner) {
    switch (badge) {
        case 'circle': return 'M0 50A50 50 0 0 1 100 50A50 50 0 0 1 0 50Z';
        case 'square': return square(corner);
        case 'squircle': return squircle;
        case 'hexagon': return hexagon;
        case 'shield': return 'M50 0C62 8 76 12 92 13V48C92 74 74 91 50 100C26 91 8 74 8 48V13C24 12 38 8 50 0Z';
        case 'arch': return 'M10 40A40 40 0 0 1 90 40V94A6 6 0 0 1 84 100H16A6 6 0 0 1 10 94Z';
        case 'seal': return seal;
        default: return null;
    }
}

/** Where a symbol sits comfortably inside each badge: size and drop. */
export const BADGE_ROOM = {
    circle: [0.56, 0],
    square: [0.62, 0],
    squircle: [0.62, 0],
    hexagon: [0.54, 0],
    shield: [0.5, -2],
    arch: [0.52, 3],
    seal: [0.52, 0],
};
