import type { DisplayField } from '../../types/params';

interface KeyValueTableProps {
    fields: DisplayField[];
}

export function KeyValueTable({ fields }: KeyValueTableProps) {
    if (fields.length === 0) return null;

    return (
        <div className="w-full max-w-md mx-auto px-4 sm:px-0 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-sm overflow-hidden shadow-lg shadow-black/20">
                <dl className="divide-y divide-slate-700/50">
                    {fields.map((field, index) => (
                        <div
                            key={`${field.key}-${index}`}
                            className="flex items-baseline justify-between gap-4 px-3.5 py-2.5 transition-colors hover:bg-slate-700/20"
                        >
                            <dt className="text-sm font-medium text-slate-400 shrink-0">
                                {field.label}
                            </dt>
                            <dd className="text-sm font-semibold text-slate-100 text-right break-all">
                                {field.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
}
