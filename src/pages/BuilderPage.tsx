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
                    <span className="text-xs text-slate-500 hidden sm:inline">URL params → instant confirmation pages</span>
                </div>
            </header>

            {/* Hero */}
            <section className="px-4 pt-12 pb-8 sm:pt-16 sm:pb-12 text-center">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-50 tracking-tight max-w-2xl mx-auto leading-tight animate-fade-in">
                    Turn URL parameters into a{' '}
                    <span className="bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">
                        clean confirmation page
                    </span>
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    Just redirect with query params and we instantly render a beautiful success page — no backend required.
                </p>
            </section>

            {/* Builder + Preview */}
            <main className="flex-1 px-4 pb-16">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    {/* Left — Builder */}
                    <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.15s' }}>
                        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6">
                            <h2 className="text-lg font-semibold text-slate-200 mb-5">Build your redirect URL</h2>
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

            {/* URL Parameters Documentation */}
            <section className="px-4 py-16 border-t border-slate-800/50 bg-slate-950/50">
                <div className="max-w-3xl mx-auto">
                    <h3 className="text-xl font-bold text-slate-200 mb-8 text-center">
                        URL Parameters Guide
                    </h3>
                    
                    <div className="space-y-6">
                        <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
                            <div className="px-5 py-3 border-b border-slate-800 bg-slate-900/80">
                                <h4 className="text-sm font-semibold text-emerald-400">Reserved URL Parameters</h4>
                            </div>
                            <div className="p-5 space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-2 sm:gap-4 items-start">
                                    <code className="text-xs font-mono text-slate-300 bg-slate-800 px-2 py-1 rounded w-max">h=</code>
                                    <p className="text-sm text-slate-400 m-0">Sets the main heading text of the confirmation page.</p>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-2 sm:gap-4 items-start">
                                    <code className="text-xs font-mono text-slate-300 bg-slate-800 px-2 py-1 rounded w-max">s=</code>
                                    <p className="text-sm text-slate-400 m-0">Sets the subtext / description text below the heading.</p>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-2 sm:gap-4 items-start">
                                    <code className="text-xs font-mono text-slate-300 bg-slate-800 px-2 py-1 rounded w-max">icon=</code>
                                    <p className="text-sm text-slate-400 m-0">Displays an emoji or character next to the heading.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
                            <div className="px-5 py-3 border-b border-slate-800 bg-slate-900/80">
                                <h4 className="text-sm font-semibold text-emerald-400">Custom Parameters</h4>
                            </div>
                            <div className="p-5">
                                <p className="text-sm text-slate-400 mb-4">
                                    Any other parameter added to the URL will be automatically formatted and displayed as a key-value row. Underscores and hyphens in the key are converted to spaces, and the text is capitalized.
                                </p>
                                <div className="bg-slate-950 rounded-lg p-3 border border-slate-800/60 font-mono text-xs text-slate-300">
                                    <span className="text-slate-500">?</span>user_id<span className="text-slate-500">=</span>123 <span className="text-slate-500">→ Displays as</span> "User Id: 123"
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features / Use Cases */}
            <section className="px-4 py-16 border-t border-slate-800/50 bg-slate-900/20">
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-200 mb-6 flex items-center gap-2">
                            <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            How it works
                        </h3>
                        <ol className="space-y-4">
                            <li className="flex gap-4">
                                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-xs font-medium text-emerald-400 border border-slate-700">1</span>
                                <div className="text-slate-300 pt-1">Redirect users to ParamsPage with URL parameters</div>
                            </li>
                            <li className="flex gap-4">
                                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-xs font-medium text-emerald-400 border border-slate-700">2</span>
                                <div className="text-slate-300 pt-1">ParamsPage reads the parameters instantly</div>
                            </li>
                            <li className="flex gap-4">
                                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-xs font-medium text-emerald-400 border border-slate-700">3</span>
                                <div className="text-slate-300 pt-1">We render a clean confirmation page</div>
                            </li>
                        </ol>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-slate-200 mb-6 flex items-center gap-2">
                            <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            Works with
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <li className="flex items-center gap-3 text-slate-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Forms redirects
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Zapier workflows
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Stripe checkout
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Airtable automations
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Custom integrations
                            </li>
                        </ul>
                    </div>
                </div>
            </section>



            {/* Footer */}
            <footer className="border-t border-slate-800 px-4 py-8 text-center bg-slate-950">
                <p className="text-sm text-slate-500 mb-3">
                    Open source • Built for everyone who needs a clean redirect page
                </p>
                <div className="flex justify-center">
                    <a href="https://github.com/allenjiji/params.page" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-400 transition-colors">
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path></svg>
                        GitHub
                    </a>
                </div>
            </footer>
        </div>
    );
}
