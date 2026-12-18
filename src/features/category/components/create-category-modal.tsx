import { Button } from '@/components/ui/button';
import { AppIcon, IconName } from '@/components/ui/icons';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { useTheme } from '@/theme/theme-provider';
import { useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
    useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CATEGORY_COLORS } from '../constants/category-colors';
import { CATEGORY_ICONS } from '../constants/category-icons';
import { Category, CategoryType } from '../types/category.type';

type CategoryInput = {
    name: string;
    type: CategoryType;
    colorHex: string;
    icon: string;
};

type CreateCategoryModalProps = {
    visible: boolean;
    /** Truyền category để mở ở chế độ sửa, bỏ trống để tạo mới */
    category?: Category | null;
    onClose: () => void;
    onCreate: (data: CategoryInput) => Promise<void>;
    onUpdate: (id: string, data: CategoryInput) => Promise<void>;
};

export const CreateCategoryModal = ({
    visible,
    category,
    onClose,
    onCreate,
    onUpdate,
}: CreateCategoryModalProps) => {
    const { theme } = useTheme();
    const { height: windowHeight } = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const maxModalHeight = Math.max(
        360,
        windowHeight - insets.top - insets.bottom - 24,
    );
    const isEdit = !!category;

    const [name, setName] = useState('');
    const [type, setType] = useState<CategoryType>('EXPENSE');
    const [colorHex, setColorHex] = useState<string>(CATEGORY_COLORS[0]);
    const [selectedIcon, setSelectedIcon] = useState<IconName>(
        CATEGORY_ICONS[0],
    );
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Reset (hoặc nạp dữ liệu cũ khi sửa) mỗi lần mở modal
    useEffect(() => {
        if (!visible) return;

        setName(category?.name ?? '');
        setType(category?.type ?? 'EXPENSE');
        setColorHex(category?.colorHex ?? CATEGORY_COLORS[0]);
        setSelectedIcon((category?.icon as IconName) ?? CATEGORY_ICONS[0]);
        setError('');
    }, [visible, category]);

    const handleSubmit = async () => {
        const trimmedName = name.trim();

        if (!trimmedName) {
            setError('Vui lòng nhập tên danh mục.');
            return;
        }

        const payload: CategoryInput = {
            name: trimmedName,
            type,
            colorHex,
            icon: selectedIcon,
        };

        try {
            setLoading(true);
            setError('');

            if (category) {
                await onUpdate(category.id, payload);
            } else {
                await onCreate(payload);
            }

            onClose();
        } catch (err) {
            console.error('Failed to save category:', err);
            setError(
                isEdit
                    ? 'Không thể cập nhật danh mục. Vui lòng thử lại.'
                    : 'Không thể tạo danh mục. Vui lòng thử lại.',
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
            onRequestClose={onClose}
        >
            <View className="flex-1 justify-center items-center px-4">

                <Pressable
                    style={[
                        StyleSheet.absoluteFill,
                        { backgroundColor: 'rgba(0,0,0,0.6)' },
                    ]}
                    onPress={onClose}
                />

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    className="w-full max-w-lg"
                    style={{ maxHeight: maxModalHeight }}
                >
                    {/* Modal content */}
                    <View
                        className="w-full rounded-2xl p-5"
                        style={{
                            backgroundColor: theme.background,
                            maxHeight: maxModalHeight,
                        }}
                    >
                        {/* Header */}
                        <View className="flex-row items-center justify-between mb-4">
                            <Text
                                className="text-xl font-bold"
                                style={{ color: theme.text }}
                            >
                                {isEdit ? 'Sửa danh mục' : 'Tạo danh mục'}
                            </Text>

                            <Pressable onPress={onClose} disabled={loading}>
                                <AppIcon
                                    name="x"
                                    size={22}
                                    color={theme.textMuted}
                                />
                            </Pressable>
                        </View>

                        <ScrollView
                            style={{ flexShrink: 1 }}
                            keyboardShouldPersistTaps="handled"
                            showsVerticalScrollIndicator={false}
                        >
                            {/* Category name */}
                            <Text
                                className="font-semibold mb-2"
                                style={{ color: theme.text }}
                            >
                                Tên danh mục
                            </Text>

                            <TextInput
                                value={name}
                                onChangeText={setName}
                                placeholder="Nhập tên danh mục"
                                placeholderTextColor={theme.textMuted}
                                maxLength={30}
                                style={{
                                    color: theme.text,
                                    backgroundColor: theme.surface,
                                    borderColor: theme.surfaceStrong,
                                }}
                                className="border rounded-xl px-4 py-3 mb-4"
                            />

                            {/* Transaction type */}
                            <Text
                                className="font-semibold mb-2"
                                style={{ color: theme.text }}
                            >
                                Loại giao dịch
                            </Text>
                            {/* select type */}
                            <SegmentedControl
                                options={[
                                    { label: 'Thu nhập', value: 'INCOME' },
                                    { label: 'Chi tiêu', value: 'EXPENSE' },
                                ]}
                                value={type}
                                onChange={setType}
                                fullWidth
                                className="w-full mb-4"
                            />

                            {/* Category color */}
                            <Text
                                className="font-semibold mb-2"
                                style={{ color: theme.text }}
                            >
                                Màu sắc
                            </Text>
                            {/* list colors */}
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                keyboardShouldPersistTaps="handled"
                                contentContainerClassName="flex-row items-center gap-3 py-1.5"
                            >
                                {CATEGORY_COLORS.map((color) => {
                                    const isSelected = colorHex === color;

                                    return (
                                        <Pressable
                                            key={color}
                                            onPress={() => setColorHex(color)}
                                            className="w-10 h-10 rounded-full items-center justify-center"
                                            style={{ backgroundColor: color }}
                                        >
                                            {isSelected && (
                                                <AppIcon
                                                    name="check"
                                                    size={20}
                                                    color="#FFFFFF"
                                                />
                                            )}
                                        </Pressable>
                                    );
                                })}
                            </ScrollView>

                            {/* Icon */}
                            <Text
                                className="font-semibold mb-2 mt-3"
                                style={{ color: theme.text }}
                            >
                                Biểu tượng
                            </Text>
                            {/* list icons */}
                            <ScrollView
                                showsVerticalScrollIndicator={false}
                                nestedScrollEnabled
                                keyboardShouldPersistTaps="handled"
                                className="max-h-44"
                                contentContainerClassName="flex-row flex-wrap gap-3 py-1.5"
                            >
                                {CATEGORY_ICONS.map((icon) => {
                                    const isSelected = selectedIcon === icon;

                                    return (
                                        <Pressable
                                            key={icon}
                                            onPress={() => setSelectedIcon(icon)}
                                            className="w-12 h-12 rounded-xl items-center justify-center border-2"
                                            style={{
                                                backgroundColor: isSelected
                                                    ? `${colorHex}20`
                                                    : theme.surface,
                                                borderColor: isSelected
                                                    ? colorHex
                                                    : 'transparent',
                                            }}
                                        >
                                            <AppIcon
                                                name={icon}
                                                size={22}
                                                color={
                                                    isSelected
                                                        ? colorHex
                                                        : theme.textMuted
                                                }
                                            />
                                        </Pressable>
                                    );
                                })}
                            </ScrollView>
                        </ScrollView>

                        {/* Error */}
                        {!!error && (
                            <Text
                                className="text-sm mt-3"
                                style={{ color: theme.danger }}
                            >
                                {error}
                            </Text>
                        )}

                        {/* Submit button */}
                        <Button
                            title={
                                loading
                                    ? 'Đang lưu...'
                                    : isEdit
                                        ? 'Lưu thay đổi'
                                        : 'Tạo danh mục'
                            }
                            variant="primary"
                            size="lg"
                            fullWidth
                            loading={loading}
                            disabled={loading}
                            onPress={handleSubmit}
                            className="mt-4"
                        />
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
};