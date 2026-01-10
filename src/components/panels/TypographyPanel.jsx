import { TextQuote, RotateCcw } from 'lucide-react';
import { FONTS, DEFAULT_STATE } from '../../constants/data';

const TypographyPanel = ({ state, setState }) => {
    const resetTypographyOptions = () => {
        setState({
            ...state,
            letterSpacing: DEFAULT_STATE.letterSpacing,
            taglineSpacing: DEFAULT_STATE.taglineSpacing,
            font: DEFAULT_STATE.font,
            nameWeight: DEFAULT_STATE.nameWeight,
            taglineWeight: DEFAULT_STATE.taglineWeight,
        });
    };

    return (
        <div className="bg-slate-50 rounded-2xl p-4 space-y-4 border border-slate-100">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <TextQuote className="w-3 h-3" /> Typography
                </div>
                <button
                    onClick={resetTypographyOptions}
                    className="p-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-500 hover:text-slate-700 transition-all"
                    title="Reset typography options"
                >
                    <RotateCcw className="w-3.5 h-3.5" />
                </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-[9px] font-bold text-slate-500 mb-1 block">Letter Spacing</label>
                    <input
                        type="range"
                        min="-10"
                        max="10"
                        step="0.5"
                        value={state.letterSpacing}
                        onChange={(e) => setState({ ...state, letterSpacing: parseFloat(e.target.value) })}
                        className="w-full h-1 bg-slate-200 rounded accent-blue-600 appearance-none"
                    />
                </div>
                <div>
                    <label className="text-[9px] font-bold text-slate-500 mb-1 block">Tagline Spacing</label>
                    <input
                        type="range"
                        min="0"
                        max="30"
                        step="1"
                        value={state.taglineSpacing}
                        onChange={(e) => setState({ ...state, taglineSpacing: parseInt(e.target.value) })}
                        className="w-full h-1 bg-slate-200 rounded accent-blue-600 appearance-none"
                    />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <select
                    value={state.nameWeight}
                    onChange={(e) => setState({ ...state, nameWeight: parseInt(e.target.value) })}
                    className="bg-white border border-slate-200 rounded-lg px-2 py-2 text-[10px] font-bold outline-none"
                >
                    <option value="400">Name: Regular</option>
                    <option value="600">Semibold</option>
                    <option value="900">Black</option>
                </select>
                <select
                    value={state.taglineWeight}
                    onChange={(e) => setState({ ...state, taglineWeight: parseInt(e.target.value) })}
                    className="bg-white border border-slate-200 rounded-lg px-2 py-2 text-[10px] font-bold outline-none"
                >
                    <option value="300">Tag: Light</option>
                    <option value="400">Regular</option>
                    <option value="700">Bold</option>
                </select>
            </div>
            <select
                value={state.font}
                onChange={(e) => setState({ ...state, font: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold outline-none cursor-pointer"
            >
                {FONTS.map(f => <option key={f.value} value={f.value}>{f.name}</option>)}
            </select>
        </div>
    );
};

export default TypographyPanel;
