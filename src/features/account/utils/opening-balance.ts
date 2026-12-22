// VND uses whole units and dots as thousands separators.
export function parseOpeningBalance(text: string) {
    const input = text.trim();
    if (!/^-?(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(input)) return null;
    const amount = Number(input.replaceAll('.', ''));
    return Number.isSafeInteger(amount) ? amount : null;
}
