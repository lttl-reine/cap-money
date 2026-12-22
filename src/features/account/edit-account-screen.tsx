import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView,
    Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useTheme } from '@/theme/theme-provider';
import { normalizeColor } from '@/utils/color';
import { useAccounts } from './hooks/use-accounts';
import { useUpdateAccount } from './hooks/use-update-account';
import type { Account, UpdateAccountData } from './types/account.type';
import { parseOpeningBalance } from './utils/opening-balance';

const icons = ['wallet', 'creditCard', 'bank', 'briefcase', 'home', 'cart',
    'heart', 'star', 'gift', 'plane', 'car', 'game'] as const;
const palette = [
    '#F44336', '#EF5350', '#FF5252', '#E91E63', '#EC407A', '#9C27B0', '#AB47BC', '#673AB7',
    '#7E57C2', '#3F51B5', '#5C6BC0', '#2196F3', '#42A5F5', '#03A9F4', '#00BCD4', '#26C6DA',
    '#009688', '#26A69A', '#4CAF50', '#66BB6A', '#8BC34A', '#9CCC65', '#FFC107', '#FFB300',
    '#FF9800', '#FB8C00', '#FF7043', '#795548', '#8D6E63', '#607D8B', '#78909C',
];
const options = [
    ['isDefault', 'Default Account'],
    ['includeInTotal', 'Include in Total Balance'],
    ['isCreditCard', 'Credit Card'],
    ['isSavings', 'Savings'],
] as const;

function close() {
    if (router.canGoBack()) router.back();
    else router.replace('/account');
}

export default function EditAccountScreen({ id }: { id: string }) {
    const { theme } = useTheme();
    const query = useAccounts();
    const account = query.data?.find(item => item.id === id);
    return (
        <SafeAreaView className="flex-1" style={{ backgroundColor: theme.background }}>
            <RefreshNotice queries={query.data ? [query] : []} />
            {account ? <AccountForm account={account} /> : <>
                <Pressable className="p-4" accessibilityLabel="Close" onPress={close}>
                    <AppIcon name="x" color={theme.text} />
                </Pressable>
                {query.data ? <Text className="p-4" style={{ color: theme.text }}>Account unavailable</Text>
                    : <QueryState queries={[query]} />}
            </>}
        </SafeAreaView>
    );
}

