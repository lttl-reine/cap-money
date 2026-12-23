import { useTheme } from '@/theme/theme-provider';
import type { UseQueryResult } from '@tanstack/react-query';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

type Status = Pick<UseQueryResult, 'isError' | 'refetch'>;

export function QueryState({ queries }: { queries: Status[] }) {
    const { theme } = useTheme();
    const failed = queries.filter(query => query.isError);
    return (
        <View className="flex-1 items-center justify-center px-6 py-8"
            style={{ backgroundColor: theme.background }} accessibilityLiveRegion="polite">
            <View className="items-center gap-3 rounded-3xl px-8 py-6" style={{ backgroundColor: theme.surface }}>
                {failed.length ? (
                    <>
                        <Text className="text-base font-semibold" style={{ color: theme.text }}>Không thể tải dữ liệu</Text>
                        <Pressable accessibilityRole="button" className="rounded-full px-6 py-3"
                            style={{ backgroundColor: theme.primary }}
                            onPress={() => failed.forEach(query => void query.refetch({ cancelRefetch: false }))}>
                            <Text className="font-semibold" style={{ color: theme.primaryForeground }}>Thử lại</Text>
                        </Pressable>
                    </>
                ) : (
                    <>
                        <ActivityIndicator size="large" color={theme.primary} />
                        <Text style={{ color: theme.textMuted }}>Đang tải dữ liệu…</Text>
                    </>
                )}
            </View>
        </View>
    );
}

export function RefreshNotice({ queries }: { queries: Status[] }) {
    const { theme } = useTheme();
    const failed = queries.filter(query => query.isError);
    if (!failed.length) return null;
    return (
        <Pressable accessibilityRole="button" className="px-4 pb-2 pt-12"
            style={{ backgroundColor: theme.background }}
            onPress={() => failed.forEach(query => void query.refetch())}>
            <Text style={{ color: theme.danger }}>Dữ liệu có thể đã cũ. Thử tải lại</Text>
        </Pressable>
    );
}
