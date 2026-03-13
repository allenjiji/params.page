import { useQueryParams } from '../hooks/useQueryParams';
import { ParamRenderer } from '../components/Renderer/ParamRenderer';
import { getBaseUrl } from '../utils/encodeParams';

/**
 * Render mode page — displays the confirmation page
 * when URL contains query parameters.
 */
export function RenderPage() {
    const { paramData } = useQueryParams();

    return (
        <div className="min-h-screen flex flex-col">
            <main className="flex-1 flex items-center justify-center px-4">
                <div className="w-full max-w-lg">
                    <ParamRenderer data={paramData} />
                </div>
            </main>

            <footer className="text-center py-6">
                <a
                    href={getBaseUrl()}
                    className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
                >
                    Powered by <span className="font-medium">ParamsPage</span>
                </a>
            </footer>
        </div>
    );
}
