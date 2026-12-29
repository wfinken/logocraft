import { useMemo } from 'react';
import { frameBox, toSvg } from '../logo/draw.js';
import { contrast } from '../logo/color.js';
import { Art } from './controls.jsx';

const PHI = 0.618034;
const VIEW = { margin: 0.04 };

/** Cap lines, baselines, bounds and golden-ratio circles. Never exported. */
function Guides({ drawing, color }) {
    const frame = frameBox(drawing, VIEW);
    const { ink, symbol, lines } = drawing.guides;
    const far = frame.w * 4;
    const across = (y) => <path key={`h${y}`} d={`M${frame.x - far} ${y}h${far * 2 + frame.w}`} />;
    const down = (x) => <path key={`v${x}`} d={`M${x} ${frame.y - far}v${far * 2 + frame.h}`} />;
    const radius = symbol && Math.max(symbol.w, symbol.h) / 2;
    return (
        <svg className="guides" viewBox={`${frame.x} ${frame.y} ${frame.w} ${frame.h}`} stroke={color} aria-hidden="true">
            {[ink.y, ink.y + ink.h, ...lines].map(across)}
            {[ink.x, ink.x + ink.w].map(down)}
            {symbol && [1, PHI, PHI * PHI].map((share) => (
                <circle key={share} cx={symbol.x + symbol.w / 2} cy={symbol.y + symbol.h / 2} r={radius * share} />
            ))}
        </svg>
    );
}

export default function Canvas({ drawing, settings, guides }) {
    const svg = useMemo(() => toSvg(drawing, VIEW), [drawing]);
    const { w, h } = frameBox(drawing, VIEW);
    const paper = settings.background === 'color' ? settings.paper : '#ffffff';
    return (
        <div className="canvas">
            <div className="fit" style={{ '--ratio': w / h }}>
                <Art svg={svg} label={`${settings.name.trim() || 'Untitled'} logo`} />
                {guides && <Guides drawing={drawing} color={contrast(paper, '#d6006e') > 2.2 ? '#d6006e' : '#ffffff'} />}
            </div>
        </div>
    );
}
