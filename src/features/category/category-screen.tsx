import { router } from 'expo-router';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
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
import {
    createCategory,
    deleteCategory,
    getCategories,
    updateCategory,
} from './services/category-service';
import { Category, CategoryType } from './types/category.type';

type CategoryInput = {
    name: string;
    type: CategoryType;
    colorHex: string;
    icon: string;
};

export const CategoryScreen = () => {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();

    const [transactionType, setTransactionType] =
        useState<CategoryType>('INCOME');

    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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

        await createCategory(backupId, { ...data, order: maxOrder + 1, budget: 0 });
        await fetchCategories();
    };

    // Update category
    const handleUpdateCategory = async (
        categoryId: string,
        data: CategoryInput,
    ) => {
        await updateCategory(backupId, categoryId, data);
        await fetchCategories();
    };

    // Delete category
    const executeDeleteCategory = async (categoryId: string) => {
        try {
            await deleteCategory(backupId, categoryId);
            await fetchCategories();
        } catch (err) {
            console.error('Failed to delete category:', err);
            if (Platform.OS === 'web') {
                window.alert('Không thể xóa danh mục.');
            } else {
                Alert.alert('Lỗi', 'Không thể xóa danh mục.');
            }
        }
    };

    const handleDeleteCategory = (category: Category) => {
        if (Platform.OS === 'web') {
            if (window.confirm(`Bạn có chắc muốn xóa "${category.name}"?`)) {
                void executeDeleteCategory(category.id);
            }
            return;
        }

        Alert.alert('Xóa danh mục', `Bạn có chắc muốn xóa "${category.name}"?`, [
            { text: 'Hủy', style: 'cancel' },
            {
                text: 'Xóa',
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
                    className="w-full"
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
                            <Text style={{ color: theme.danger }}>{error}</Text>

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
                        Thêm danh mục mới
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