import type { ReservedParams } from '../../types/params';

interface HeadingSectionProps {
    reserved: ReservedParams;
}

export function HeadingSection({ reserved }: HeadingSectionProps) {
    const { heading, subtext, icon } = reserved;

    if (!heading && !subtext && !icon) return null;

    return (
        <div className="text-center mb-8 animate-fade-in">
            {icon && (
                <div className="text-5xl mb-4" role="img" aria-label="icon">
                    {icon}
                </div>
            )}
            {heading && (
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
                    {heading}
                </h1>
            )}
            {subtext && (
                <p className="mt-3 text-lg text-slate-400 max-w-lg mx-auto leading-relaxed">
                    {subtext}
                </p>
            )}
        </div>
    );
}
