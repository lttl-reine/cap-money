import { useLanguage } from '@/language';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
import { RefreshNotice } from '@/components/ui/query-state';
import { router } from 'expo-router';
import { Fragment, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Platform,
    Pressable,
    ScrollView,
    Text,
    View,
} from 'react-native';

import { Divider } from '@/components/ui/divider';
import { IconButton } from '@/components/ui/icon-button';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { useTheme } from '@/theme/theme-provider';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CategoryActionMenu, LayoutRect } from './components/category-action-menu';
import { CategoryRow } from './components/category-row';
import { CreateCategoryModal } from './components/create-category-modal';
import { useCategories } from './hooks/use-categories';
import { useCreateCategory } from './hooks/use-create-category';
import { useUpdateCategory } from './hooks/use-update-category';
import { useDeleteCategory } from './hooks/use-delete-category';
import { Category, CategoryType } from './types/category.type';

type CategoryInput = {
    name: string;
    type: CategoryType;
    colorHex: string;
    icon: string;
};

export const CategoryScreen = () => {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();

    const [transactionType, setTransactionType] =
        useState<CategoryType>('INCOME');

    const query = useCategories();
    const refreshControl = usePullToRefresh(query);
    const categories = query.data ?? [];
    const loading = query.isPending;
    const error = query.isError && !query.data ? t("Could not load categories.") : null;
    const create = useCreateCategory();
    const update = useUpdateCategory();
    const remove = useDeleteCategory();

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(
        null,
    );
    const [menuState, setMenuState] = useState<{
        category: Category;
        anchor: LayoutRect;
    } | null>(null);
    const pendingActionRef = useRef<{
        type: 'edit' | 'delete';
        category: Category;
    } | null>(null);

    // Filter categories by transaction type
    const filteredCategories = categories.filter(
        (item) => item.type === transactionType,
    );

    // Open row action menu anchored to the trigger button
    const handleOpenMenu = (category: Category, anchor: LayoutRect) => {
        setMenuState({ category, anchor });
    };

    const handleCloseMenu = () => {
        setMenuState(null);
    };

    const flushPendingAction = () => {
        const action = pendingActionRef.current;
        if (!action) return;
        pendingActionRef.current = null;

        if (action.type === 'edit') {
            handleEditCategory(action.category);
        } else {
            handleDeleteCategory(action.category);
        }
    };

    const scheduleMenuAction = (
        type: 'edit' | 'delete',
        category: Category,
    ) => {
        pendingActionRef.current = { type, category };
        setMenuState(null);

        // iOS triggers Modal.onDismiss after dismissal; other platforms run next frame
        if (Platform.OS !== 'ios') {
            requestAnimationFrame(flushPendingAction);
        }
    };

    // Open modal in create mode
    const handleOpenCreate = () => {
        setSelectedCategory(null);
        setIsModalVisible(true);
    };

    // Open modal in edit mode
    const handleEditCategory = (category: Category) => {
        setSelectedCategory(category);
        setIsModalVisible(true);
    };

    const handleCloseModal = () => {
        setIsModalVisible(false);
        setSelectedCategory(null);
    };

    // Create category
    const handleCreateCategory = async (data: CategoryInput) => {
        // getCategories sorts by `order`, so new categories need one
        const maxOrder = categories.reduce(
            (max, item) => Math.max(max, item.order ?? 0),
            0,
        );

        await create.mutateAsync({ ...data, order: maxOrder + 1, budget: 0 });
    };

    // Update category
    const handleUpdateCategory = async (
        categoryId: string,
        data: CategoryInput,
    ) => {
        await update.mutateAsync({ id: categoryId, changes: data });
    };

    // Delete category
    const executeDeleteCategory = async (categoryId: string) => {
        try {
            await remove.mutateAsync(categoryId);
        } catch (err) {
            console.error('Failed to delete category:', err);
            if (Platform.OS === 'web') {
                window.alert(t("Could not delete category."));
            } else {
                Alert.alert(t("Error"), t("Could not delete category."));
            }
        }
    };

    const handleDeleteCategory = (category: Category) => {
        if (Platform.OS === 'web') {
            if (window.confirm(t('Delete “{name}”?', { name: category.name }))) {
                void executeDeleteCategory(category.id);
            }
            return;
        }

        Alert.alert(t("Delete category"), t('Delete “{name}”?', { name: category.name }), [
            { text: t("Cancel"), style: 'cancel' },
            {
                text: t("Delete"),
                style: 'destructive',
                onPress: () => {
                    void executeDeleteCategory(category.id);
                },
            },
        ]);
    };

    return (
        <View
            className="flex-1"
            style={{ backgroundColor: theme.background }}
        >
            <ScrollView alwaysBounceVertical refreshControl={refreshControl}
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
                        {t("Category")}
                    </Text>
                </View>

                {/* Transaction type */}
                <SegmentedControl
                    options={[
                        { label: t("Income"), value: 'INCOME' },
                        { label: t("Expense"), value: 'EXPENSE' },
                    ]}
                    value={transactionType}
                    onChange={setTransactionType}
                    size="md"
                    fullWidth
                    className="w-full"
                />

                {query.data && <RefreshNotice queries={[query]} />}
                {/* Category title */}
                <Text
                    style={{ color: theme.textMuted }}
                    className="text-base font-bold mt-4"
                >
                    {t("Category")}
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
                            <Text style={{ color: theme.danger }}>{error}</Text>

                            <Text
                                onPress={() => void query.refetch()}
                                style={{ color: theme.primary }}
                                className="font-semibold"
                            >
                                {t("Try again")}
                            </Text>
                        </View>
                    ) : filteredCategories.length === 0 ? (
                        <View className="py-8 items-center">
                            <Text style={{ color: theme.textMuted }}>
                                {t("No categories yet.")}
                            </Text>
                        </View>
                    ) : (
                        filteredCategories.map((item, index) => (
                            <Fragment key={item.id}>
                                <CategoryRow
                                    category={item}
                                    onOpenMenu={handleOpenMenu}
                                />

                                {index < filteredCategories.length - 1 && (
                                    <Divider orientation="horizontal" />
                                )}
                            </Fragment>
                        ))
                    )}
                </View>
            </ScrollView>

            {/* Create / edit category modal */}
            <CreateCategoryModal
                key={isModalVisible ? selectedCategory?.id ?? "new" : "closed"}
                visible={isModalVisible}
                category={selectedCategory}
                onClose={handleCloseModal}
                onCreate={handleCreateCategory}
                onUpdate={handleUpdateCategory}
            />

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
                    onPress={handleOpenCreate}
                    className="flex-row items-center justify-center gap-2 py-3"
                >
                    <IconButton name="plus" size="xs" variant="primary" />
                    <Text className="font-bold" style={{ color: theme.primary }}>
                        {t("Add new category")}
                    </Text>
                </Pressable>
            </View>

            {/* Row action menu modal */}
            <CategoryActionMenu
                category={menuState?.category ?? null}
                anchor={menuState?.anchor ?? null}
                onClose={handleCloseMenu}
                onDismiss={flushPendingAction}
                onEdit={(category) => scheduleMenuAction('edit', category)}
                onDelete={(category) => scheduleMenuAction('delete', category)}
            />
        </View>
    );
};