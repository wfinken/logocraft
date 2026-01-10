import { Paintbrush, Wand2 } from 'lucide-react';
import { PALETTES } from '../../constants/data';
import { generateAnalogousPalette } from '../../utils/helpers';

const ColorEnginePanel = ({ state, setState }) => {
    const handleGeneratePalette = () => {
        const newSecondary = generateAnalogousPalette(state.primary);
        setState(s => ({ ...s, secondary: newSecondary }));
    };

    return (
        <div className="space-y-4 pt-2">
            <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Color Engine</label>
                <div className="flex gap-1">
                    <button
                        onClick={() => setState(s => ({ ...s, useCustomColors: !s.useCustomColors }))}
                        className="text-[9px] font-bold text-blue-600 flex items-center gap-1 bg-blue-50 px-2 py-1 rounded"
                    >
                        <Paintbrush className="w-3 h-3" /> {state.useCustomColors ? 'CUSTOM' : 'PRESETS'}
                    </button>
                </div>
            </div>

            {state.useCustomColors ? (
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between mb-1">
                        <button
                            onClick={() => setState(s => ({ ...s, useGradient: !s.useGradient }))}
                            className={`text-[8px] font-bold px-2 py-1 rounded ${state.useGradient ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                        >
                            {state.useGradient ? 'GRADIENT' : 'SOLID'}
                        </button>
                        {state.useGradient && (
                            <div className="flex items-center gap-2">
                                <label className="text-[8px] font-bold text-slate-400">Angle</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="360"
                                    value={state.gradientAngle}
                                    onChange={(e) => setState({ ...state, gradientAngle: parseInt(e.target.value) })}
                                    className="w-16 h-1 accent-blue-600"
                                />
                            </div>
                        )}
                    </div>
                    <div className="flex gap-2">
                        <input
                            type="color"
                            value={state.primary}
                            title="Color 1"
                            onChange={(e) => setState({ ...state, primary: e.target.value })}
                            className="flex-1 h-8 rounded-lg cursor-pointer border-none shadow-sm"
                        />
                        <input
                            type="color"
                            value={state.secondary}
                            title="Color 2"
                            onChange={(e) => setState({ ...state, secondary: e.target.value })}
                            className="flex-1 h-8 rounded-lg cursor-pointer border-none shadow-sm"
                        />
                    </div>
                    <button
                        onClick={handleGeneratePalette}
                        className="w-full bg-blue-50 text-blue-600 py-2 rounded-lg text-[10px] font-black flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors"
                    >
                        <Wand2 className="w-3 h-3" /> ANALOGOUS MATCH
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-5 gap-2">
                    {PALETTES.map(p => (
                        <button
                            key={p.name}
                            onClick={() => setState({ ...state, primary: p.primary, secondary: p.secondary, useCustomColors: false })}
                            className={`h-8 rounded-lg overflow-hidden flex border-2 transition-all ${state.primary === p.primary ? 'border-blue-500 scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
                        >
                            <div className="flex-1" style={{ backgroundColor: p.primary }} />
                            <div className="flex-1" style={{ backgroundColor: p.secondary }} />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ColorEnginePanel;
