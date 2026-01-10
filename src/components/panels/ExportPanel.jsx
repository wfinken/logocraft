import { downloadSVG, exportRaster } from '../../utils/helpers';

const ExportPanel = ({ state }) => {
    const filename = state.text.toLowerCase().replace(/\s+/g, '-') + '-logo';

    return (
        <div className="flex flex-col gap-2 pb-12">
            <div className="grid grid-cols-3 gap-2">
                <button
                    onClick={() => downloadSVG('main-logo-preview', filename)}
                    className="bg-slate-900 hover:bg-black text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl text-[10px]"
                >
                    SVG
                </button>
                <button
                    onClick={() => exportRaster('main-logo-preview', filename, 'png')}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl text-[10px]"
                >
                    PNG
                </button>
                <button
                    onClick={() => exportRaster('main-logo-preview', filename, 'webp')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl text-[10px]"
                >
                    WEBP
                </button>
            </div>
        </div>
    );
};

export default ExportPanel;
