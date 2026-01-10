import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

const LayoutPanel = ({ state, setState }) => {
    return (
        <div className="grid grid-cols-2 gap-2">
            <select
                value={state.layout}
                onChange={(e) => setState({ ...state, layout: e.target.value })}
                className="bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-xs font-bold outline-none cursor-pointer"
            >
                <option value="stacked">Stacked</option>
                <option value="horizontal">Horizontal</option>
                <option value="tower">Tower</option>
            </select>
            <div className="flex bg-slate-100 p-1 rounded-xl">
                <button
                    onClick={() => setState({ ...state, alignment: 'left' })}
                    className={`flex-1 p-1 rounded-lg ${state.alignment === 'left' ? 'bg-white shadow-sm' : ''}`}
                >
                    <AlignLeft className="w-4 h-4 mx-auto" />
                </button>
                <button
                    onClick={() => setState({ ...state, alignment: 'center' })}
                    className={`flex-1 p-1 rounded-lg ${state.alignment === 'center' ? 'bg-white shadow-sm' : ''}`}
                >
                    <AlignCenter className="w-4 h-4 mx-auto" />
                </button>
                <button
                    onClick={() => setState({ ...state, alignment: 'right' })}
                    className={`flex-1 p-1 rounded-lg ${state.alignment === 'right' ? 'bg-white shadow-sm' : ''}`}
                >
                    <AlignRight className="w-4 h-4 mx-auto" />
                </button>
            </div>
        </div>
    );
};

export default LayoutPanel;
