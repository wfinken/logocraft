import svgpath from 'svgpath';
import { symbolById, nearestWeight } from './catalog.js';
import { BADGE_ROOM, badgePath } from './badges.js';
import { inkOn, mix } from './color.js';
import { applyCase, monogram, setLine, union } from './text.js';

/**
 * Draws a logo as plain SVG shapes. The name's capitals are 100 units tall and
 * everything else is sized from that. The result has no transforms, fonts or
 * outside references, so it opens the same everywhere.
 */

const CAP = 100;
const round = (value) => +value.toFixed(2);
const bake = (d, matrix) => svgpath(d).matrix(matrix).round(2).toString();
const move = (d, x, y) => svgpath(d).translate(x, y).round(2).toString();
const shifted = (box, x, y) => box && { ...box, x: box.x + x, y: box.y + y };

/** Every font a design needs, as [family, weight, text]. */
export function fontsNeeded(settings) {
    const name = applyCase(settings.name, settings.letterCase);
    const { family, weight } = taglineFace(settings);
    return [
        [settings.font, nearestWeight(settings.font, settings.weight), `H${name}${monogram(settings)}`],
        [family, weight, `H${settings.tagline}`],
    ];
}

function taglineFace(settings) {
    const family = settings.taglineFont === 'match' ? settings.font : settings.taglineFont;
    return { family, weight: nearestWeight(family, settings.taglineWeight) };
}

function gradient(id, { x, y, w, h }, settings) {
    // The CSS convention: 0° points up, and the ends touch the box's corners.
    const a = (settings.angle * Math.PI) / 180;
    const [dx, dy] = [Math.sin(a), -Math.cos(a)];
    const reach = (Math.abs(w * dx) + Math.abs(h * dy)) / 2;
    const [cx, cy] = [x + w / 2, y + h / 2];
    return (
        `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${round(cx - dx * reach)}" y1="${round(cy - dy * reach)}" x2="${round(cx + dx * reach)}" y2="${round(cy + dy * reach)}">` +
        `<stop stop-color="${settings.primary}"/><stop offset="1" stop-color="${settings.secondary}"/></linearGradient>`
    );
}

/** The symbol and its badge, inside a square of `size` with its corner at 0, 0. */
function layoutSymbol(settings, size, fonts) {
    const badge = badgePath(settings.badge, settings.corner);
    const [room, drop] = badge ? BADGE_ROOM[settings.badge] : [1, 0];
    const inner = size * room * (settings.symbolScale / 100);

    let art;
    if (settings.symbolKind === 'monogram') {
        const weight = nearestWeight(settings.font, settings.weight);
        const line = setLine(monogram(settings), {
            font: (char) => fonts(settings.font, weight, char),
            cap: CAP,
            tracking: settings.tracking,
        });
        const box = line.box ?? { x: 0, y: -CAP, w: CAP, h: CAP };
        art = { d: line.d, box, scale: Math.min((inner * 0.86) / box.h, (inner * 1.12) / box.w) };
    } else {
        const { d, box: [x, y, w, h], line } = symbolById(settings.symbol);
        const pad = line ? settings.stroke / 2 : 0;
        const box = { x: x - pad, y: y - pad, w: w + pad * 2, h: h + pad * 2 };
        art = { d, box, line, evenOdd: !line, scale: inner / Math.max(box.w, box.h) };
    }

    const turn = (settings.rotation * Math.PI) / 180;
    const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
    const [sx, sy] = [art.scale * (settings.flipX ? -1 : 1), art.scale * (settings.flipY ? -1 : 1)];
    const matrix = [cos * sx, sin * sx, -sin * sy, cos * sy, 0, 0];
    const [ax, ay] = [art.box.x + art.box.w / 2, art.box.y + art.box.h / 2];
    const cx = size * (0.5 + settings.offsetX / 100);
    const cy = size * (0.5 + drop / 100 + settings.offsetY / 100);
    matrix[4] = cx - (matrix[0] * ax + matrix[2] * ay);
    matrix[5] = cy - (matrix[1] * ax + matrix[3] * ay);

    const [hw, hh] = [(art.box.w * art.scale) / 2, (art.box.h * art.scale) / 2];
    const [rw, rh] = [Math.abs(cos) * hw + Math.abs(sin) * hh, Math.abs(sin) * hw + Math.abs(cos) * hh];
    const symbolBox = { x: cx - rw, y: cy - rh, w: rw * 2, h: rh * 2 };

    let frame = null;
    if (badge) {
        const border = settings.badgeStyle === 'outline' ? (settings.border / 100) * size : 0;
        const scale = (size - border) / 100;
        const [x, y, r, b] = { shield: [8, 0, 92, 100], arch: [10, 0, 90, 100], hexagon: [6.7, 0, 93.3, 100] }[settings.badge] ?? [0, 0, 100, 100];
        frame = {
            d: bake(badge, [scale, 0, 0, scale, border / 2, border / 2]),
            border,
            box: { x: x * scale, y: y * scale, w: (r - x) * scale + border, h: (b - y) * scale + border },
        };
    }

    return {
        d: bake(art.d, matrix),
        line: art.line,
        evenOdd: art.evenOdd,
        stroke: round(settings.stroke * art.scale),
        frame,
        box: frame ? union([frame.box, symbolBox]) : symbolBox,
    };
}

