import { useLanguage } from '@/language';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView,
    Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarButton } from '@/components/ui/date-picket';
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useTheme } from '@/theme/theme-provider';
import { normalizeColor } from '@/utils/color';
import { formatCurrency } from '@/utils/format-currency';
import { useAccounts } from './hooks/use-accounts';
import { useTransfer } from './hooks/use-transfer';
import type { Account } from './types/account.type';
import { parseOpeningBalance } from './utils/opening-balance';

function close() {
    if (router.canGoBack()) router.back();
    else router.replace('/account');
}

function AccountChoice({ account, label, onPress }: {
    account?: Account; label: string; onPress: () => void;
}) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const color = normalizeColor(account?.colorHex || theme.primary).slice(0, 7);
    return (
        <Pressable accessibilityRole="button" onPress={onPress} className="flex-row items-center gap-2 py-2">
            <View className="w-12 h-12 rounded-full items-center justify-center" style={{ backgroundColor: color + '22' }}>
                <AppIcon name={account && isValidIcon(account.icon) ? account.icon : 'wallet'} color={color} size={23} />
            </View>
            <View className="flex-1 gap-1">
                <Text className="text-xs" style={{ color: theme.textMuted }}>{label}</Text>
                <View className="flex-row items-center gap-1">
                    <Text numberOfLines={1} className="shrink text-base font-semibold" style={{ color: theme.text }}>
                        {account?.name ?? t("Select")}
                    </Text>
                    <Text className="text-xs px-1 rounded" style={{ backgroundColor: theme.surfaceStrong, color: theme.textMuted }}>VND</Text>
                </View>
            </View>
            {account && <Text numberOfLines={1} adjustsFontSizeToFit className="max-w-[40%] font-semibold"
                style={{ color: theme.success }}>{formatCurrency(account.initialBalance)}</Text>}
            <AppIcon name="chevRight" color={theme.textMuted} size={16} />
        </Pressable>
    );
}

