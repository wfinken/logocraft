import { Compass, RotateCcw } from 'lucide-react';
import { DEFAULT_STATE } from '../../constants/data';

const SymbolCanvasPanel = ({ state, setState }) => {
    const resetSymbolOptions = () => {
        setState({
            ...state,
            symbolOffsetX: DEFAULT_STATE.symbolOffsetX,
            symbolOffsetY: DEFAULT_STATE.symbolOffsetY,
            symbolScale: DEFAULT_STATE.symbolScale,
            iconRotation: DEFAULT_STATE.iconRotation,
            strokeWidth: DEFAULT_STATE.strokeWidth,
            containerStroke: DEFAULT_STATE.containerStroke,
            isFilled: DEFAULT_STATE.isFilled,
            isDashed: DEFAULT_STATE.isDashed,
        });
    };

    return (
        <div className="bg-slate-50 rounded-2xl p-4 space-y-5 border border-slate-100">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <Compass className="w-3 h-3" /> Symbol Canvas
                </div>
                <button
                    onClick={resetSymbolOptions}
                    className="p-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-500 hover:text-slate-700 transition-all"
                    title="Reset symbol options"
                >
                    <RotateCcw className="w-3.5 h-3.5" />
                </button>
            </div>
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-[9px] font-bold text-slate-500 block mb-1">Offset X</label>
                        <input
                            type="range"
                            min="-100"
                            max="100"
                            value={state.symbolOffsetX}
                            onChange={(e) => setState({ ...state, symbolOffsetX: parseInt(e.target.value) })}
                            className="w-full h-1 bg-slate-200 rounded accent-blue-600 appearance-none"
                        />
                    </div>
                    <div>
                        <label className="text-[9px] font-bold text-slate-500 block mb-1">Offset Y</label>
                        <input
                            type="range"
                            min="-100"
                            max="100"
                            value={state.symbolOffsetY}
                            onChange={(e) => setState({ ...state, symbolOffsetY: parseInt(e.target.value) })}
                            className="w-full h-1 bg-slate-200 rounded accent-blue-600 appearance-none"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-[9px] font-bold text-slate-500 block mb-1">Scale</label>
                        <input
                            type="range"
                            min="0.2"
                            max="1"
                            step="0.05"
                            value={state.symbolScale}
                            onChange={(e) => setState({ ...state, symbolScale: parseFloat(e.target.value) })}
                            className="w-full h-1 bg-slate-200 rounded accent-blue-600 appearance-none"
                        />
                    </div>
                    <div>
                        <label className="text-[9px] font-bold text-slate-500 block mb-1">Rotation</label>
                        <input
                            type="range"
                            min="0"
                            max="360"
                            value={state.iconRotation}
                            onChange={(e) => setState({ ...state, iconRotation: parseInt(e.target.value) })}
                            className="w-full h-1 bg-slate-200 rounded accent-blue-600 appearance-none"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-[9px] font-bold text-slate-500 mb-1 block">Icon Weight</label>
                        <input
                            type="range"
                            min="1"
                            max="5"
                            step="0.5"
                            value={state.strokeWidth}
                            onChange={(e) => setState({ ...state, strokeWidth: parseFloat(e.target.value) })}
                            className="w-full h-1 bg-slate-200 rounded accent-blue-600 appearance-none"
                        />
                    </div>
                    <div>
                        <label className="text-[9px] font-bold text-slate-500 mb-1 block">Border Weight</label>
                        <input
                            type="range"
                            min="0"
                            max="25"
                            value={state.containerStroke}
                            onChange={(e) => setState({ ...state, containerStroke: parseInt(e.target.value) })}
                            className="w-full h-1 bg-slate-200 rounded accent-blue-600 appearance-none"
                        />
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setState(s => ({ ...s, isFilled: !s.isFilled }))}
                        className={`flex-1 text-[9px] font-black py-2 rounded-lg transition-all ${state.isFilled ? 'bg-blue-600 text-white shadow-md' : 'bg-white border text-slate-500'}`}
                    >
                        FILL CONTAINER
                    </button>
                    <button
                        onClick={() => setState(s => ({ ...s, isDashed: !s.isDashed }))}
                        className={`flex-1 text-[9px] font-black py-2 rounded-lg transition-all ${state.isDashed ? 'bg-indigo-600 text-white shadow-md' : 'bg-white border text-slate-500'}`}
                    >
                        DASH BORDER
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SymbolCanvasPanel;
