import { ICON_LIBRARY } from '../constants/data';
import { getMonogram, getProcessedText } from '../utils/helpers';

const LogoSVG = ({ state }) => {
    const isStacked = state.layout === 'stacked';
    const isHorizontal = state.layout === 'horizontal';
    const isTower = state.layout === 'tower';
    const hasTagline = state.showText && state.tagline.trim() !== '';

    // DYNAMIC WIDTH CALCULATION WITH EXTRA BUFFER
    const nameLen = state.text.length;
    const taglineLen = state.tagline.length;
    const kerningBuffer = Math.max(0, state.letterSpacing * nameLen);
    const taglineKerningBuffer = Math.max(0, state.taglineSpacing * (taglineLen / 2));

    const textWidthEstimate = Math.max(nameLen * (isStacked ? 40 : 45), taglineLen * 14) + kerningBuffer + taglineKerningBuffer;

    let viewBoxWidth = 500;
    let viewBoxHeight = 500;

    if (!state.showText) {
        viewBoxWidth = 500;
    } else if (isHorizontal) {
        viewBoxWidth = Math.max(850, 300 + textWidthEstimate + 150);
    } else if (isStacked || isTower) {
        viewBoxWidth = Math.max(500, textWidthEstimate + 200);
    }

    const centerX = viewBoxWidth / 2;
    const centerY = viewBoxHeight / 2;
    const iconSize = !state.showText ? 280 : (isStacked ? 180 : 140);

    let startX = centerX;
    let anchor = 'middle';
    if (isStacked || isTower) {
        if (state.alignment === 'left') { startX = 80; anchor = 'start'; }
        if (state.alignment === 'right') { startX = viewBoxWidth - 80; anchor = 'end'; }
    }

    const iconX = !state.showText ? centerX - iconSize / 2 : (isStacked ? (state.alignment === 'left' ? 80 : state.alignment === 'right' ? viewBoxWidth - iconSize - 80 : centerX - iconSize / 2) : 80);
    const iconY = !state.showText ? centerY - iconSize / 2 : (isStacked ? centerY - iconSize - 25 : centerY - iconSize / 2);

    const textX = isStacked || isTower ? startX : iconX + iconSize + 55;
    const textY = isStacked ? centerY + 65 : (isTower ? centerY + 85 : (hasTagline ? centerY - 5 : centerY));
    const taglineY = textY + (isStacked ? 55 : 60);

    const currentIcon = ICON_LIBRARY.find(i => i.id === state.iconId) || ICON_LIBRARY[0];
    const gradId = `grad-main-${Math.random().toString(36).substr(2, 5)}`;
    const displayText = getProcessedText(state.text, state.textCase);
    const brandColor = state.useGradient ? `url(#${gradId})` : state.primary;
    const symbolColor = state.isFilled ? '#ffffff' : brandColor;
    const dashPattern = state.isDashed ? `${state.dashLength} ${state.dashLength}` : 'none';

    const getContainerPath = (type, radius, stroke, fill = 'none', dash = 'none') => {
        const p = { fill, strokeWidth: stroke, strokeDasharray: dash };
        switch (type) {
            case 'circle': return <circle cx="100" cy="100" r="95" {...p} />;
            case 'squircle': return <rect x={stroke / 2} y={stroke / 2} width={200 - stroke} height={200 - stroke} rx={radius * 2} ry={radius * 2} {...p} />;
            case 'shield': return <path d="M100 0 L180 30 V110 C180 160 140 190 100 200 C60 190 20 160 20 110 V30 Z" {...p} />;
            default: return null;
        }
    };

    return (
        <svg viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`} className="w-full h-full transition-all duration-300" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id={gradId} gradientTransform={`rotate(${state.gradientAngle})`}>
                    <stop offset="0%" stopColor={state.primary} />
                    <stop offset="100%" stopColor={state.secondary} />
                </linearGradient>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="8" stdDeviation="6" floodOpacity="0.15" />
                </filter>
            </defs>

            <g filter={state.showShadow ? "url(#shadow)" : "none"}>
                <g transform={`translate(${iconX + state.symbolOffsetX}, ${iconY + state.symbolOffsetY})`}>
                    {state.shape !== 'none' && (
                        <g transform={`scale(${iconSize / 200})`} stroke={brandColor}>
                            {getContainerPath(state.shape, state.borderRadius, state.containerStroke, state.isFilled ? brandColor : 'none', dashPattern)}
                        </g>
                    )}

                    <g transform={`translate(${iconSize * 0.5}, ${iconSize * 0.5}) rotate(${state.iconRotation}) scale(${state.flipH ? -1 : 1}, ${state.flipV ? -1 : 1}) translate(${-iconSize * 0.5}, ${-iconSize * 0.5})`}>
                        <g transform={`translate(${iconSize / 2}, ${iconSize / 2}) scale(${state.symbolScale * (iconSize / 24)}) translate(-12, -12)`}>
                            {state.mode === 'icon' ? (
                                <path d={currentIcon.path} fill="none" stroke={symbolColor} strokeWidth={state.strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
                            ) : (
                                <text x="12" y="13.5" fontSize={getMonogram(state.text).length > 1 ? "14" : "18"} fontFamily={state.font} fontWeight="900" fill={symbolColor} textAnchor="middle" dominantBaseline="middle">{getMonogram(state.text)}</text>
                            )}
                        </g>
                    </g>

                    {state.showGoldenRatio && (
                        <g transform={`scale(${iconSize / 200})`} opacity="0.4" stroke={state.primary} fill="none" strokeWidth="0.8" pointerEvents="none">
                            <circle cx="100" cy="100" r="100" /><circle cx="100" cy="100" r="61.8" /><circle cx="100" cy="100" r="38.2" /><line x1="100" y1="0" x2="100" y2="200" /><line x1="0" y1="100" x2="200" y2="100" /><rect x="0" y="0" width="200" height="200" />
                        </g>
                    )}
                </g>

                {state.showText && (
                    <g>
                        <text x={textX} y={textY} fontFamily={state.font} fontSize={isStacked || isTower ? 55 : 65} fontWeight={state.nameWeight} fill={brandColor} textAnchor={isStacked || isTower ? anchor : 'start'} dominantBaseline="middle" letterSpacing={state.letterSpacing}>
                            {displayText}
                        </text>
                        {hasTagline && (
                            <text x={textX} y={taglineY} fontFamily={state.font} fontSize={isStacked || isTower ? 14 : 16} fontWeight={state.taglineWeight} fill={state.primary} textAnchor={isStacked || isTower ? anchor : 'start'} opacity="0.7" dominantBaseline="middle" letterSpacing={state.taglineSpacing}>
                                {state.tagline}
                            </text>
                        )}
                    </g>
                )}
            </g>
        </svg>
    );
};

export default LogoSVG;
