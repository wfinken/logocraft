import { Monitor, Tablet, Smartphone, Layers } from 'lucide-react';
import LogoSVG from './LogoSVG';

const PREVIEW_WIDTH_CLASS = {
    desktop: 'max-w-[850px]',
    tablet: 'max-w-[550px]',
    mobile: 'max-w-[360px]'
};

const PreviewArea = ({ state, setState }) => {
    return (
        <main className="flex-1 bg-slate-100 flex flex-col items-center justify-center relative min-h-[50vh] lg:h-full">
            {/* Toolbar */}
            <div className="absolute top-4 lg:top-8 flex flex-wrap items-center justify-center gap-2 lg:gap-4 bg-white/80 backdrop-blur-md p-1.5 lg:p-2 px-3 lg:px-6 rounded-full border border-slate-200 shadow-xl z-20 max-w-[95%]">
                <button
                    onClick={() => setState({ ...state, previewDevice: 'desktop' })}
                    className={`p-1.5 lg:p-2 rounded-lg ${state.previewDevice === 'desktop' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}
                >
                    <Monitor className="w-4 h-4 lg:w-5 lg:h-5" />
                </button>
                <button
                    onClick={() => setState({ ...state, previewDevice: 'tablet' })}
                    className={`p-1.5 lg:p-2 rounded-lg ${state.previewDevice === 'tablet' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}
                >
                    <Tablet className="w-4 h-4 lg:w-5 lg:h-5" />
                </button>
                <button
                    onClick={() => setState({ ...state, previewDevice: 'mobile' })}
                    className={`p-1.5 lg:p-2 rounded-lg ${state.previewDevice === 'mobile' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}
                >
                    <Smartphone className="w-4 h-4 lg:w-5 lg:h-5" />
                </button>
                <div className="w-[1px] h-4 bg-slate-300 mx-1 lg:mx-2 hidden sm:block" />
                <div className="flex gap-1 lg:gap-2">
                    <button
                        onClick={() => setState(s => ({ ...s, showGoldenRatio: !s.showGoldenRatio }))}
                        className={`text-[9px] lg:text-[10px] font-black px-2 lg:px-4 py-1 lg:py-1.5 rounded-md border transition-all ${state.showGoldenRatio ? 'bg-amber-100 border-amber-400 text-amber-700' : 'bg-white text-slate-400 hover:text-slate-600'}`}
                    >
                        GRID
                    </button>
                    <button
                        onClick={() => setState(s => ({ ...s, showShadow: !s.showShadow }))}
                        className={`text-[9px] lg:text-[10px] font-black px-2 lg:px-4 py-1 lg:py-1.5 rounded-md border transition-all ${state.showShadow ? 'bg-blue-100 border-blue-400 text-blue-700' : 'bg-white text-slate-400 hover:text-slate-600'}`}
                    >
                        DEPTH
                    </button>
                    <button
                        onClick={() => setState(s => ({ ...s, showText: !s.showText }))}
                        className={`text-[9px] lg:text-[10px] font-black px-2 lg:px-4 py-1 lg:py-1.5 rounded-md border transition-all ${state.showText ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-400 hover:text-slate-600'}`}
                    >
                        TEXT
                    </button>
                </div>
            </div>

            {/* Preview Canvas */}
            <div className="flex-1 w-full flex items-center justify-center p-4 lg:p-12 overflow-hidden">
                <div
                    className={`w-full ${PREVIEW_WIDTH_CLASS[state.previewDevice]} bg-white rounded-2xl lg:rounded-[40px] shadow-2xl border border-slate-200 aspect-video flex items-center justify-center relative transition-all duration-500 ease-in-out overflow-visible`}
                    style={{
                        backgroundImage: state.showGoldenRatio ? 'radial-gradient(#000 1px, transparent 1px)' : 'none',
                        backgroundSize: '40px 40px',
                        backgroundPosition: 'center'
                    }}
                >
                    <div id="main-logo-preview" className="w-full h-full p-4 lg:p-12 flex items-center justify-center">
                        <LogoSVG state={state} />
                    </div>
                    <div className="absolute -bottom-8 lg:-bottom-10 left-1/2 -translate-x-1/2 opacity-40 flex items-center gap-2 pointer-events-none whitespace-nowrap">
                        <Layers className="w-3 h-3 lg:w-4 lg:h-4" /><span className="text-[8px] lg:text-[10px] font-black uppercase tracking-[0.2em] lg:tracking-[0.3em]">Vector Studio Active</span>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default PreviewArea;
