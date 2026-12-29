import { useEffect, useRef, useState } from 'react';
import { FONTS, nearestWeight } from '../logo/catalog.js';
import { applyCase, setLine } from '../logo/text.js';
import { fontFor, loadFonts } from '../lib/fonts.js';

/** One family showing the user's own name, loaded once it scrolls near. */
function Sample({ font, text, weight, selected, onChoose }) {
    const button = useRef(null);
    const [near, setNear] = useState(false);
    const [line, setLineState] = useState(null);

    useEffect(() => {
        const watch = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setNear(true);
        }, { rootMargin: '120px' });
        watch.observe(button.current);
        return () => watch.disconnect();
    }, []);

    useEffect(() => {
        if (!near) return;
        let current = true;
        loadFonts([[font.id, weight, `H${text}`]])
            .then(() => {
                if (current) setLineState(setLine(text, { font: (char) => fontFor(font.id, weight, char), cap: 100 }));
            })
            .catch(() => {}); // The name underneath still identifies it.
        return () => {
            current = false;
        };
    }, [near, font.id, text, weight]);

    const box = line?.box;
    return (
        <button ref={button} type="button" aria-pressed={selected} onClick={onChoose}>
            <svg viewBox={box ? `${box.x} -118 ${box.w} 160` : '0 0 1 1'} preserveAspectRatio="xMinYMid meet" aria-hidden="true">
                {box && <path d={line.d} />}
            </svg>
            <span>{font.name}</span>
        </button>
    );
}

export default function FontPicker({ settings, onChange }) {
    const text = applyCase(settings.name.trim(), settings.letterCase).slice(0, 14).trim() || 'Your name';
    return (
        <div className="fonts" role="group" aria-label="Typeface">
            {FONTS.map((font) => (
                <Sample
                    key={font.id}
                    font={font}
                    text={text}
                    weight={nearestWeight(font.id, 700)}
                    selected={settings.font === font.id}
                    onChoose={() => onChange(font.id)}
                />
            ))}
        </div>
    );
}
