import { useLanguage } from '@/language';
import { useBudgets } from './hooks/use-budgets';
import { useUpdateBudget } from './hooks/use-update-budget';
import { budgetCategoryIds } from './utils/budget-statistics';
import { InvalidRoute } from '@/components/ui/invalid-route';
import { isDocumentId } from '@/utils/route-params';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon, isValidIcon, type IconName } from '@/components/ui/icons';
import { CalendarButton } from '@/components/ui/date-picket';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useCategories } from '@/features/category/hooks/use-categories';
import { useTheme } from '@/theme/theme-provider';
import { colorPalette } from '@/theme/color-palette';
import { formatCurrency } from '@/utils/format-currency';
import { useCreateBudget } from './hooks/use-create-budget';
import type { Budget, BudgetFrequency } from './types/budget.type';

const cycles = [
    ['DAILY', 'Daily', 'sun'], ['WEEKLY', 'Weekly', 'calendar'],
    ['BIWEEKLY', 'Biweekly', 'calendar'], ['MONTHLY', 'Monthly', 'repeat'],
    ['YEARLY', 'Yearly', 'calendar'], ['CUSTOM', 'Custom Range', 'pencil'],
] as const;
const icons: IconName[] = [
    'creditCard', 'cart', 'shoppingBag', 'home', 'car',
    'food', 'drama', 'heart', 'graduationCap', 'briefcase',
    'plane', 'gift', 'game', 'clothing', 'users',
];
const midnight = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

function close() {
    if (router.canGoBack()) router.back();
    else router.replace('/budget');
}

export default function CreateBudgetScreen() {
    const { editId } = useLocalSearchParams();
    if (editId === undefined) return <BudgetForm />;
    return isDocumentId(editId) ? <EditBudget id={editId} /> : <InvalidRoute />;
}

function EditBudget({ id }: { id: string }) {
    const budgets = useBudgets();
    if (!budgets.data) return <QueryState queries={[budgets]} />;
    const budget = budgets.data.find(item => item.id === id);
    return budget ? <BudgetForm key={id} initial={budget} /> : <InvalidRoute />;
}

