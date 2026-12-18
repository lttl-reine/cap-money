export const hexToAlpha = (
    hex?: string | null,
    alpha = '20',
    fallback = '#64748B',
) => {
    return `${hex || fallback}${alpha}`;
};