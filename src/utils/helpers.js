/**
 * Generate a monogram from text (first letter of each word, max 2)
 */
export const getMonogram = (text) => {
    return text.trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase();
};

/**
 * Process text case based on textCase setting
 */
export const getProcessedText = (txt, textCase) => {
    if (textCase === 'uppercase') return txt.toUpperCase();
    if (textCase === 'lowercase') return txt.toLowerCase();
    return txt.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase());
};

/**
 * Convert hex color to HSL
 */
export const hexToHsl = (H) => {
    let r = 0, g = 0, b = 0;
    if (H.length === 4) {
        r = "0x" + H[1] + H[1];
        g = "0x" + H[2] + H[2];
        b = "0x" + H[3] + H[3];
    } else if (H.length === 7) {
        r = "0x" + H[1] + H[2];
        g = "0x" + H[3] + H[4];
        b = "0x" + H[5] + H[6];
    }
    r /= 255; g /= 255; b /= 255;
    let cmin = Math.min(r, g, b), cmax = Math.max(r, g, b), delta = cmax - cmin, h = 0, s = 0, l = (cmax + cmin) / 2;
    if (delta === 0) h = 0;
    else if (cmax === r) h = ((g - b) / delta) % 6;
    else if (cmax === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
    h = Math.round(h * 60); if (h < 0) h += 360;
    s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
    return { h, s: +(s * 100).toFixed(1), l: +(l * 100).toFixed(1) };
};

/**
 * Convert HSL to hex color
 */
export const hslToHex = (h, s, l) => {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = n => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
};

/**
 * Generate analogous color palette
 */
export const generateAnalogousPalette = (primaryHex) => {
    const current = hexToHsl(primaryHex);
    return hslToHex((current.h + 30) % 360, Math.min(100, current.s + 5), Math.max(20, current.l - 10));
};

/**
 * Download SVG from element
 */
export const downloadSVG = (elementId, filename) => {
    const svgElement = document.getElementById(elementId).querySelector('svg').outerHTML;
    const blob = new Blob([svgElement], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.svg`;
    link.click();
    URL.revokeObjectURL(url);
};

/**
 * Export raster image (PNG/WebP)
 */
export const exportRaster = (elementId, filename, format) => {
    const svgContainer = document.getElementById(elementId);
    const svgElement = svgContainer.querySelector('svg');
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    const svgRect = svgElement.viewBox.baseVal;
    const scale = 5;
    canvas.width = svgRect.width * scale;
    canvas.height = svgRect.height * scale;

    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL(`image/${format}`, 0.9);
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `${filename}.${format}`;
        link.click();
        URL.revokeObjectURL(url);
    };
    img.src = url;
};