function layoutText(settings, fonts) {
    const weight = nearestWeight(settings.font, settings.weight);
    const name = applyCase(settings.name, settings.letterCase).trim();
    const tagline = settings.tagline.trim();
    const words = settings.wrap ? name.split(/\s+/) : [name];
    const lowercase = name !== name.toLocaleUpperCase();
    const leading = CAP * (lowercase ? 1.5 : 1.28);

    const lines = words
        .filter(Boolean)
        .map((word) => setLine(word, { font: (char) => fonts(settings.font, weight, char), cap: CAP, tracking: settings.tracking }))
        .filter((line) => line.box)
        .map((line, i) => ({ ...line, y: CAP + i * leading }));

    let small = null;
    if (tagline) {
        const face = taglineFace(settings);
        const cap = (CAP * settings.taglineSize) / 100;
        const last = lines.at(-1);
        // Clear the descenders the last line actually has.
        const under = last ? last.y + Math.max(0, last.box.y + last.box.h) * 0.8 : -CAP * 0.35;
        const line = setLine(tagline, {
            font: (char) => fonts(face.family, face.weight, char),
            cap,
            tracking: settings.taglineTracking,
            fit: settings.taglineFit ? Math.max(0, ...lines.map((l) => l.box.w)) : 0,
        });
        if (line.box) small = { ...line, y: under + CAP * 0.35 + cap };
    }

    const all = small ? [...lines, small] : lines;
    if (!all.length) return null;
    const width = Math.max(...all.map((line) => line.box.w));
    const align = settings.layout === 'inline' ? (settings.side === 'left' ? 'left' : 'right') : settings.align;
    const place = (line) => {
        const free = width - line.box.w;
        const x = (align === 'left' ? 0 : align === 'right' ? free : free / 2) - line.box.x;
        return { d: line.d, x, y: line.y, box: shifted(line.box, x, line.y), baseline: line.y, top: line.y - line.cap };
    };
    return {
        lines: lines.map(place),
        tagline: small && place(small),
        width,
        // Cap line to last baseline, which is what the eye centers on.
        top: all[0].y - all[0].cap,
        bottom: all.at(-1).y,
        rows: all.length,
    };
}

/**
 * @param settings the design
 * @param fonts    (family, weight, char) => parsed font or null
 * @param options  `mono` draws in one color, `part` limits it to 'symbol',
 *                 `id` keeps ids apart when several drawings share a page
 */
