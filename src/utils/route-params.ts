export function isDocumentId(value: unknown): value is string {
    return typeof value === 'string' && !!value.trim() && !value.includes('/') &&
        value !== '.' && value !== '..';
}

export function isLocalDay(value: unknown): value is string {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}
