import type { Loan } from '../types/loan';

export function loanProgress(loan: Loan) {
    const remaining = Math.max(0, loan.principalAmount - loan.paidAmount);
    const active = loan.status === 'ACTIVE' && remaining > 0;
    const percent = remaining === 0 ? 100 : Math.floor(loan.paidAmount / loan.principalAmount * 100);
    const payments = Math.max(1, loan.totalInstallments - loan.paidInstallments);
    const next = active && loan.interestRate === 0 ? Math.min(remaining, Math.ceil(remaining / payments)) : null;
    return { active, remaining, percent, next };
}

export function summarizeLoans(loans: Loan[]) {
    const totals = { LENT: 0, BORROWED: 0, INSTALLMENT: 0 };
    const ongoing: Loan[] = [];
    const history: Loan[] = [];
    for (const loan of loans) {
        const { active, remaining } = loanProgress(loan);
        if (active) {
            totals[loan.type] += remaining;
            ongoing.push(loan);
        } else history.push(loan);
    }
    return { ongoing, history, totals, net: totals.LENT - totals.BORROWED - totals.INSTALLMENT };
}
