
import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';

import { Divider } from '@/components/ui/divider';
import { IconButton } from '@/components/ui/icon-button';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { useTheme } from '@/theme/theme-provider';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CategoryRow } from './components/category-row';
import {
    getCategories,
} from './services/category-service';
import { Category, CategoryType } from './types/category.type';


type CategoryScreenProps = {
    backupId: string;
};

export const CategoryScreen = () => {
    const { theme } = useTheme();

    const [transactionType, setTransactionType] =
        useState<CategoryType>('INCOME');

    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const insets = useSafeAreaInsets();

    const backupId = 'dc6ecfe6-ed7c-444c-8d53-b00fe2a77c86';

    // Get categories from Firestore
    const fetchCategories = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await getCategories(backupId);
            setCategories(result);
        } catch (err) {
            console.error('Failed to fetch categories:', err);
            setError('Không thể tải danh mục.');
        } finally {
            setLoading(false);
        }
    }, [backupId]);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    // Filter categories by transaction type
    const filteredCategories = categories.filter(
        (item) => item.type === transactionType,
    );

    return (

        <View
            className="flex-1"
            style={{ backgroundColor: theme.background }}
        >
            <ScrollView
                className="flex-1"
                style={{ backgroundColor: theme.background }}
                contentContainerClassName="px-4 pt-4 pb-8 gap-5"
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View className="mt-8">
                    <IconButton
                        name="chevLeft"
                        size="sm"
                        onPress={() => router.back()}
                    />

                    <Text
                        style={{ color: theme.text }}
                        className="text-2xl font-bold text-center"
                    >
                        Danh mục
                    </Text>
                </View>

                {/* Transaction type */}
                <SegmentedControl
                    options={[
                        { label: 'Thu nhập', value: 'INCOME' },
                        { label: 'Chi tiêu', value: 'EXPENSE' },
                    ]}
                    value={transactionType}
                    onChange={setTransactionType}
                    size="md"
                    fullWidth
                    className="w-full "
                />

                {/* Category title */}
                <Text
                    style={{ color: theme.textMuted }}
                    className="text-base font-bold mt-4"
                >
                    Danh mục
                </Text>

                {/* Category list */}
                <View
                    style={{ backgroundColor: theme.backgroundHigh }}
                    className="w-full rounded-xl p-2"
                >
                    {loading ? (
                        <View className="py-8 items-center">
                            <ActivityIndicator color={theme.primary} />
                        </View>
                    ) : error ? (
                        <View className="py-6 items-center gap-3">
                            <Text style={{ color: theme.danger }}>
                                {error}
                            </Text>

                            <Text
                                onPress={fetchCategories}
                                style={{ color: theme.primary }}
                                className="font-semibold"
                            >
                                Thử lại
                            </Text>
                        </View>
                    ) : filteredCategories.length === 0 ? (
                        <View className="py-8 items-center">
                            <Text style={{ color: theme.textMuted }}>
                                Chưa có danh mục nào.
                            </Text>
                        </View>
                    ) : (
                        filteredCategories.map((item, index) => (
                            <View key={item.id}>
                                <CategoryRow
                                    name={item.name}
                                    iconName={item.icon}
                                    iconColor={item.colorHex}
                                />

                                {index < filteredCategories.length - 1 && (
                                    <Divider orientation="horizontal" />
                                )}
                            </View>
                        ))
                    )}
                </View>
            </ScrollView>

            {/* Footer cố định */}
            <View
                className="px-4 pt-3"
                style={{
                    backgroundColor: theme.background,
                    borderTopWidth: 1,
                    borderTopColor: theme.surfaceStrong,
                    paddingBottom: Math.max(insets.bottom, 12),
                }}
            >
                <Pressable
                    onPress={() => {
                        // TODO: Navigate to create category screen
                    }}
                    className="flex-row items-center justify-center gap-2 py-3"
                >
                    <IconButton
                        name="plus"
                        size="xs"
                        variant="primary"
                    />
                    <Text
                        className="font-bold"
                        style={{ color: theme.primary }}
                    >
                        Add new category
                    </Text>
                </Pressable>
            </View>
        </View>

    );
};
