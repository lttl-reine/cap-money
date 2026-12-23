import { useLanguage } from '@/language';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarButton } from '@/components/ui/date-picket';
import { QueryState } from '@/components/ui/query-state';
import { SelectDropdown } from '@/components/ui/select-dropdown';
import { useAccounts } from '@/features/account/hooks/use-accounts';
import { parseOpeningBalance } from '@/features/account/utils/opening-balance';
import { useTheme } from '@/theme/theme-provider';
import { loanTypes } from './components/loan-card';
import { useCreateLoan } from './hooks/use-loans';
import type { LoanType } from './types/loan';

export default function AddLoanScreen() {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const accounts = useAccounts();
    const create = useCreateLoan();
    const lock = useRef(false);
    const [type, setType] = useState<LoanType>('LENT');
    const [name, setName] = useState('');
    const [person, setPerson] = useState('');
    const [note, setNote] = useState('');
    const [input, setInput] = useState('');
    const [count, setCount] = useState('1');
    const [choice, setChoice] = useState('');
    const [start, setStart] = useState(() => new Date());
    const [due, setDue] = useState(() => new Date());
    const [hasDue, setHasDue] = useState(false);
    const principal = parseOpeningBalance(input);
    const payments = Number(count);
    const available = accounts.data?.filter(item => item.currencyCode?.toUpperCase() === 'VND') ?? [];
    const account = choice ? available.find(item => item.id === choice)
        : available.find(item => item.isDefault) ?? available[0];
    const dueDate = new Date(due.getFullYear(), due.getMonth(), due.getDate(), 23, 59, 59, 999);
    const valid = !!(name.trim() && person.trim() && account && principal && principal > 0 &&
        /^\d+$/.test(count) && Number.isSafeInteger(payments) && payments > 0 && payments <= principal &&
        (!hasDue || dueDate >= start));

    function save() {
        if (!valid || lock.current || !account || !principal) return;
        lock.current = true;
        create.mutate({
            name: name.trim(), personName: person.trim(), type, linkedAccountId: account.id,
            principalAmount: principal, totalInstallments: payments, startDate: start.getTime(),
            dueDate: hasDue ? dueDate.getTime() : null, note: note.trim(),
        }, {
            onSuccess: () => router.back(),
            onError: () => { lock.current = false; },
        });
    }

    function field(label: string, value: string, change: (value: string) => void, numeric = false) {
        return (
            <View className="gap-2">
                <Text style={{ color: theme.text }}>{label}</Text>
                <TextInput accessibilityLabel={label} value={value} onChangeText={change}
                    keyboardType={numeric ? 'number-pad' : 'default'}
                    className="p-4 rounded-xl text-base" style={{ backgroundColor: theme.surface, color: theme.text }} />
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1" style={{ backgroundColor: theme.background }}>
            <View className="flex-row items-center justify-between p-4">
                <Pressable disabled={create.isPending} onPress={() => router.back()} hitSlop={10}>
                    <Text style={{ color: theme.primary }}>{t("Cancel")}</Text>
                </Pressable>
                <Text className="font-bold text-lg" style={{ color: theme.text }}>{t("Add Loan")}</Text>
                <View className="w-12" />
            </View>
            {!accounts.data ? <QueryState queries={[accounts]} /> :
                <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                    <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="px-4 pb-8 gap-4"
                        pointerEvents={create.isPending ? 'none' : 'auto'}>
                        <View className="flex-row gap-2">
                            {loanTypes.map(item => (
                                <Pressable key={item.type} accessibilityRole="radio" accessibilityState={{ checked: type === item.type }}
                                    className="flex-1 rounded-xl justify-center p-3" onPress={() => setType(item.type)}
                                    style={{ backgroundColor: type === item.type ? theme.primary : theme.surface }}>
                                    <Text className="text-center" style={{ color: type === item.type ? theme.primaryForeground : theme.text }}>
                                        {t(item.label)}
                                    </Text>
                                </Pressable>
                            ))}
                        </View>
                        {field(t("Loan name"), name, setName)}
                        {field(t("Person"), person, setPerson)}
                        {field(t("Principal amount (VND)"), input, setInput, true)}
                        {field(t("Number of payments"), count, setCount, true)}
                        <Text style={{ color: theme.text }}>{t("Linked account")}</Text>
                        {available.length ? <SelectDropdown items={available.map(a => ({ id: a.id, label: a.name }))}
                            value={account?.id} onChange={item => setChoice(item.id)} /> :
                            <Text style={{ color: theme.warning }}>{t("A VND account is required.")}</Text>}
                        <CalendarButton label={t("Start date")} value={start} onChange={setStart} />
                        <View className="flex-row items-center justify-between">
                            <Text style={{ color: theme.text }}>{t("Set due date")}</Text>
                            <Switch value={hasDue} onValueChange={setHasDue} />
                        </View>
                        {hasDue && <CalendarButton label={t("Due date")} value={due} onChange={setDue} />}
                        {hasDue && dueDate < start && <Text style={{ color: theme.danger }}>{t("Due date must follow the start date.")}</Text>}
                        {field(t("Note (optional)"), note, setNote)}
                        <Text style={{ color: theme.textMuted }}>{t("Zero interest. Recording a loan leaves account balances unchanged.")}</Text>
                        {create.isError && <Text style={{ color: theme.danger }}>{t("Could not save the loan. Try again.")}</Text>}
                        <Pressable accessibilityRole="button" disabled={!valid || create.isPending} onPress={save}
                            className="p-4 rounded-xl items-center" style={{ backgroundColor: valid ? theme.primary : theme.surfaceStrong }}>
                            <Text className="font-semibold" style={{ color: valid ? theme.primaryForeground : theme.textMuted }}>
                                {create.isPending ? t("Saving…") : t("Add Loan")}
                            </Text>
                        </Pressable>
                    </ScrollView>
                </KeyboardAvoidingView>}
        </SafeAreaView>
    );
}
