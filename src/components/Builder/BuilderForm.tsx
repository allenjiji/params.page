import type { BuilderField } from '../../types/params';

interface BuilderFormProps {
    heading: string;
    subtext: string;
    icon: string;
    fields: BuilderField[];
    onHeadingChange: (value: string) => void;
    onSubtextChange: (value: string) => void;
    onIconChange: (value: string) => void;
    onFieldUpdate: (id: string, key: string, value: string) => void;
    onFieldAdd: () => void;
    onFieldRemove: (id: string) => void;
}

const inputClasses =
    'w-full rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30';

const labelClasses = 'block text-xs font-medium text-slate-400 mb-1.5';

export function BuilderForm({
    heading,
    subtext,
    icon,
    fields,
    onHeadingChange,
    onSubtextChange,
    onIconChange,
    onFieldUpdate,
    onFieldAdd,
    onFieldRemove,
}: BuilderFormProps) {
    return (
        <div className="space-y-5">
            {/* Reserved params */}
            <fieldset className="space-y-4">
                <legend className="text-sm font-semibold text-slate-300 mb-2">Page Content</legend>

                <div>
                    <label htmlFor="heading" className={labelClasses}>
                        Heading
                    </label>
                    <input
                        id="heading"
                        type="text"
                        className={inputClasses}
                        placeholder="e.g. Order Created"
                        value={heading}
                        onChange={(e) => onHeadingChange(e.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="subtext" className={labelClasses}>
                        Subtext
                    </label>
                    <input
                        id="subtext"
                        type="text"
                        className={inputClasses}
                        placeholder="e.g. Your order was placed successfully"
                        value={subtext}
                        onChange={(e) => onSubtextChange(e.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="icon" className={labelClasses}>
                        Icon (emoji)
                    </label>
                    <input
                        id="icon"
                        type="text"
                        className={`${inputClasses} max-w-24`}
                        placeholder="✅"
                        value={icon}
                        onChange={(e) => onIconChange(e.target.value)}
                    />
                </div>
            </fieldset>

            {/* Dynamic fields */}
            <fieldset className="space-y-3">
                <legend className="text-sm font-semibold text-slate-300 mb-2">Data Fields</legend>

                {fields.map((field) => (
                    <div key={field.id} className="flex items-start gap-2">
                        <div className="flex-1 min-w-0">
                            <input
                                type="text"
                                className={inputClasses}
                                placeholder="key (e.g. order_id)"
                                value={field.key}
                                onChange={(e) => onFieldUpdate(field.id, e.target.value, field.value)}
                                aria-label={`Field ${field.id} key`}
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <input
                                type="text"
                                className={inputClasses}
                                placeholder="value"
                                value={field.value}
                                onChange={(e) => onFieldUpdate(field.id, field.key, e.target.value)}
                                aria-label={`Field ${field.id} value`}
                            />
                        </div>
                        <button
                            type="button"
                            onClick={() => onFieldRemove(field.id)}
                            className="shrink-0 mt-0.5 rounded-lg p-2.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                            aria-label="Remove field"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                            </svg>
                        </button>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={onFieldAdd}
                    className="flex items-center gap-2 rounded-lg border border-dashed border-slate-600 px-3.5 py-2.5 text-sm text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors w-full justify-center"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
                    </svg>
                    Add Field
                </button>
            </fieldset>
        </div>
    );
}
