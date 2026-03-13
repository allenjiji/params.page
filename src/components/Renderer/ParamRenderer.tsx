import type { ParamData } from '../../types/params';
import { HeadingSection } from './HeadingSection';
import { KeyValueTable } from './KeyValueTable';

interface ParamRendererProps {
    data: ParamData;
    /** When true, renders in compact mode for the builder preview */
    isPreview?: boolean;
}

/**
 * The shared confirmation page renderer.
 * Used by both RenderPage (full screen) and BuilderPage (live preview).
 */
export function ParamRenderer({ data, isPreview = false }: ParamRendererProps) {
    const hasContent = data.reserved.heading || data.reserved.subtext || data.reserved.icon || data.fields.length > 0;

    if (!hasContent) {
        return (
            <div className={`flex items-center justify-center ${isPreview ? 'py-12' : 'py-24'}`}>
                <p className="text-slate-500 text-sm italic">
                    {isPreview
                        ? 'Start typing to see the preview…'
                        : 'No parameters found in the URL.'}
                </p>
            </div>
        );
    }

    return (
        <div className={`${isPreview ? 'py-6' : 'py-16 sm:py-24'}`}>
            <HeadingSection reserved={data.reserved} />
            <KeyValueTable fields={data.fields} />
        </div>
    );
}