export default function TransferScreen() {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const query = useAccounts();
    const transfer = useTransfer();
    const [input, setInput] = useState('');
    const [note, setNote] = useState('');
    const [date, setDate] = useState(() => new Date());
    const [picker, setPicker] = useState<'from' | 'to' | null>(null);
    const [pair, setPair] = useState<[string, string] | null>(null);
    const lock = useRef(false);
    const accounts = query.data?.filter(a => a.currencyCode?.toUpperCase() === 'VND'
        && Number.isSafeInteger(a.initialBalance)) ?? [];
    const first = accounts.find(a => a.isDefault) ?? accounts[0];
    const from = pair ? accounts.find(a => a.id === pair[0]) : first;
    const to = pair ? accounts.find(a => a.id === pair[1]) : accounts.find(a => a.id !== first?.id);
    const amount = parseOpeningBalance(input);
    const valid = !!from && !!to && from.id !== to.id && amount !== null && amount > 0
        && Number.isSafeInteger(from.initialBalance - amount) && Number.isSafeInteger(to.initialBalance + amount);
    const surface = { backgroundColor: theme.surface };
    const muted = { color: theme.textMuted };

    function submit() {
        if (!valid || !from || !to || !amount || lock.current) return;
        lock.current = true;
        transfer.mutate({
            fromAccountId: from.id, toAccountId: to.id, amount, date: date.getTime(), note: note.trim(),
        }, {
            onSuccess: close,
            onError: () => { lock.current = false; },
        });
    }

    function choose(id: string) {
        const source = from?.id ?? '';
        const target = to?.id ?? '';
        if (picker === 'from') setPair([id, id === target ? source : target]);
        else setPair([id === source ? target : source, id]);
        setPicker(null);
    }

    return (
        <SafeAreaView className="flex-1" style={{ backgroundColor: theme.background }}>
            <View className="flex-row items-center px-4 py-3">
                <Pressable accessibilityLabel={t("Close")} disabled={transfer.isPending} onPress={close}
                    className="h-11 w-11 rounded-full items-center justify-center" style={{ backgroundColor: theme.surfaceStrong }}>
                    <AppIcon name="x" color={theme.textMuted} size={20} />
                </Pressable>
                <Text adjustsFontSizeToFit numberOfLines={1} className="flex-1 text-center text-base font-bold"
                    style={{ color: theme.text }}>{t("Transfer between accounts")}</Text>
                <View className="w-11" />
            </View>
            {!query.data ? <QueryState queries={[query]} /> :
                <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                    <RefreshNotice queries={[query]} />
                    <ScrollView keyboardShouldPersistTaps="handled" pointerEvents={transfer.isPending ? 'none' : 'auto'}
                        contentContainerClassName="px-4 pb-4 gap-3" contentContainerStyle={{ flexGrow: 1 }}>
                        <View className="rounded-3xl py-5 px-4 items-center" style={surface}>
                            <View className="flex-row items-center">
                                <TextInput accessibilityLabel={t("Transfer amount")} keyboardType="number-pad" value={input}
                                    onChangeText={setInput} placeholder="0" placeholderTextColor={theme.textMuted}
                                    className="flex-1 px-7 py-2 text-center text-4xl" style={{ color: theme.text }} />
                                <Text className="absolute right-4 text-xl" style={muted}>₫</Text>
                            </View>
                            <View className="flex-row items-center gap-2 mt-2">
                                <View className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.success }} />
                                <Text style={muted}>{t("Available:")} {from ? formatCurrency(from.initialBalance) : '—'}</Text>
                            </View>
                        </View>
                        <View className="rounded-3xl px-4 py-3" style={surface}>
                            <AccountChoice account={from} label={t("From Account")} onPress={() => setPicker('from')} />
                            <View className="items-center justify-center my-1">
                                <View className="absolute left-6 h-6 w-px" style={{ backgroundColor: theme.borderFocus }} />
                                <Pressable accessibilityLabel={t("Swap accounts")} accessibilityRole="button" disabled={!from || !to}
                                    onPress={() => from && to && setPair([to.id, from.id])}
                                    className="w-11 h-11 rounded-full items-center justify-center"
                                    style={{ backgroundColor: theme.surfaceStrong }}>
                                    <View style={{ transform: [{ rotate: '90deg' }] }}>
                                        <AppIcon name="arrowLeftRight" size={18} color={theme.textMuted} />
                                    </View>
                                </Pressable>
                            </View>
                            <AccountChoice account={to} label={t("To Account")} onPress={() => setPicker('to')} />
                        </View>
                        {accounts.length < 2 ? <Text style={{ color: theme.warning }}>{t("Two VND accounts with valid balances are required.")}</Text>
                            : !!input && !valid ? <Text style={{ color: theme.danger }}>{t("Select two accounts and enter a positive whole VND amount.")}</Text>
                            : valid && from && amount && from.initialBalance < amount ?
                                <Text style={{ color: theme.warning }}>{t("Source balance after transfer:")} {formatCurrency(from.initialBalance - amount)}</Text> : null}
                        <View className="flex-row items-center rounded-2xl gap-3 p-4" style={surface}>
                            <View className="w-10 h-10 rounded-xl items-center justify-center" style={{ backgroundColor: theme.surfaceStrong }}>
                                <AppIcon name="listOrder" size={18} color={theme.textMuted} />
                            </View>
                            <TextInput accessibilityLabel={t("Transfer details")} value={note} onChangeText={setNote}
                                placeholder={t("Add details")} placeholderTextColor={theme.textMuted}
                                className="flex-1 text-base" style={{ color: theme.text }} />
                        </View>
                        <CalendarButton label={t("Transfer date")} value={date} onChange={setDate} />
                        <View className="flex-row items-center rounded-xl gap-3 p-3 mt-2" style={{ backgroundColor: theme.surfaceStrong }}>
                            <AppIcon name="info" size={17} color={theme.textMuted} />
                            <Text className="flex-1 text-xs leading-5" style={muted}>
                                {t("This only records a transfer you made elsewhere. No real money is sent.")}
                            </Text>
                        </View>
                        {transfer.isError && <Text accessibilityRole="alert" style={{ color: theme.danger }}>
                            {t("Could not confirm the transfer. Check your connection and balances before retrying.")}
                        </Text>}
                        <View className="flex-1" />
                        <View className="pt-5 border-t" style={{ borderColor: theme.border }}>
                            <Pressable accessibilityRole="button" disabled={!valid || transfer.isPending} onPress={submit}
                                className="flex-row items-center justify-center rounded-2xl gap-2 py-4"
                                style={{ backgroundColor: valid ? theme.primary : theme.surfaceStrong }}>
                                {transfer.isPending ? <ActivityIndicator color={theme.primaryForeground} /> :
                                    <AppIcon name="arrowLeftRight" color={valid ? theme.primaryForeground : theme.textMuted} size={20} />}
                                <Text className="text-base font-bold" style={{ color: valid ? theme.primaryForeground : theme.textMuted }}>
                                    {t("Transfer Money")}
                                </Text>
                            </Pressable>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>}
            <Modal visible={!!picker} animationType="fade" transparent onRequestClose={() => setPicker(null)}>
                <Pressable accessibilityLabel={t("Dismiss")} onPress={() => setPicker(null)} className="absolute inset-0 bg-black/50" />
                <SafeAreaView edges={['bottom']} className="mt-auto max-h-[75%] rounded-t-3xl px-5 pt-5 pb-4" style={surface}>
                    <Text className="mb-3 text-lg font-semibold" style={{ color: theme.text }}>
                        {picker === 'from' ? t("From Account") : t("To Account")}
                    </Text>
                    <ScrollView>
                        {accounts.map(account => <AccountChoice key={account.id} account={account}
                            label={account.id === from?.id ? t("From Account") : account.id === to?.id ? t("To Account") : t("Account")}
                            onPress={() => choose(account.id)} />)}
                    </ScrollView>
                    <Pressable className="items-center py-3" onPress={() => setPicker(null)}>
                        <Text style={{ color: theme.primary }}>{t("Cancel")}</Text>
                    </Pressable>
                </SafeAreaView>
            </Modal>
        </SafeAreaView>
    );
}
