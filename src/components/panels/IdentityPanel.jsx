const IdentityPanel = ({ state, setState }) => {
    return (
        <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Identity</label>
            <input
                type="text"
                value={state.text}
                placeholder="BRAND NAME"
                onChange={(e) => setState({ ...state, text: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm"
            />
            <input
                type="text"
                value={state.tagline}
                placeholder="TAGLINE"
                onChange={(e) => setState({ ...state, tagline: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none font-medium text-xs tracking-widest"
            />
            <div className="grid grid-cols-3 gap-2">
                {['uppercase', 'lowercase', 'title'].map(c => (
                    <button
                        key={c}
                        onClick={() => setState({ ...state, textCase: c })}
                        className={`py-2 rounded-lg border text-[8px] font-bold uppercase ${state.textCase === c ? 'bg-blue-600 text-white border-blue-600' : 'bg-white'}`}
                    >
                        {c}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default IdentityPanel;
