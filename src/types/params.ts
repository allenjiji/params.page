/** Reserved URL parameter keys that control layout */
export const RESERVED_KEYS = ['h', 's', 'icon'] as const;

export type ReservedKey = (typeof RESERVED_KEYS)[number];

/** Reserved parameters extracted from the URL */
export interface ReservedParams {
    /** Heading text */
    heading?: string;
    /** Subheading / description */
    subtext?: string;
    /** Emoji or symbol before the heading */
    icon?: string;
}

/** A single key-value display field */
export interface DisplayField {
    /** Original parameter key */
    key: string;
    /** Human-readable formatted label */
    label: string;
    /** Parameter value */
    value: string;
}

/** Complete parsed parameter data */
export interface ParamData {
    reserved: ReservedParams;
    fields: DisplayField[];
}

/** Builder field entry (editable) */
export interface BuilderField {
    id: string;
    key: string;
    value: string;
}
