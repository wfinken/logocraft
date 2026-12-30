import { useState } from 'react';
import { Select, Switch } from './controls.jsx';

export default function ExportPanel({ busy, onSave, onCopy, onKit }) {
    const [format, setFormat] = useState('svg');
    const [edge, setEdge] = useState('2048');
    const [trim, setTrim] = useState(false);
    const vector = format === 'svg';

    return (
        <>
            <Switch label="Trim to the logo" checked={trim} onChange={setTrim} />
            <div className="export-row" data-sized={!vector}>
                <button
                    type="button"
                    className="primary"
                    disabled={!!busy}
                    onClick={() => onSave({ format, edge: Number(edge), trim })}
                >
                    {busy === 'save' ? 'Saving…' : 'Save logo'}
                </button>
                <Select label="File type" value={format} options={[['svg', 'SVG'], ['png', 'PNG'], ['webp', 'WebP']]} onChange={setFormat} />
                {!vector && (
                    <Select
                        label="Image size"
                        value={edge}
                        options={[['512', '512 px'], ['1024', '1024 px'], ['2048', '2048 px'], ['4096', '4096 px']]}
                        onChange={setEdge}
                    />
                )}
            </div>
            <div className="export-pair">
                <button type="button" disabled={!!busy} onClick={() => onCopy(trim)}>
                    Copy SVG
                </button>
                <button type="button" disabled={!!busy} onClick={onKit}>
                    {busy === 'kit' ? 'Packing…' : 'Get brand kit'}
                </button>
            </div>
        </>
    );
}
