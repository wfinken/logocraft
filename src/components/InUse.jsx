import { useMemo } from 'react';
import { toSvg } from '../logo/draw.js';
import { inkOn } from '../logo/color.js';
import { iconOptions } from '../lib/export.js';
import { Art } from './controls.jsx';

/** The logo where it will actually live: cards, screens, tiny sizes, one ink. */
export default function InUse({ draw, settings }) {
    const art = useMemo(() => {
        const make = (id, options, frame) => toSvg(draw({ id, ...options }), frame);
        const symbol = { part: settings.content === 'name' ? 'name' : 'symbol' };
        const small = { ...iconOptions(settings), margin: 0.1 };
        return {
            card: make('card', {}),
            back: make('back', { ...symbol, mono: inkOn(settings.primary) }),
            sign: make('sign', { mono: inkOn(settings.primary) }),
            icon: make('icon', symbol, iconOptions(settings)),
            tab: make('tab', symbol, small),
            black: make('black', { mono: '#111214' }),
            white: make('white', { mono: '#ffffff' }),
            sizes: make('sizes', symbol),
        };
    }, [draw, settings]);

    const name = settings.name.trim() || 'Untitled';
    const paper = settings.background === 'color' ? settings.paper : '#ffffff';

    return (
        <div className="use" tabIndex={0} role="region" aria-label="The logo in use">
            <figure className="tile cards">
                <div className="card back" style={{ background: settings.primary }}><Art svg={art.back} /></div>
                <div className="card" style={{ background: paper }}><Art svg={art.card} label={`${name} business card`} /></div>
            </figure>
            <figure className="tile phone">
                <div className="apps">
                    {Array.from({ length: 8 }, (_, i) => (i === 5
                        ? <div key={i} className="app-icon"><Art svg={art.icon} label={`${name} app icon`} /><span>{name}</span></div>
                        : <div key={i} className="app-icon blank"><i /><b /></div>))}
                </div>
            </figure>
            <figure className="tile sign" style={{ background: settings.primary }}><Art svg={art.sign} label={`${name} in one color on the brand color`} /></figure>
            <figure className="tile browser" style={{ background: paper }}>
                <div className="tabbar">
                    <div className="tab"><Art svg={art.tab} label="Favicon" /><span>{name}</span><em>×</em></div>
                    <div className="tab idle"><i /></div>
                </div>
                <div className="page"><Art svg={art.card} /></div>
            </figure>
            <figure className="tile mono"><Art svg={art.black} label={`${name} in black`} /></figure>
            <figure className="tile mono dark"><Art svg={art.white} label={`${name} in white`} /></figure>
            <figure className="tile sizes" style={{ background: paper, color: settings.ink }}>
                {[64, 32, 16].map((size) => (
                    <div key={size}><div style={{ width: size, height: size }}><Art svg={art.sizes} label={`Symbol at ${size} pixels`} /></div><span>{size}</span></div>
                ))}
            </figure>
        </div>
    );
}
