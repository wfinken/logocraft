import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULTS } from './logo/catalog.js';
import { inkOn } from './logo/color.js';
import { drawLogo, fontsNeeded } from './logo/draw.js';
import { shuffle } from './logo/shuffle.js';
import { fontFor, loadFonts } from './lib/fonts.js';
import { useHistory } from './lib/history.js';
import { loadSettings, saveSettings } from './lib/settings-store.js';
import { saveKit, saveLogo, svgFile } from './lib/export.js';
import Canvas from './components/Canvas.jsx';
import Dock from './components/Dock.jsx';
import ExportPanel from './components/ExportPanel.jsx';
import InUse from './components/InUse.jsx';
import Inspector from './components/Inspector.jsx';

const EDITABLE = 'input:not([type="range"], [type="checkbox"], [type="radio"], [type="color"]), textarea';

export default function App() {
    const history = useHistory(loadSettings);
    const { value: settings, change, undo, redo } = history;
    const [ready, setReady] = useState(null); // the latest settings whose fonts are loaded
    const [view, setView] = useState('logo');
    const [guides, setGuides] = useState(false);
    const [tab, setTab] = useState('name');
    const [busy, setBusy] = useState(null);
    const [message, setMessage] = useState(null);
    const [missing, setMissing] = useState(null); // letters the typeface lacks

    const set = useCallback((patch) => change((current) => ({ ...current, ...patch })), [change]);

    useEffect(() => saveSettings(settings), [settings]);

    // Typefaces arrive on demand; the last complete drawing stays up meanwhile.
    useEffect(() => {
        let current = true;
        loadFonts(fontsNeeded(settings))
            .then(([gap]) => {
                if (!current) return;
                setReady(settings);
                setMissing(gap ? `${gap.font} has no ${gap.characters}. Try another typeface.` : null);
            })
            .catch(() => {
                if (current) setMessage("That typeface couldn't be loaded. Check your connection and try again.");
            });
        return () => {
            current = false;
        };
    }, [settings]);

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => setMessage(null), 5000);
        return () => clearTimeout(timer);
    }, [message]);

    useEffect(() => {
        const onKey = (event) => {
            if (!(event.metaKey || event.ctrlKey) || event.altKey || event.target.closest?.(EDITABLE)) return;
            const key = event.key.toLowerCase();
            if (key !== 'z' && key !== 'y') return;
            event.preventDefault();
            if (key === 'y' || event.shiftKey) redo();
            else undo();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [undo, redo]);

    const draw = useCallback((options) => drawLogo(ready, fontFor, options), [ready]);
    const drawing = useMemo(() => ready && draw(), [ready, draw]);

    const run = async (kind, work) => {
        if (!ready || busy) return;
        setBusy(kind);
        try {
            await work();
        } catch (error) {
            console.error(error);
            setMessage(error.message || 'That export failed. Try a smaller size.');
        } finally {
            setBusy(null);
        }
    };

    const paper = settings.background === 'color' ? settings.paper : null;

    return (
        <div className="app" style={{ '--accent': settings.primary, '--on-accent': inkOn(settings.primary) }}>
            <main className="workspace" data-view={view} data-clear={!paper} style={view === 'logo' && paper ? { background: paper } : undefined}>
                {ready && (view === 'logo'
                    ? <Canvas drawing={drawing} settings={ready} guides={guides} />
                    : <InUse draw={draw} settings={ready} />)}
                <h1 className="wordmark">
                    <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
                        <rect width="28" height="28" rx="7" fill="var(--accent)" />
                        <path d="M7 7h7a7 7 0 0 1-7 7ZM21 14v7h-7a7 7 0 0 1 7-7ZM7 21a7 7 0 0 1 7-7v7ZM17.5 7a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z" fill="var(--on-accent)" />
                    </svg>
                    LogoCraft
                </h1>
                <Dock
                    view={view}
                    onView={setView}
                    guides={guides}
                    onGuides={() => setGuides(!guides)}
                    history={history}
                    onShuffle={() => change(shuffle)}
                />
                <p className="toast" role="status" data-visible={!!(message ?? missing)}>{message ?? missing}</p>
            </main>

            <Inspector settings={settings} set={set} tab={tab} onTab={setTab} onResetAll={() => change(() => DEFAULTS)}>
                <ExportPanel
                    busy={busy}
                    onSave={(options) => run('save', () => saveLogo(ready, draw, options))}
                    onKit={() => run('kit', () => saveKit(ready, draw))}
                    onCopy={(trim) => run('copy', async () => {
                        try {
                            await navigator.clipboard.writeText(svgFile(ready, draw, trim));
                        } catch {
                            throw new Error("The clipboard isn't available here. Save the SVG instead.");
                        }
                        setMessage('SVG copied.');
                    })}
                />
            </Inspector>
        </div>
    );
}
