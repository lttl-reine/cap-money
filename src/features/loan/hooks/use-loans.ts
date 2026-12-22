import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { getLoans, createLoan, type NewLoan } from '../services/loan-service';
import type { Loan } from '../types/loan';

export function useLoans(backup = BACKUP_ID) {
    return useQuery({
        queryKey: queryKeys.loans.list(backup),
        queryFn: () => getLoans(backup),
    });
}

export function useCreateLoan(backup = BACKUP_ID) {
    const client = useQueryClient();
    const queryKey = queryKeys.loans.list(backup);
    return useMutation({
        mutationFn: (input: NewLoan) => createLoan(backup, input),
        onSuccess: async loan => {
            await client.cancelQueries({ queryKey });
            client.setQueryData<Loan[]>(queryKey, rows =>
                rows && [loan, ...rows.filter(row => row.id !== loan.id)]);
            await client.invalidateQueries({ queryKey });
        },
    });
}
