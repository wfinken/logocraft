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
            {/* Mobile Header - visible only on small screens */}
            <header className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-center flex-shrink-0">
                <h1 className="text-lg font-black tracking-tight flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600" /> LogoCraft Pro
                </h1>
            </header>

            <div className="flex-1 flex flex-col-reverse lg:flex-row overflow-hidden">
                {/* Sidebar - scrollable options panel */}
                <aside className="w-full lg:w-96 bg-white border-t lg:border-t-0 lg:border-r border-slate-200 overflow-y-auto p-4 lg:p-6 space-y-4 lg:space-y-8 scrollbar-thin pb-8 lg:pb-16 z-10 flex-shrink-0 max-h-[50vh] lg:max-h-none">
                    <header className="hidden lg:block">
                        <h1 className="text-xl font-black tracking-tight flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-blue-600" /> LogoCraft Pro
                        </h1>
                    </header>

                    <div className="space-y-4 lg:space-y-6">
                        <IdentityPanel state={state} setState={setState} />
                        <LayoutPanel state={state} setState={setState} />
                        <TypographyPanel state={state} setState={setState} />
                        <SymbolCanvasPanel state={state} setState={setState} />
                        <SymbolPickerPanel state={state} setState={setState} />
                        <ColorEnginePanel state={state} setState={setState} />
                        <ExportPanel state={state} />
                    </div>
                </aside>

                {/* Preview - shown first on mobile due to flex-col-reverse */}
                <PreviewArea state={state} setState={setState} />
            </div>
        </div>
    );
};

export default App;
