import type { BuilderField } from '../types/params';

/**
 * Builds a query string from builder state.
 *
 * - Includes reserved params (h, s, icon) if non-empty
 * - Includes all data fields with non-empty keys
 * - URL-encodes values properly
 */
export function encodeParams(
    heading: string,
    subtext: string,
    icon: string,
    fields: BuilderField[],
): string {
    const params = new URLSearchParams();

    if (heading.trim()) params.set('h', heading.trim());
    if (subtext.trim()) params.set('s', subtext.trim());
    if (icon.trim()) params.set('icon', icon.trim());

    for (const field of fields) {
        const key = field.key.trim();
        if (key) {
            params.set(key, field.value);
        }
    }

    const qs = params.toString();
    return qs ? `?${qs}` : '';
}

/**
 * Gets the base URL for the current environment.
 */
export function getBaseUrl(): string {
    return typeof window !== 'undefined'
        ? window.location.href.split('?')[0].split('#')[0].replace(/\/$/, '')
        : 'https://params.page';
}

/**
 * Builds the full URL for the generated page.
 */
export function buildFullUrl(
    heading: string,
    subtext: string,
    icon: string,
    fields: BuilderField[],
): string {
    const base = getBaseUrl();
    const qs = encodeParams(heading, subtext, icon, fields);
    return `${base}/${qs}`;
}
