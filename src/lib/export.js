import { inkOn } from '../logo/color.js';
import { toSvg } from '../logo/draw.js';

export const MARGIN = 0.18;

export function download(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export const slug = (settings) =>
    settings.name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'logo';

/** Draw an SVG string to an image blob with its long edge at `edge` pixels. */
async function rasterize(drawing, options, edge, type = 'image/png') {
    const [w, h] = toSvg(drawing, options).match(/viewBox="([^"]+)"/)[1].split(' ').slice(2).map(Number);
    const width = Math.max(1, Math.round(w >= h ? edge : (edge * w) / h));
    const url = URL.createObjectURL(new Blob([toSvg(drawing, { ...options, width })], { type: 'image/svg+xml' }));
    try {
        const image = new Image();
        image.src = url;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = Math.max(1, Math.round((width * h) / w));
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        const blob = await new Promise((done) => canvas.toBlob(done, type, 0.95));
        if (!blob) throw new Error('The image was too large for this browser. Try a smaller size.');
        if (blob.type !== type) throw new Error("This browser can't save WebP. Choose PNG instead.");
        return blob;
    } finally {
        URL.revokeObjectURL(url);
    }
}

const paperOf = (settings) => (settings.background === 'color' ? settings.paper : undefined);

const fileOptions = (settings, trim) => ({
    margin: trim ? 0 : MARGIN,
    background: paperOf(settings),
    title: settings.name.trim() || 'Logo',
});

export const svgFile = (settings, draw, trim) => toSvg(draw(), fileOptions(settings, trim));

export async function saveLogo(settings, draw, { format, edge, trim }) {
    const blob = format === 'svg'
        ? new Blob([svgFile(settings, draw, trim)], { type: 'image/svg+xml' })
        : await rasterize(draw(), fileOptions(settings, trim), edge, `image/${format}`);
    download(blob, `${slug(settings)}-logo.${format}`);
}

/** The symbol centered on a square of the background color. */
export const iconOptions = (settings) => ({ margin: 0.24, ratio: 1, background: paperOf(settings) ?? inkOn(settings.primary) });

/** An .ico holding PNG images, which every current browser reads. */
async function ico(blobs) {
    const images = await Promise.all(blobs.map(async ([size, blob]) => [size, new Uint8Array(await blob.arrayBuffer())]));
    const head = 6 + images.length * 16;
    const file = new Uint8Array(head + images.reduce((sum, [, data]) => sum + data.length, 0));
    const view = new DataView(file.buffer);
    view.setUint16(2, 1, true);
    view.setUint16(4, images.length, true);
    let offset = head;
    images.forEach(([size, data], i) => {
        const entry = 6 + i * 16;
        file.set([size, size], entry);
        view.setUint16(entry + 4, 1, true);
        view.setUint16(entry + 6, 32, true);
        view.setUint32(entry + 8, data.length, true);
        view.setUint32(entry + 12, offset, true);
        file.set(data, offset);
        offset += data.length;
    });
    return file;
}

/** Every version a brand needs, in one zip. */
export async function saveKit(settings, draw) {
    const { zipSync, strToU8 } = await import('fflate');
    const name = slug(settings);
    const title = settings.name.trim() || 'Logo';
    const bytes = async (blob) => new Uint8Array(await blob.arrayBuffer());
    const files = {};

    const versions = [['color', null], ['black', '#000000'], ['white', '#ffffff']];
    for (const part of settings.content === 'both' ? ['logo', 'symbol'] : ['logo']) {
        for (const [version, mono] of versions) {
            const drawing = draw({ mono, ...(part === 'symbol' && { part: 'symbol' }) });
            const path = `${part}/${name}-${part}-${version}`;
            files[`${path}.svg`] = strToU8(toSvg(drawing, { title }));
            files[`${path}.png`] = await bytes(await rasterize(drawing, {}, 2048));
        }
    }
    const paper = paperOf(settings);
    if (paper) {
        const options = { margin: MARGIN, background: paper, title };
        files[`logo/${name}-logo-on-background.svg`] = strToU8(toSvg(draw(), options));
        files[`logo/${name}-logo-on-background.png`] = await bytes(await rasterize(draw(), options, 2048));
    }

    const symbol = draw({ part: 'symbol' });
    const icon = iconOptions(settings);
    const small = { ...icon, margin: 0.1 };
    files['icons/favicon.svg'] = strToU8(toSvg(symbol, small));
    files['icons/favicon.ico'] = await ico([[16, await rasterize(symbol, small, 16)], [32, await rasterize(symbol, small, 32)], [48, await rasterize(symbol, small, 48)]]);
    for (const [file, edge] of [['apple-touch-icon', 180], ['icon-192', 192], ['icon-512', 512], ['app-icon-1024', 1024]]) {
        files[`icons/${file}.png`] = await bytes(await rasterize(symbol, icon, edge));
    }

    files['README.txt'] = strToU8(`${title} brand kit

COLORS
Symbol      ${settings.primary}${settings.fill === 'gradient' ? ` to ${settings.secondary}, ${settings.angle} degrees` : ''}
Text        ${settings.ink}${paper ? `\nBackground  ${paper}` : ''}

FILES
logo/    The full logo in color, black and white
symbol/  The symbol on its own, when the logo has one
icons/   Favicons and app icons

The SVG files are outlines, so no fonts are needed. PNG files are transparent
unless their name says "on-background".

FAVICONS
Copy the icons to the root of your site and add this to <head>:

<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
`);
    download(new Blob([zipSync(files, { level: 6 })], { type: 'application/zip' }), `${name}-brand-kit.zip`);
}
