const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;

export const mix = (a, b, amount = 0.5) => {
    const [from, to] = [channels(a), channels(b)];
    return toHex(from.map((v, i) => v + (to[i] - v) * amount));
};

export const luminance = (hex) => {
    const [r, g, b] = channels(hex).map((v) => {
        const s = v / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
};

/** White or near-black, whichever reads better. Saturated colors lean white. */
export const inkOn = (hex) => (contrast(hex, '#ffffff') >= 2.6 ? '#ffffff' : '#111214');

/** A neighbouring hue, a little deeper or lighter so a gradient has range. */
export const companion = (hex) => {
    const [r, g, b] = channels(hex).map((v) => v / 255);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    const l = (max + min) / 2;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    let h = 0;
    if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 390) % 360;
    const light = l > 0.55 ? l - 0.16 : l + 0.14;
    const a = s * Math.min(light, 1 - light);
    const f = (n) => {
        const k = (n + h / 30) % 12;
        return 255 * (light - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
    };
    return toHex([f(0), f(8), f(4)]);
};
