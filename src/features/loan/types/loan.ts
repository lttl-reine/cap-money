export type LoanType = 'LENT' | 'BORROWED' | 'INSTALLMENT';

export type Loan = {
    id: string;
    name: string;
    personName: string;
    type: LoanType;
    principalAmount: number;
    paidAmount: number;
    totalInstallments: number;
    paidInstallments: number;
    interestCalculationMethod: string;
    interestRate: number;
    linkedAccountId: string;
    status: string;
    startDate: number;
    dueDate: number | null;
    createdAt: number;
    note: string;
};
