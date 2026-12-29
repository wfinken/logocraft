import { DEFAULTS, FONTS, SYMBOLS } from '../logo/catalog.js';
import { BADGES } from '../logo/badges.js';

const KEY = 'logocraft:settings';
const COLORS = ['primary', 'secondary', 'ink', 'paper'];
const fonts = FONTS.map(({ id }) => id);
const CHOICES = {
    font: fonts,
    taglineFont: ['match', ...fonts],
    symbol: SYMBOLS.map(({ id }) => id),
    badge: BADGES.map(([id]) => id),
};

/** Saved settings over the defaults, ignoring anything unknown or mistyped. */
export function loadSettings() {
    const settings = { ...DEFAULTS };
    try {
        const saved = JSON.parse(localStorage.getItem(KEY)) ?? {};
        for (const key of Object.keys(DEFAULTS)) {
            const value = saved[key];
            if (typeof value !== typeof DEFAULTS[key] || Number.isNaN(value)) continue;
            if (COLORS.includes(key) && !/^#[\da-f]{6}$/i.test(value)) continue;
            if (CHOICES[key] && !CHOICES[key].includes(value)) continue;
            settings[key] = value;
        }
    } catch {
        // Storage is blocked or corrupt; the defaults are fine.
    }
    return settings;
}

export function saveSettings(settings) {
    try {
        localStorage.setItem(KEY, JSON.stringify(settings));
    } catch {
        // Private browsing or a full quota; settings just won't persist.
    }
}
