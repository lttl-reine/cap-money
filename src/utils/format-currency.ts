export const formatCurrency = (amount: number) =>
    `${amount.toLocaleString('vi-VN')}₫`;

export function formatAmountInput(digits: string) {
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function amountDigits(input: string) {
    return input.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
}