function AccountForm({ account }: { account: Account }) {
    const { theme } = useTheme();
    const [original] = useState(account);
    const [draft, setDraft] = useState(account);
    const [balance, setBalance] = useState(() => String(account.initialBalance));
    const [editing, setEditing] = useState(false);
    const [error, setError] = useState('');
    const saving = useRef(false);
    const update = useUpdateAccount(account.id);
    const unchanged = balance === String(original.initialBalance);
    const amount = unchanged ? original.initialBalance : parseOpeningBalance(balance);
    const currency = account.currencyCode || 'VND';
    const dong = currency.toUpperCase() === 'VND';
    const selected = normalizeColor(draft.colorHex || '#2196F3').slice(0, 7).toUpperCase();
    const originalColor = normalizeColor(original.colorHex || '#2196F3').slice(0, 7).toUpperCase();
    const colors = palette.includes(originalColor) ? palette : [...palette, originalColor];
    const choices = [...new Set([...icons, original.icon].filter(isValidIcon))];

    async function save() {
        if (saving.current) return;
        if (!draft.name.trim()) return setError('Enter an account name.');
        if (!unchanged && amount === null) {
            return setError('Enter a whole amount, for example 55.550.');
        }
        const changes: UpdateAccountData = {};
        if (draft.name !== original.name) changes.name = draft.name.trim();
        if (!unchanged && amount !== null && amount !== original.initialBalance) changes.initialBalance = amount;
        if (draft.icon !== original.icon) changes.icon = draft.icon;
        if (selected !== originalColor) changes.colorHex = selected;
        for (const [key] of options) {
            if (draft[key] !== original[key]) changes[key] = draft[key];
        }
        if (!Object.keys(changes).length) return close();
        saving.current = true;
        setError('');
        try {
            await update.mutateAsync(changes);
            close();
        } catch {
            saving.current = false;
            setError('Could not save this account. Please try again.');
        }
    }

    const label = { color: theme.textMuted, backgroundColor: theme.background };
    const field = { borderColor: theme.borderFocus, color: theme.text };
    return (
        <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <View className="flex-row items-center px-4 py-2 gap-4" style={{ backgroundColor: theme.surface }}>
                <Pressable accessibilityLabel="Close" disabled={update.isPending} hitSlop={10} onPress={close}>
                    <AppIcon name="x" size={24} color={theme.text} />
                </Pressable>
                <Text className="flex-1 text-xl font-semibold" style={{ color: theme.text }}>Edit Account</Text>
                <Pressable accessibilityRole="button" className="py-3" disabled={update.isPending} onPress={save}>
                    {update.isPending ? <ActivityIndicator color={theme.primary} /> :
                        <Text className="font-bold" style={{ color: theme.primary }}>Save</Text>}
                </Pressable>
            </View>
            {!!error && <Text accessibilityRole="alert" className="px-4 pt-3" style={{ color: theme.danger }}>{error}</Text>}
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="px-4 pt-6 pb-10"
                pointerEvents={update.isPending ? 'none' : 'auto'}>
                <View>
                    <TextInput accessibilityLabel="Account Name" value={draft.name}
                        onChangeText={name => setDraft({ ...draft, name })}
                        className="rounded-xl border px-4 text-base" style={[field, { minHeight: 56 }]} />
                    <Text className="absolute -top-2 left-3 px-1 text-xs" style={label}>Account Name</Text>
                </View>
                <Text className="mt-5 mb-3 font-medium" style={{ color: theme.text }}>Icon</Text>
                <View className="flex-row flex-wrap -mx-1">
                    {choices.map(icon => {
                        const active = icon === draft.icon;
                        return (
                            <View key={icon} className="p-1" style={{ width: '16.666%' }}>
                                <Pressable accessibilityRole="button" accessibilityLabel={icon}
                                    accessibilityState={{ selected: active }} onPress={() => setDraft({ ...draft, icon })}
                                    className="items-center justify-center rounded-xl border-2"
                                    style={{ aspectRatio: 1.08, borderColor: active ? selected : 'transparent',
                                        backgroundColor: active ? selected + '22' : theme.surface }}>
                                    <AppIcon name={icon} size={23} color={active ? selected : theme.textMuted} />
                                </Pressable>
                            </View>
                        );
                    })}
                </View>
                <Text className="mt-4 mb-3 font-medium" style={{ color: theme.text }}>Color</Text>
                <View className="flex-row flex-wrap -mx-1">
                    {colors.map(colorHex => (
                        <Pressable key={colorHex} accessibilityRole="button" accessibilityLabel={colorHex}
                            accessibilityState={{ selected: colorHex === selected }} className="p-1"
                            style={{ width: '12.5%' }} onPress={() => setDraft({ ...draft, colorHex })}>
                            <View className="aspect-square items-center justify-center rounded-full"
                                style={{ backgroundColor: colorHex, borderColor: theme.text,
                                    borderWidth: colorHex === selected ? 3 : 0 }}>
                                {colorHex === selected && <AppIcon name="check" size={18} color={theme.background} />}
                            </View>
                        </Pressable>
                    ))}
                </View>
                <View className="mt-6 flex-row items-center border rounded-xl px-4" style={field}>
                    <TextInput accessibilityLabel="Initial Balance" className="flex-1 text-base"
                        style={{ color: theme.text, minHeight: 56 }} keyboardType={Platform.OS === 'ios' ? 'numbers-and-punctuation' : 'numeric'}
                        onFocus={() => setEditing(true)} onBlur={() => setEditing(false)}
                        value={!editing && amount !== null && dong ? amount.toLocaleString('vi-VN') : balance}
                        onChangeText={setBalance} />
                    <Text style={{ color: theme.textMuted }}>{dong ? '₫' : currency}</Text>
                    <Text className="absolute -top-2 left-3 px-1 text-xs" style={label}>Initial Balance</Text>
                </View>
                <Text className="mx-4 mt-2 text-xs" style={{ color: theme.textMuted }}>
                    Enter the balance to display for this account. Recording transactions won’t change this amount.
                </Text>
                <Text className="mt-5 mb-1 font-medium" style={{ color: theme.text }}>Currency</Text>
                <View className="flex-row items-center gap-3 p-4 mt-4 rounded-xl" style={{ backgroundColor: theme.surface }}>
                    {dong && <Text className="text-xl">🇻🇳</Text>}
                    <View>
                        <Text className="text-base font-medium" style={{ color: theme.text }}>{dong ? 'Vietnamese Dong' : currency}</Text>
                        {dong && <Text style={{ color: theme.textMuted }}>VND (₫)</Text>}
                    </View>
                </View>
                {options.map(([key, title]) => (
                    <View key={key} className="flex-row items-center gap-2 px-4 py-3 mt-4 rounded-xl"
                        style={{ backgroundColor: theme.surface, minHeight: 64 }}>
                        <View className="flex-1">
                            <Text className="text-base font-medium" style={{ color: theme.text }}>{title}</Text>
                            {key === 'includeInTotal' && <Text className="text-xs" style={{ color: theme.textMuted }}>
                                Include this balance in your total balance
                            </Text>}
                        </View>
                        <Switch accessibilityLabel={title} value={!!draft[key]}
                            trackColor={{ true: theme.primary, false: theme.surfaceStrong }}
                            onValueChange={value => setDraft({ ...draft, [key]: value })} />
                    </View>
                ))}
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
