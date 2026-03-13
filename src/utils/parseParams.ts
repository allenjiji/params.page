import { RESERVED_KEYS, type ParamData, type DisplayField, type ReservedParams } from '../types/params';
import { formatKey } from './formatKey';

/**
 * Parses URLSearchParams into structured ParamData.
 *
 * - Separates reserved keys (h, s, icon) from data keys
 * - Formats data keys into human-readable labels
 * - Handles duplicate keys by keeping all occurrences
 */
export function parseParams(searchParams: URLSearchParams): ParamData {
    const reserved: ReservedParams = {};
    const fields: DisplayField[] = [];

    const reservedSet = new Set<string>(RESERVED_KEYS);

    searchParams.forEach((value, key) => {
        if (reservedSet.has(key)) {
            switch (key) {
                case 'h':
                    reserved.heading = value;
                    break;
                case 's':
                    reserved.subtext = value;
                    break;
                case 'icon':
                    reserved.icon = value;
                    break;
            }
        } else {
            fields.push({
                key,
                label: formatKey(key),
                value,
            });
        }
    });

    return { reserved, fields };
}

/**
 * Returns true if the search string contains any meaningful parameters.
 */
export function hasParams(search: string): boolean {
    const params = new URLSearchParams(search);
    return params.size > 0;
}