export function drawLogo(settings, fonts, { mono = null, part = settings.content, id = 'logo' } = {}) {
    let text = part === 'symbol' ? null : layoutText(settings, fonts);
    const withSymbol = part !== 'name' || !text;

    const stacked = settings.layout === 'stacked';
    const textHeight = text ? text.bottom - text.top : 0;
    const base = !text ? 300 : stacked ? 230 : Math.min(420, Math.max(150, textHeight * (text.rows > 1 ? 1.16 : 1.7)));
    const size = base * (settings.symbolSize / 100);
    const symbol = withSymbol ? layoutSymbol(settings, size, fonts) : null;

    // Put the text at the origin and the symbol beside or above it.
    let at = [0, 0];
    if (symbol && text) {
        const gap = settings.gap;
        if (stacked) {
            const free = text.width - symbol.box.w;
            const x = settings.align === 'left' ? 0 : settings.align === 'right' ? free : free / 2;
            const inkTop = Math.min(...[...text.lines, text.tagline].filter(Boolean).map((line) => line.box.y));
            at = [x - symbol.box.x, inkTop - gap - symbol.box.h - symbol.box.y];
        } else {
            const x = settings.side === 'left' ? -gap - symbol.box.w : text.width + gap;
            at = [x - symbol.box.x, (text.top + text.bottom) / 2 - symbol.box.h / 2 - symbol.box.y];
        }
    }

    const defs = [];
    const body = [];
    const symbolBox = symbol && shifted(symbol.box, ...at);

    if (symbol) {
        let paint = mono;
        if (!mono) {
            paint = settings.fill === 'gradient' ? `url(#${id}-a)` : settings.primary;
            if (settings.fill === 'gradient') defs.push(gradient(`${id}-a`, symbolBox, settings));
        }
        const d = move(symbol.d, ...at);
        const draw = (color) =>
            symbol.line
                ? `<path d="${d}" fill="none" stroke="${color}" stroke-width="${symbol.stroke}" stroke-linecap="round" stroke-linejoin="round"/>`
                : `<path d="${d}" fill="${color}"${symbol.evenOdd ? ' fill-rule="evenodd"' : ''}/>`;

        if (!symbol.frame) {
            body.push(draw(paint));
        } else {
            const frame = move(symbol.frame.d, ...at);
            if (settings.badgeStyle === 'outline') {
                const { border } = symbol.frame;
                const dash = settings.dashed ? ` stroke-dasharray="${round(border * 0.01)} ${round(border * 2.2)}" stroke-linecap="round"` : '';
                if (border) body.push(`<path d="${frame}" fill="none" stroke="${paint}" stroke-width="${round(border)}" stroke-linejoin="round"${dash}/>`);
                body.push(draw(paint));
            } else if (settings.cutout || mono) {
                if (symbol.evenOdd) {
                    // One shape with a real hole in it.
                    body.push(`<path d="${frame}${d}" fill="${paint}" fill-rule="evenodd"/>`);
                } else {
                    const { x, y, w, h } = symbolBox;
                    defs.push(
                        `<mask id="${id}-m" maskUnits="userSpaceOnUse" x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}">` +
                        `<path d="${frame}" fill="#fff"/>${draw('#000')}</mask>`,
                    );
                    body.push(`<path d="${frame}" fill="${paint}" mask="url(#${id}-m)"/>`);
                }
            } else {
                const ground = settings.fill === 'gradient' ? mix(settings.primary, settings.secondary, 0.4) : settings.primary;
                body.push(`<path d="${frame}" fill="${paint}"/>`, draw(inkOn(ground)));
            }
        }
    }

    if (text) {
        const nameBox = union(text.lines.map((line) => line.box));
        const paintFor = (choice, box, key) => {
            if (mono) return mono;
            if (choice !== 'symbol') return settings.ink;
            if (settings.fill !== 'gradient') return settings.primary;
            defs.push(gradient(`${id}-${key}`, box, settings));
            return `url(#${id}-${key})`;
        };
        if (text.lines.length) {
            const d = text.lines.map((line) => move(line.d, line.x, line.y)).join('');
            body.push(`<path d="${d}" fill="${paintFor(settings.namePaint, nameBox, 'b')}"/>`);
        }
        if (text.tagline) {
            const { d, x, y, box } = text.tagline;
            body.push(`<path d="${move(d, x, y)}" fill="${paintFor(settings.taglinePaint, box, 'c')}"/>`);
        }
    }

    const ink = union([symbolBox, ...(text ? [...text.lines, text.tagline].filter(Boolean).map((line) => line.box) : [])]);
    let box = ink;
    let content = body.join('');
    if (settings.shadow && !mono) {
        const blur = Math.max(ink.w, ink.h) * 0.012;
        const reach = blur * 4;
        box = { x: ink.x - reach, y: ink.y - reach * 0.6, w: ink.w + reach * 2, h: ink.h + reach * 1.9 };
        defs.push(
            `<filter id="${id}-s" filterUnits="userSpaceOnUse" x="${round(box.x)}" y="${round(box.y)}" width="${round(box.w)}" height="${round(box.h)}" color-interpolation-filters="sRGB">` +
            `<feDropShadow dx="0" dy="${round(blur * 1.2)}" stdDeviation="${round(blur)}" flood-color="#000" flood-opacity=".28"/></filter>`,
        );
        content = `<g filter="url(#${id}-s)">${content}</g>`;
    }

    return {
        markup: `${defs.length ? `<defs>${defs.join('')}</defs>` : ''}${content}`,
        box,
        guides: { ink, symbol: symbolBox, lines: text ? [...text.lines, text.tagline].filter(Boolean).flatMap((l) => [l.top, l.baseline]) : [] },
    };
}

/** Grow a drawing's box by `margin` (a share of its short side) and shape it. */
export function frameBox({ box }, { margin = 0, ratio = 0 } = {}) {
    const pad = Math.min(box.w, box.h) * margin;
    let [w, h] = [box.w + pad * 2, box.h + pad * 2];
    if (ratio) {
        if (w / h > ratio) h = w / ratio;
        else w = h * ratio;
    }
    return { x: box.x + box.w / 2 - w / 2, y: box.y + box.h / 2 - h / 2, w, h };
}

const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** A complete SVG file. */
export function toSvg(drawing, { margin, ratio, background, width, title } = {}) {
    const { x, y, w, h } = frameBox(drawing, { margin, ratio });
    const view = [x, y, w, h].map(round);
    const size = width ? ` width="${width}" height="${Math.max(1, Math.round((width * h) / w))}"` : '';
    return (
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view.join(' ')}"${size}${title ? ' role="img"' : ''}>` +
        (title ? `<title>${escape(title)}</title>` : '') +
        (background ? `<rect x="${view[0]}" y="${view[1]}" width="${view[2]}" height="${view[3]}" fill="${background}"/>` : '') +
        `${drawing.markup}</svg>`
    );
}
