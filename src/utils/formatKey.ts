/**
 * Converts a URL parameter key to a human-readable label.
 *
 * Rules:
 *  - Replace underscores and hyphens with spaces
 *  - Capitalize each word
 *  - Preserve common abbreviations as uppercase (id, url, api, etc.)
 *
 * Examples:
 *  order_id  → "Order ID"
 *  customer_name → "Customer Name"
 *  booking-date  → "Booking Date"
 *  api_key → "API Key"
 */

const UPPERCASE_WORDS = new Set(['id', 'url', 'api', 'ip', 'uuid', 'sku', 'html', 'css', 'js', 'ts']);

export function formatKey(key: string): string {
    if (!key) return '';

    return key
        .replace(/[_-]/g, ' ')
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => {
            const lower = word.toLowerCase();
            if (UPPERCASE_WORDS.has(lower)) {
                return lower.toUpperCase();
            }
            return lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join(' ');
}