function BudgetForm({ initial }: { initial?: Budget }) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const update = useUpdateBudget();
    const create = useCreateBudget();
    const categories = useCategories();
    const [name, setName] = useState(initial?.name ?? '');
    const [input, setInput] = useState(initial ? String(initial.amount) : '');
    const [frequency, setFrequency] = useState<BudgetFrequency>(initial?.frequency ?? 'MONTHLY');
    const [start, setStart] = useState(() => new Date(initial?.startDate ?? initial?.createdAt ?? Date.now()));
    const [end, setEnd] = useState(() => new Date(initial?.endDate ?? Date.now()));
    const [global, setGlobal] = useState(initial?.isGlobal ?? true);
    const [selected, setSelected] = useState<string[]>(() => initial ? budgetCategoryIds(initial) : []);
    const [rollover, setRollover] = useState(initial?.rollover ?? false);
    const [color, setColor] = useState(initial?.colorHex ?? '#2196F3');
    const [icon, setIcon] = useState<IconName>(initial && isValidIcon(initial.icon) ? initial.icon : 'creditCard');
    const mutation = initial ? update : create;
    const lock = useRef(false);
    const custom = frequency === 'CUSTOM';
    const anchored = custom || frequency === 'BIWEEKLY';
    const digits = /^\d{1,3}(\.\d{3})+$/.test(input) ? input.replaceAll('.', '') : input;
    const amount = Number(digits);
    const validAmount = /^\d+$/.test(digits) && Number.isSafeInteger(amount) && amount > 0;
    const validRange = !custom || midnight(end) >= midnight(start);
    const expenses = categories.data?.filter(item => item.type === 'EXPENSE') ?? [];
    const ids = global ? [] : selected;
    const valid = !!name.trim() && validAmount && validRange && (global || ids.length > 0);
    const current = cycles.find(([value]) => value === frequency)!;
    const text = { color: theme.text };
    const muted = { color: theme.textMuted };
    const surface = { backgroundColor: theme.surface };
    const label = (title: string) => <Text className="mt-5 mb-3 font-medium" style={text}>{title}</Text>;
    const tile = (active: boolean) => ({
        backgroundColor: active ? theme.primary : theme.surface,
        borderColor: active ? theme.primary : theme.surfaceStrong,
    });
    const foreground = (active: boolean) => active ? theme.primaryForeground : theme.text;

    async function submit() {
        if (!valid || lock.current) return;
        lock.current = true;
        try {
            const values = {
                name: name.trim(), amount, frequency, icon, colorHex: color,
                startDate: anchored ? midnight(start) : null,
                endDate: custom ? midnight(end) : null,
                isGlobal: global, rollover: !custom && rollover,
                categoryIdsJson: JSON.stringify({ ids }),
            };
            if (initial) {
                const changes = {
                    ...values,
                    ...(global === initial.isGlobal && JSON.stringify(selected) === JSON.stringify(budgetCategoryIds(initial))
                        ? { categoryIdsJson: initial.categoryIdsJson } : {}),
                    ...(initial.frequency === frequency && !anchored
                        ? { startDate: initial.startDate, endDate: initial.endDate } : {}),
                    ...(initial.icon && !isValidIcon(initial.icon) && icon === 'creditCard'
                        ? { icon: initial.icon } : {}),
                };
                await update.mutateAsync({ id: initial.id, changes });
            } else {
                await create.mutateAsync({
                    ...values, isPinned: false, categoryBudgetsJson: JSON.stringify({ budgets: {} }),
                    customCategoryIdsJson: null, customCategoryBudgetsJson: null,
                });
            }
            close();
        } catch {
            lock.current = false;
        }
    }

    return (
        <SafeAreaView className="flex-1" style={{ backgroundColor: theme.background }}>
            <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <View className="flex-row items-center justify-between px-4 py-3">
                    <Pressable disabled={mutation.isPending} onPress={close} hitSlop={6}
                        className="rounded-full py-2 w-20 items-center" style={{ backgroundColor: theme.surfaceStrong }}>
                        <Text style={text}>{t("Cancel")}</Text>
                    </Pressable>
                    <Text className="font-bold text-lg" style={text}>{initial ? t("Edit Budget") : t("Add Budget")}</Text>
                    <View className="w-20" />
                </View>
                <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="px-4 pt-2 pb-8"
                    pointerEvents={mutation.isPending ? 'none' : 'auto'}>
                    <View className="flex-row items-center p-4 rounded-2xl gap-3" style={surface}>
                        <View className="w-12 h-12 rounded-full items-center justify-center" style={{ backgroundColor: color + '22' }}>
                            <AppIcon name={icon} size={24} color={color} />
                        </View>
                        <View className="flex-1">
                            <Text className="text-base font-medium" numberOfLines={1} style={name.trim() ? text : muted}>
                                {name.trim() || t("Budget Name")}
                            </Text>
                            <View className="flex-row items-center gap-1">
                                <AppIcon name={current[2]} size={13} color={theme.textMuted} />
                                <Text className="text-xs shrink" style={muted}>{t(current[1])} • {global ? t("Total") : t("Category")}</Text>
                            </View>
                        </View>
                        <Text className="font-bold text-base max-w-[42%]" numberOfLines={1} adjustsFontSizeToFit
                            style={{ color: theme.success }}>{formatCurrency(validAmount ? amount : 0)}</Text>
                    </View>
                    {label(t("Budget Name"))}
                    <TextInput accessibilityLabel={t("Budget Name")} placeholder={t("E.g.: Daily spending")} value={name}
                        onChangeText={setName} placeholderTextColor={theme.textMuted} className="rounded-xl px-4 text-base"
                        style={[surface, text, { minHeight: 54 }]} />
                    {label(t("Budget Amount"))}
                    <View className="rounded-xl justify-center" style={surface}>
                        <TextInput accessibilityLabel={t("Budget Amount")} keyboardType="number-pad" placeholder="0"
                            placeholderTextColor={theme.textMuted} className="text-center text-3xl px-10"
                            style={[text, { minHeight: 84 }]} value={input}
                            onChangeText={setInput} />
                        <Text className="absolute right-4 text-xl" style={muted}>₫</Text>
                    </View>
                    {!!input && !validAmount && <Text style={{ color: theme.danger }}>{t("Enter a positive whole amount in VND.")}</Text>}
                    {label(t("Cycle"))}
                    <View className="flex-row flex-wrap -m-1">
                        {cycles.map(([value, title, glyph]) => (
                            <View key={value} className="w-1/2 p-1">
                                <Pressable accessibilityRole="button" accessibilityState={{ selected: frequency === value }}
                                    onPress={() => setFrequency(value)} style={tile(frequency === value)}
                                    className="flex-row items-center justify-center gap-2 min-h-12 py-3 rounded-xl border">
                                    <AppIcon name={glyph} size={18} color={foreground(frequency === value)} />
                                    <Text style={{ color: foreground(frequency === value) }}>{t(title)}</Text>
                                </Pressable>
                            </View>
                        ))}
                    </View>
                    {anchored && <View className="gap-2 mt-4">
                        <CalendarButton label={t("Start date")} value={start} onChange={setStart} />
                        {custom && <CalendarButton label={t("End date")} value={end} onChange={setEnd} />}
                        {!validRange && <Text style={{ color: theme.danger }}>{t("End date must be on or after the start date.")}</Text>}
                    </View>}
                    <View className="flex-row items-center rounded-xl gap-3 p-4 mt-5" style={surface}>
                        <AppIcon name="repeat" size={20} color={theme.textMuted} />
                        <View className="flex-1">
                            <Text className="font-medium" style={text}>{t("Roll over budget")}</Text>
                            <Text className="text-xs mt-1" style={muted}>{custom ? t("Custom ranges are one-time budgets.")
                                : t("Unspent or overspent amounts carry into the next period")}</Text>
                        </View>
                        <Switch accessibilityLabel={t("Roll over budget")} disabled={custom} value={!custom && rollover}
                            trackColor={{ true: theme.primary, false: theme.surfaceStrong }} onValueChange={setRollover} />
                    </View>
                    {label(t("Budget Type"))}
                    <View className="flex-row gap-2">
                        {[true, false].map(total => (
                            <Pressable key={String(total)} accessibilityRole="button" accessibilityState={{ selected: global === total }}
                                onPress={() => setGlobal(total)} style={tile(global === total)}
                                className="flex-1 rounded-2xl border items-center justify-center py-4 gap-1">
                                <AppIcon name={total ? 'globe' : 'folder'} size={26} color={foreground(global === total)} />
                                <Text className="text-base font-bold mt-1" style={{ color: foreground(global === total) }}>
                                    {total ? t("Total") : t("Category")}
                                </Text>
                                <Text className="text-xs text-center" style={global === total ? { color: theme.primaryForeground } : muted}>
                                    {total ? t("All spending") : t("Sync from categories")}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                    {!global && <View className="mt-4 gap-2">
                        {!categories.data ? <QueryState queries={[categories]} /> : <>
                            <RefreshNotice queries={[categories]} />
                            <Text style={muted}>{expenses.length ? t("Choose one or more expense categories") : t("No expense categories yet.")}</Text>
                            <View className="flex-row flex-wrap gap-2">
                                {expenses.map(item => {
                                    const active = selected.includes(item.id);
                                    return (
                                        <Pressable key={item.id} accessibilityRole="checkbox" accessibilityState={{ checked: active }}
                                            style={tile(active)} className="px-4 py-3 rounded-full border"
                                            onPress={() => setSelected(old => active ? old.filter(id => id !== item.id) : [...old, item.id])}>
                                            <Text style={{ color: foreground(active) }}>{item.name}</Text>
                                        </Pressable>
                                    );
                                })}
                            </View>
                        </>}
                    </View>}
                    {label(t("Color"))}
                    <View className="flex-row flex-wrap">
                        {colorPalette.map(hex => (
                            <Pressable key={hex} accessibilityLabel={hex} accessibilityRole="button"
                                accessibilityState={{ selected: hex === color }} onPress={() => setColor(hex)}
                                className="w-1/6 aspect-square pr-2 pb-2">
                                <View className="flex-1 rounded-full items-center justify-center"
                                    style={{ backgroundColor: hex, borderColor: theme.text, borderWidth: hex === color ? 3 : 0 }}>
                                    {hex === color && <AppIcon name="check" color="#fff" size={20} />}
                                </View>
                            </Pressable>
                        ))}
                    </View>
                    {label(t("Icon"))}
                    <View className="flex-row flex-wrap px-2">
                        {icons.map(glyph => (
                            <Pressable key={glyph} accessibilityLabel={glyph} accessibilityRole="button"
                                accessibilityState={{ selected: glyph === icon }} onPress={() => setIcon(glyph)}
                                className="w-1/5 aspect-square p-1.5">
                                <View className="flex-1 rounded-full items-center justify-center"
                                    style={{ backgroundColor: glyph === icon ? color : theme.surfaceStrong }}>
                                    <AppIcon name={glyph} size={22} color={glyph === icon ? '#fff' : theme.textMuted} />
                                </View>
                            </Pressable>
                        ))}
                    </View>
                    {mutation.isError && <Text accessibilityRole="alert" className="mt-3" style={{ color: theme.danger }}>
                        {t("Could not save this budget. Please try again.")}
                    </Text>}
                    <Pressable disabled={!valid || mutation.isPending} accessibilityRole="button" onPress={submit}
                        className="mt-5 rounded-2xl items-center justify-center py-4"
                        style={{ backgroundColor: valid ? theme.primary : theme.textMuted, opacity: valid ? 1 : 0.7 }}>
                        {mutation.isPending ? <ActivityIndicator color={theme.primaryForeground} /> :
                            <Text className="font-bold text-base" style={{ color: valid ? theme.primaryForeground : theme.background }}>{initial ? t("Save Changes") : t("Create Budget")}</Text>}
                    </Pressable>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
