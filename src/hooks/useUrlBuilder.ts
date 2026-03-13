import { useState, useCallback, useMemo } from 'react';
import { buildFullUrl } from '../utils/encodeParams';
import { parseParams } from '../utils/parseParams';
import type { BuilderField, ParamData } from '../types/params';

let nextId = 1;

function createField(key = '', value = ''): BuilderField {
    return { id: String(nextId++), key, value };
}

/**
 * Manages the builder form state and generates the URL + preview data.
 */
export function useUrlBuilder() {
    const [heading, setHeading] = useState('Order Created');
    const [subtext, setSubtext] = useState('Your order was placed successfully');
    const [icon, setIcon] = useState('✅');
    const [fields, setFields] = useState<BuilderField[]>([
        createField('order_id', '8293'),
        createField('customer', 'John'),
    ]);

    const addField = useCallback(() => {
        setFields((prev) => [...prev, createField()]);
    }, []);

    const removeField = useCallback((id: string) => {
        setFields((prev) => prev.filter((f) => f.id !== id));
    }, []);

    const updateField = useCallback((id: string, key: string, value: string) => {
        setFields((prev) =>
            prev.map((f) => (f.id === id ? { ...f, key, value } : f)),
        );
    }, []);

    const generatedUrl = useMemo(
        () => buildFullUrl(heading, subtext, icon, fields),
        [heading, subtext, icon, fields],
    );

    /** Preview data uses the same parsing logic as the render page */
    const previewData: ParamData = useMemo(() => {
        const url = new URL(generatedUrl);
        return parseParams(url.searchParams);
    }, [generatedUrl]);

    return {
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
    };
}
