import { useUrlBuilder } from '../hooks/useUrlBuilder';
import { BuilderForm } from '../components/Builder/BuilderForm';
import { GeneratedUrl } from '../components/Builder/GeneratedUrl';
import { ParamRenderer } from '../components/Renderer/ParamRenderer';

/**
 * Builder mode page — landing page with interactive URL builder
 * and live confirmation page preview.
 */
export function BuilderPage() {
    const {
        heading,
        setHeading,
        subtext,
        setSubtext,
        icon,
        setIcon,
        fields,
        addField,
        removeField,
        updateField,
        generatedUrl,
        previewData,
    } = useUrlBuilder();

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="border-b border-slate-800 px-4 py-4">
                <div className="max-w-7xl mx-auto flex items-center gap-3">
                    <div className="text-xl font-bold text-slate-50 tracking-tight">
                        <span className="text-emerald-400">{'{ }'}</span> ParamsPage
                    </div>
                    <span className="text-xs text-slate-600 hidden sm:inline">·</span>
                    <span className="text-xs text-slate-500 hidden sm:inline">URL params → confirmation pages</span>
                </div>
            </header>

            {/* Hero */}
            <section className="px-4 pt-12 pb-8 sm:pt-16 sm:pb-12 text-center">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-50 tracking-tight max-w-2xl mx-auto leading-tight animate-fade-in">
                    Turn URL parameters into a{' '}
                    <span className="bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">
                        beautiful confirmation page
                    </span>
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    No backend needed. Just redirect with query params and we render a clean, branded page.
                </p>
            </section>

            {/* Builder + Preview */}
            <main className="flex-1 px-4 pb-16">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    {/* Left — Builder */}
                    <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.15s' }}>
                        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6">
                            <h2 className="text-lg font-semibold text-slate-200 mb-5">Build Your URL</h2>
                            <BuilderForm
                                heading={heading}
                                subtext={subtext}
                                icon={icon}
                                fields={fields}
                                onHeadingChange={setHeading}
                                onSubtextChange={setSubtext}
                                onIconChange={setIcon}
                                onFieldUpdate={updateField}
                                onFieldAdd={addField}
                                onFieldRemove={removeField}
                            />
                        </div>

                        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6">
                            <GeneratedUrl url={generatedUrl} />
                        </div>
                    </div>

                    {/* Right — Preview */}
                    <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 lg:sticky lg:top-6">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
                                </div>
                                <span className="text-xs text-slate-600 ml-2">Live Preview</span>
                            </div>
                            <div className="rounded-lg border border-slate-800 bg-slate-950/80 min-h-[300px]">
                                <ParamRenderer data={previewData} isPreview />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-800 px-4 py-6 text-center">
                <p className="text-xs text-slate-600">
                    Open source · No tracking · Zero backend
                </p>
            </footer>
        </div>
    );
}
