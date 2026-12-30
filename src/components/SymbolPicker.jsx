import { useMemo, useState } from 'react';
import { SYMBOLS, SYMBOL_GROUPS } from '../logo/catalog.js';
import { Select } from './controls.jsx';

const GROUPS = [['all', 'All'], ...SYMBOL_GROUPS.map((group) => [group, group])];

export default function SymbolPicker({ value, onChange }) {
    const [query, setQuery] = useState('');
    const [group, setGroup] = useState('all');

    const found = useMemo(() => {
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        return SYMBOLS.filter((symbol) => {
            if (group !== 'all' && symbol.group !== group) return false;
            const text = `${symbol.name} ${symbol.words} ${symbol.group}`.toLowerCase();
            return words.every((word) => text.includes(word));
        });
    }, [query, group]);

    return (
        <div className="picker">
            <div className="picker-row">
                <input
                    type="search"
                    value={query}
                    placeholder="Search symbols"
                    aria-label="Search symbols"
                    onChange={(event) => setQuery(event.target.value)}
                />
                <Select label="Symbol group" value={group} options={GROUPS} onChange={setGroup} />
            </div>
            {found.length ? (
                <div className="symbols" role="group" aria-label="Symbols">
                    {found.map(({ id, name, d, line }) => (
                        <button key={id} type="button" title={name} aria-label={name} aria-pressed={value === id} onClick={() => onChange(id)}>
                            <svg viewBox={line ? '0 0 24 24' : '-4 -4 108 108'} aria-hidden="true">
                                <path d={d} className={line ? 'line' : 'solid'} />
                            </svg>
                        </button>
                    ))}
                </div>
            ) : (
                <p className="hint">Nothing matches. Try a broader word, or choose All.</p>
            )}
        </div>
    );
}
