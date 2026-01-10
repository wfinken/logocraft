import { useMemo } from 'react';
import { Zap, Type, Search } from 'lucide-react';
import { ICON_LIBRARY } from '../../constants/data';

const SymbolPickerPanel = ({ state, setState }) => {
    const filteredIcons = useMemo(() => ICON_LIBRARY.filter(icon =>
        icon.cat.toLowerCase().includes(state.searchQuery.toLowerCase()) || icon.id.toLowerCase().includes(state.searchQuery.toLowerCase())
    ), [state.searchQuery]);

    return (
        <div className="space-y-4">
            <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
                <button
                    onClick={() => setState({ ...state, mode: 'icon' })}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${state.mode === 'icon' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
                >
                    <Zap className="w-3.5 h-3.5" /> Symbol
                </button>
                <button
                    onClick={() => setState({ ...state, mode: 'monogram' })}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${state.mode === 'monogram' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
                >
                    <Type className="w-3.5 h-3.5" /> Monogram
                </button>
            </div>
            {state.mode === 'icon' && (
                <div className="space-y-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-300" />
                        <input
                            type="text"
                            placeholder="Search icons..."
                            value={state.searchQuery}
                            onChange={(e) => setState({ ...state, searchQuery: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-[140px] overflow-y-auto p-1 scrollbar-thin">
                        {filteredIcons.map(icon => (
                            <button
                                key={icon.id}
                                onClick={() => setState({ ...state, iconId: icon.id })}
                                className={`aspect-square rounded-lg border flex items-center justify-center transition-all ${state.iconId === icon.id ? 'border-blue-500 bg-blue-50 text-blue-600 ring-2 ring-blue-100' : 'border-slate-50 hover:border-slate-200 text-slate-400 bg-white'}`}
                            >
                                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2"><path d={icon.path} /></svg>
                            </button>
                        ))}
                    </div>
                </div>
            )}
            <div className="grid grid-cols-4 gap-2">
                {['none', 'circle', 'squircle', 'shield'].map(s => (
                    <button
                        key={s}
                        onClick={() => setState({ ...state, shape: s })}
                        className={`py-3 rounded-xl border flex flex-col items-center gap-1 transition-all ${state.shape === s ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-100 hover:border-slate-200 text-slate-400 bg-white'}`}
                    >
                        <span className="text-[8px] font-black uppercase">{s}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SymbolPickerPanel;
