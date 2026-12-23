import { useLanguage } from '@/language';
import { Text, View } from 'react-native';
import { AppIcon } from '@/components/ui/icons';
import { ProgressBar } from '@/components/ui/progress-bar';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import type { Loan } from '../types/loan';
import { loanProgress } from '../utils/loan-summary';

export const loanTypes = [
    { type: 'LENT', label: 'Lent money', icon: 'upRight', tone: 'success' },
    { type: 'BORROWED', label: 'Borrowed money', icon: 'downLeft', tone: 'danger' },
    { type: 'INSTALLMENT', label: 'Installment', icon: 'creditCard', tone: 'primary' },
] as const;

export function LoanCard({ loan }: { loan: Loan }) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const { remaining, percent, next, active } = loanProgress(loan);
    const style = loanTypes.find(item => item.type === loan.type)!;
    const color = theme[style.tone];
    const muted = { color: theme.textMuted };
    return (
        <View className="rounded-2xl p-4 mt-3 gap-4" style={{ backgroundColor: theme.surface }}>
            <View className="flex-row items-center gap-3">
                <View className="w-12 h-12 rounded-full items-center justify-center" style={{ backgroundColor: color + '20' }}>
                    <AppIcon name={style.icon} color={color} size={24} />
                </View>
                <View className="flex-1 gap-1">
                    <View className="flex-row items-center justify-between gap-2">
                        <Text className="flex-1 font-semibold text-base" numberOfLines={2} style={{ color: theme.text }}>
                            {loan.name}
                        </Text>
                        <View className="flex-row items-center gap-1 rounded-lg px-2 py-1" style={{ backgroundColor: theme.primarySoft }}>
                            <AppIcon name={active ? 'clock' : 'check'} size={13} color={theme.primary} />
                            <Text className="text-xs" style={{ color: theme.primary }}>
                                {active ? t("Active") : remaining === 0 ? t("Paid") : loan.status}
                            </Text>
                        </View>
                    </View>
                    <ProgressBar progress={percent} color={color} backgroundColor={color + '25'} height={6} />
                    <View className="flex-row justify-between gap-2">
                        <Text className="text-xs" style={muted}>{percent}%  ({loan.paidInstallments}/{loan.totalInstallments})</Text>
                        <Text className="text-xs shrink" numberOfLines={1} style={muted}>{loan.personName}</Text>
                    </View>
                </View>
            </View>
            <View className="flex-row">
                <View className="flex-1 items-center gap-1">
                    <Text className="text-xs" style={muted}>{t("Principal Amount")}</Text>
                    <Text numberOfLines={1} adjustsFontSizeToFit className="font-semibold" style={{ color: theme.text }}>
                        {formatCurrency(loan.principalAmount)}
                    </Text>
                </View>
                <View style={{ width: 1, backgroundColor: theme.border }} />
                <View className="flex-1 items-center gap-1">
                    <Text className="text-xs" style={muted}>{t("Remaining balance")}</Text>
                    <Text numberOfLines={1} adjustsFontSizeToFit className="font-semibold" style={{ color: remaining ? theme.danger : theme.success }}>
                        {formatCurrency(remaining)}
                    </Text>
                </View>
            </View>
            {active && <View className="gap-1">
                <Text className="text-xs" style={muted}>{loan.totalInstallments > 1 ? t("Estimated next payment") : t("Next payment")}</Text>
                <Text className="font-semibold" style={{ color: theme.primary }}>{next == null ? '—' : formatCurrency(next)}</Text>
            </View>}
        </View>
    );
}
