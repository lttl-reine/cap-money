export const hexToAlpha = (
    hex?: string | null,
    alpha = '20',
    fallback = '#64748B',
) => {
    return `${hex || fallback}${alpha}`;
};

export function normalizeColor(color: string): string {
    const hex = color.replace('#', '');

    // ARGB -> RGBA
    if (hex.length === 8) {
        const alpha = hex.slice(0, 2);
        const red = hex.slice(2, 4);
        const green = hex.slice(4, 6);
        const blue = hex.slice(6, 8);

        return `#${red}${green}${blue}${alpha}`;
    }

    return `#${hex}`;
}