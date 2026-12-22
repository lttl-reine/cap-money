import { useTheme } from '@/theme/theme-provider';
import type { UseQueryResult } from '@tanstack/react-query';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

type Status = Pick<UseQueryResult, 'isError' | 'refetch'>;

export function QueryState({ queries }: { queries: Status[] }) {
    const { theme } = useTheme();
    const failed = queries.filter(query => query.isError);
    return (
        <View className="flex-1 items-center justify-center" style={{ backgroundColor: theme.background }}>
            {failed.length ? (
                <Pressable accessibilityRole="button" className="p-4"
                    onPress={() => failed.forEach(query => void query.refetch())}>
                    <Text style={{ color: theme.text }}>Không thể tải dữ liệu. Thử lại</Text>
                </Pressable>
            ) : <ActivityIndicator color={theme.primary} />}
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
