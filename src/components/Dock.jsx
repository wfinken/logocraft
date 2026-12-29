const Icon = ({ d }) => (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d={d} />
    </svg>
);

export default function Dock({ view, onView, guides, onGuides, history, onShuffle }) {
    return (
        <div className="dock" role="toolbar" aria-label="Preview">
            <button type="button" className="text" aria-pressed={view === 'logo'} onClick={() => onView('logo')}>Logo</button>
            <button type="button" className="text" aria-pressed={view === 'use'} onClick={() => onView('use')}>In use</button>
            <hr />
            <button type="button" aria-label="Construction guides" title="Construction guides" aria-pressed={guides} disabled={view !== 'logo'} onClick={onGuides}>
                <Icon d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 1v22M1 12h22" />
            </button>
            <button type="button" aria-label="Undo" title="Undo" disabled={!history.canUndo} onClick={history.undo}>
                <Icon d="M8 5 4 9l4 4M4 9h10a5.5 5.5 0 0 1 0 11h-3" />
            </button>
            <button type="button" aria-label="Redo" title="Redo" disabled={!history.canRedo} onClick={history.redo}>
                <Icon d="m16 5 4 4-4 4M20 9H10a5.5 5.5 0 0 0 0 11h3" />
            </button>
            <hr />
            <button type="button" className="text" onClick={onShuffle}>Shuffle</button>
        </div>
    );
}
