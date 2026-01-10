import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { DEFAULT_STATE } from './constants/data';

import IdentityPanel from './components/panels/IdentityPanel';
import LayoutPanel from './components/panels/LayoutPanel';
import SymbolCanvasPanel from './components/panels/SymbolCanvasPanel';
import TypographyPanel from './components/panels/TypographyPanel';
import SymbolPickerPanel from './components/panels/SymbolPickerPanel';
import ColorEnginePanel from './components/panels/ColorEnginePanel';
import ExportPanel from './components/panels/ExportPanel';
import PreviewArea from './components/PreviewArea';

const App = () => {
    const [state, setState] = useState(DEFAULT_STATE);

    return (
        <div className="h-screen bg-slate-50 text-slate-900 flex flex-col font-sans overflow-hidden">
            <div className="flex-1 flex overflow-hidden h-full">
                {/* Sidebar */}
                <aside className="w-96 bg-white border-r border-slate-200 overflow-y-auto p-6 space-y-8 scrollbar-thin pb-16 z-10">
                    <header>
                        <h1 className="text-xl font-black tracking-tight flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-blue-600" /> LogoCraft Pro
                        </h1>
                    </header>

                    <div className="space-y-6">
                        <IdentityPanel state={state} setState={setState} />
                        <LayoutPanel state={state} setState={setState} />
                        <TypographyPanel state={state} setState={setState} />
                        <SymbolCanvasPanel state={state} setState={setState} />
                        <SymbolPickerPanel state={state} setState={setState} />
                        <ColorEnginePanel state={state} setState={setState} />
                        <ExportPanel state={state} />
                    </div>
                </aside>

                {/* Preview */}
                <PreviewArea state={state} setState={setState} />
            </div>
        </div>
    );
};

export default App;
