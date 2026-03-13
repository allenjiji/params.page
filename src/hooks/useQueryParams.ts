import { useMemo } from 'react';
import { parseParams, hasParams as checkHasParams } from '../utils/parseParams';
import type { ParamData } from '../types/params';

/**
 * Reads and parses the current URL query parameters.
 *
 * Returns the parsed ParamData and a boolean indicating
 * whether any parameters are present (to switch modes).
 */
export function useQueryParams(): { paramData: ParamData; hasParams: boolean } {
    const search = typeof window !== 'undefined' ? window.location.search : '';

    const paramData = useMemo(() => {
        return parseParams(new URLSearchParams(search));
    }, [search]);

    const hasParams = useMemo(() => checkHasParams(search), [search]);

    return { paramData, hasParams };
}
