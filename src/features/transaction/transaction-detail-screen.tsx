import { useTransactionPhoto } from './hooks/use-transaction-photo';
import { useLanguage } from '@/language';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Image, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { InvalidRoute } from '@/components/ui/invalid-route';
import { isDocumentId } from '@/utils/route-params';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { useAccounts } from '@/features/account/hooks/use-accounts';
import { useCategories } from '@/features/category/hooks/use-categories';
import { useTheme } from '@/theme/theme-provider';
import { normalizeColor } from '@/utils/color';
import { formatCurrency } from '@/utils/format-currency';
import { formatCreatedAt } from '@/utils/format-date';
import { useTransactionById } from './hooks/use-transaction-by-id';
import { useTransactionAction } from './hooks/use-transaction-action';
import { useTransactions } from './hooks/use-transactions';

function close() {
    if (router.canGoBack()) router.back();
    else router.replace('/calendar');
}

export default function TransactionDetailScreen() {
    const { id } = useLocalSearchParams();
    return isDocumentId(id) ? <TransactionDetail key={id} id={id} /> : <InvalidRoute />;
}

function TransactionDetail({ id }: { id: string }) {
    const { t, locale } = useLanguage();
    const { theme } = useTheme();
    const accounts = useAccounts();
    const categories = useCategories();
    const query = useTransactionById(id);
    const history = useTransactions();
    const refreshControl = usePullToRefresh(query, accounts, categories, history);
    const action = useTransactionAction(id);
    const [dialog, setDialog] = useState<'menu' | 'delete' | null>(null);
    const [picking, setPicking] = useState(false);
    const [error, setError] = useState('');
    const [brokenPhoto, setBrokenPhoto] = useState('');
    const busy = picking || action.isPending;
    const item = query.data;
    const { uri, loading } = useTransactionPhoto(id, item?.photoPath);
    const position = useMemo(() => {
        if (!item || !history.data?.some(row => row.id === id)) return null;
        return 1 + history.data.filter(row => row.date > item.date ||
            (row.date === item.date && (row.createdAt > item.createdAt ||
                (row.createdAt === item.createdAt && row.id < id)))).length;
    }, [history.data, item, id]);

    async function pickPhoto() {
        if (busy) return;
        setError('');
        setPicking(true);
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1],
                quality: 0.9,
            });
            if (result.canceled) return;
            await action.mutateAsync({ type: 'photo', uri: result.assets[0].uri });
            action.reset();
        } catch {
            setError(t("Could not attach the photo. Check photo access and your connection, then try again."));
        } finally {
            setPicking(false);
        }
    }

    async function remove() {
        if (busy) return;
        setDialog(null);
        setError('');
        try {
            await action.mutateAsync({ type: 'delete' });
            close();
        } catch {
            setError(t("Could not delete this transaction. Please try again."));
        }
    }

    if (item === undefined || !accounts.data || !categories.data) {
        return <QueryState queries={[query, accounts, categories]} />;
    }
    if (!item) {
        return (
            <SafeAreaView className="flex-1 items-center justify-center" style={{ backgroundColor: theme.background }}>
                <Text style={{ color: theme.text }}>{t("Transaction unavailable")}</Text>
                <Pressable className="p-4" onPress={close}><Text style={{ color: theme.primary }}>{t("Close")}</Text></Pressable>
            </SafeAreaView>
        );
    }
    const account = accounts.data.find(row => row.id === item.accountId);
    const category = categories.data.find(row => row.id === (item.customCategoryId ?? item.category))
        ?? (!item.customCategoryId ? categories.data.find(row => row.name === item.category) : undefined);
    const icon = category && isValidIcon(category.icon) ? category.icon : 'wallet';
    const accountIcon = account && isValidIcon(account.icon) ? account.icon : 'wallet';
    const tint = normalizeColor(category?.colorHex || theme.success).slice(0, 7);
    const photo = uri && brokenPhoto !== uri ? uri : null;
    const surface = { backgroundColor: theme.surface };

    return (
        <SafeAreaView className="flex-1" style={{ backgroundColor: theme.background }}>
            <RefreshNotice queries={[query, accounts, categories]} />
            <ScrollView alwaysBounceVertical refreshControl={refreshControl} contentContainerStyle={{ flexGrow: 1, padding: 12, paddingBottom: 24 }}>
                <View className="flex-row items-center justify-between mx-1">
                    <View className="flex-row rounded-full px-1" style={surface}>
                        <Pressable accessibilityLabel={t("Transaction options")} accessibilityRole="button"
                            disabled={busy} className="p-3" onPress={() => setDialog('menu')}>
                            <AppIcon name="more" size={22} color={theme.text} />
                        </Pressable>
                        <Pressable accessibilityLabel={item.photoPath ? t("Replace photo") : t("Add photo")} accessibilityRole="button"
                            disabled={busy} className="p-3" onPress={pickPhoto}>
                            {picking ? <ActivityIndicator color={theme.primary} /> :
                                <AppIcon name="image" size={20} color={theme.text} />}
                        </Pressable>
                    </View>
                    <Pressable accessibilityLabel={t("Close")} className="rounded-full p-3" style={surface}
                        disabled={busy} onPress={close}>
                        <AppIcon name="x" size={21} color={theme.text} />
                    </Pressable>
                </View>
                <View className="flex-row items-center self-center gap-2 px-4 py-3 my-5 rounded-full" style={surface}>
                    <AppIcon name="calendar" size={16} color={theme.textMuted} />
                    <Text style={{ color: theme.textMuted }}>{formatCreatedAt(item.date, locale)}</Text>
                </View>
                {!!error && <Text accessibilityRole="alert" className="mb-3" style={{ color: theme.danger }}>{error}</Text>}
                <View className="self-center items-center justify-between overflow-hidden p-4"
                    style={{ width: '100%', maxWidth: 490, aspectRatio: 1, borderRadius: 48, backgroundColor: tint + '20' }}>
                    {photo && <Image source={{ uri: photo }} resizeMode="cover" className="absolute inset-0 w-full h-full"
                        onError={() => setBrokenPhoto(photo)} />}
                    <View className="flex-row justify-center gap-2">
                        {[
                            { label: category?.name || item.category, glyph: icon, color: '#29764E' },
                            { label: account?.name || t("Unknown account"), glyph: accountIcon, color: '#416B56' },
                        ].map(({ label, glyph, color }, index) => (
                            <View key={index} className="flex-row items-center rounded-full px-3 py-2 gap-2"
                                style={{ maxWidth: '48%', backgroundColor: color }}>
                                <AppIcon name={glyph} size={18} color="#FFFFFF" />
                                <Text numberOfLines={1} className="shrink font-semibold text-white">{label}</Text>
                            </View>
                        ))}
                    </View>
                    {!photo && <AppIcon name={icon} size={70} color={tint} />}
                    <View className="rounded-3xl px-6 py-3" style={{ backgroundColor: '#26272BEF' }}>
                        <Text adjustsFontSizeToFit numberOfLines={1} className="font-bold text-white text-3xl">
                            <Text style={{ color: item.type === 'INCOME' ? '#74DA95' : '#FF8787' }}>
                                {item.type === 'INCOME' ? '+ ' : '− '}
                            </Text>
                            {formatCurrency(item.amount)}
                        </Text>
                    </View>
                </View>
                {!!item.note && <Text className="mt-4 text-center" style={{ color: theme.text }}>{item.note}</Text>}
                {!!item.photoPath && !loading && !photo && <Text className="mt-3 text-center" style={{ color: theme.textMuted }}>{t("Photo unavailable")}</Text>}
                <View className="flex-1 min-h-8" />
                {position !== null && <View className="self-center flex-row items-center gap-2 rounded-full px-4 py-2"
                    style={{ backgroundColor: theme.surfaceStrong }}>
                    <AppIcon name="receipt" color={theme.text} size={16} />
                    <Text style={{ color: theme.text }}>{position} / {history.data?.length}</Text>
                </View>}
            </ScrollView>
            <Modal transparent animationType="fade" visible={!!dialog} onRequestClose={() => setDialog(null)}>
                <Pressable accessibilityLabel={t("Dismiss")} className="absolute inset-0 bg-black/50" onPress={() => setDialog(null)} />
                <SafeAreaView pointerEvents="box-none" className="flex-1 justify-end p-4">
                    <View className="p-3 mb-4 rounded-3xl" style={surface}>
                        {dialog === 'menu' ? <>
                            <Pressable className="flex-row items-center gap-3 p-4" onPress={() => {
                                setDialog(null);
                                router.push({ pathname: '/transaction/create', params: { editId: id } });
                            }}>
                                <AppIcon name="pencil" color={theme.text} />
                                <Text className="text-lg" style={{ color: theme.text }}>{t("Edit")}</Text>
                            </Pressable>
                            <Pressable className="flex-row items-center gap-3 p-4" onPress={() => setDialog('delete')}>
                                <AppIcon name="trash" color={theme.danger} />
                                <Text className="text-lg" style={{ color: theme.danger }}>{t("Delete")}</Text>
                            </Pressable>
                        </> : <>
                            <Text className="p-4 text-lg font-semibold" style={{ color: theme.text }}>{t("Delete this transaction?")}</Text>
                            <Text className="px-4" style={{ color: theme.textMuted }}>
                                {item.category} · {formatCurrency(item.amount)}. This cannot be undone.
                            </Text>
                            <View className="flex-row justify-end mt-3">
                                <Pressable className="p-4" onPress={() => setDialog(null)}>
                                    <Text style={{ color: theme.text }}>{t("Cancel")}</Text>
                                </Pressable>
                                <Pressable disabled={busy} className="p-4" onPress={remove}>
                                    <Text className="font-bold" style={{ color: theme.danger }}>{t("Delete")}</Text>
                                </Pressable>
                            </View>
                        </>}
                    </View>
                </SafeAreaView>
            </Modal>
        </SafeAreaView>
    );
}
