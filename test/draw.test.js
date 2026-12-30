import assert from 'node:assert/strict';
import test from 'node:test';
import svgpath from 'svgpath';
import bounds from 'svg-path-bounds';
import { BADGES } from '../src/logo/badges.js';
import { DEFAULTS, FONTS, PALETTES, SYMBOLS, nearestWeight } from '../src/logo/catalog.js';
import { contrast } from '../src/logo/color.js';
import { drawLogo, toSvg } from '../src/logo/draw.js';
import { shuffle } from '../src/logo/shuffle.js';
import { applyCase, monogram } from '../src/logo/text.js';
import { fonts } from './fonts.js';

const draw = (patch, options) => drawLogo({ ...DEFAULTS, ...patch }, fonts, options);
const paths = (markup) => [...markup.matchAll(/<path d="([^"]+)"([^>]*)/g)];

/** Every drawn shape, stroke included, must sit inside the reported box. */
function assertInside({ markup, box }, label) {
    assert.ok(!/NaN|undefined|Infinity/.test(markup), `${label}: broken number`);
    for (const [, d, attributes] of paths(markup)) {
        const half = Number(attributes.match(/stroke-width="([\d.]+)"/)?.[1] ?? 0) / 2;
        const [left, top, right, bottom] = bounds(svgpath(d).unarc().abs().toString());
        const slack = 1.5;
        assert.ok(left - half >= box.x - slack && top - half >= box.y - slack, `${label}: spills top left`);
        assert.ok(right + half <= box.x + box.w + slack && bottom + half <= box.y + box.h + slack, `${label}: spills bottom right`);
    }
}

test('layouts keep everything inside the box', () => {
    for (const layout of ['inline', 'stacked']) {
        for (const align of ['left', 'center', 'right']) {
            for (const side of ['left', 'right']) {
                for (const content of ['both', 'symbol', 'name']) {
                    for (const wrap of [false, true]) {
                        const patch = { layout, align, side, content, wrap, name: 'Quiet Harbor Goods' };
                        assertInside(draw(patch), JSON.stringify(patch));
                    }
                }
            }
        }
    }
});

test('badges contain their shape in both styles', () => {
    for (const [badge] of BADGES) {
        for (const badgeStyle of ['solid', 'outline']) {
            for (const symbol of ['horizon', 'sailboat']) {
                assertInside(draw({ badge, badgeStyle, symbol, border: 16 }), `${badge} ${badgeStyle} ${symbol}`);
            }
        }
    }
});

test('every symbol draws, turned and flipped', () => {
    for (const { id } of SYMBOLS) assertInside(draw({ symbol: id, rotation: 30, flipX: true, content: 'symbol' }), id);
});

test('every typeface sets a name', () => {
    for (const { id, weights } of FONTS) {
        for (const weight of weights) assertInside(draw({ font: id, weight }), `${id} ${weight}`);
    }
});

test('the SVG stands alone', () => {
    const svg = toSvg(draw({ badge: 'circle', symbol: 'coffee', cutout: true, shadow: true }), { title: 'A & <B>' });
    assert.ok(!/<text|font-family|href|transform=/.test(svg));
    assert.match(svg, /<title>A &amp; &lt;B&gt;<\/title>/);
    for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(svg.includes(`id="${id}"`), `missing #${id}`);
});

test('one-color versions use one color', () => {
    for (const patch of [{}, { badge: 'square' }, { badge: 'square', symbol: 'coffee' }, { namePaint: 'symbol', shadow: true }]) {
        const { markup } = draw(patch, { mono: '#ffffff' });
        const visible = markup.replace(/<mask.*?<\/mask>/g, '');
        const colors = new Set([...visible.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(([, value]) => value));
        assert.deepEqual([...colors].filter((value) => value !== 'none'), ['#ffffff']);
    }
});

test('empty words still leave a logo', () => {
    assertInside(draw({ name: '', tagline: '' }), 'nothing typed');
    assertInside(draw({ name: '  ', tagline: '', content: 'name' }), 'only spaces');
    assertInside(draw({ name: '', symbolKind: 'monogram' }), 'monogram of nothing');
});

test('the tagline can span the name', () => {
    const { guides } = draw({ content: 'name', taglineFit: true });
    const loose = draw({ content: 'name', taglineFit: false });
    assert.ok(guides.ink.w >= loose.guides.ink.w - 1);
    const [name, tagline] = paths(draw({ content: 'name', taglineFit: true }).markup).map(([, d]) => bounds(d));
    assert.ok(Math.abs(name[0] - tagline[0]) < 1 && Math.abs(name[2] - tagline[2]) < 1);
});

test('capitals and initials', () => {
    assert.equal(applyCase('north & SOUTH-west élan', 'title'), 'North & South-West Élan');
    assert.equal(monogram({ letters: '', name: 'quiet harbor goods' }), 'QH');
    assert.equal(monogram({ letters: 'abcd', name: 'x' }), 'abc');
});

test('palettes are readable', () => {
    for (const { name, paper, ink, primary } of PALETTES) {
        assert.ok(contrast(paper, ink) >= 3.4, `${name} text`);
        assert.ok(contrast(paper, primary) >= 2.6, `${name} symbol`);
    }
});

test('shuffle always gives a drawable design', () => {
    let settings = { ...DEFAULTS };
    for (let i = 0; i < 200; i++) {
        settings = shuffle(settings);
        assert.equal(settings.name, DEFAULTS.name);
        assert.equal(settings.weight, nearestWeight(settings.font, settings.weight));
        assertInside(drawLogo(settings, fonts), JSON.stringify(settings));
    }
});
