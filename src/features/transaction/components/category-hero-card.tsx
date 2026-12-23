import { useLanguage } from '@/language';
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { Category } from '@/features/category/types/category.type';
import { useTheme } from '@/theme/theme-provider';
import { normalizeColor } from '@/utils/color';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { TransactionAmountInput } from './transaction-amount-input';

type TransactionHeroCardProps = {
    type: 'EXPENSE' | 'INCOME';
    amount: string;
    details: string;
    imageUri?: string | null;
    selectedCategory?: Category;
    onChangeAmount: (value: string) => void;
    onChangeDetails: (value: string) => void;
};

export const TransactionHeroCard = ({
    type,
    amount,
    details,
    imageUri,
    selectedCategory,
    onChangeAmount,
    onChangeDetails,
}: TransactionHeroCardProps) => {
    const { t } = useLanguage();
    const { theme } = useTheme();

    const categoryColor = selectedCategory?.colorHex
        ? normalizeColor(selectedCategory.colorHex)
        : theme.primary;

    const { height, width } = useWindowDimensions();

    const cardSize = Math.min(width - 48, height * 0.45);

    return (
        <View
            className="self-center rounded-[32px] overflow-hidden m-4"
            style={{
                width: cardSize,
                // Có ảnh thì giữ card vuông, không có ảnh thì chiều cao co theo nội dung
                aspectRatio: imageUri ? 1 : undefined,
                backgroundColor: selectedCategory?.colorHex
                    ? categoryColor
                    : theme.primarySoft,
            }}
        >
            {/* Ảnh nền (nếu có) */}
            {imageUri && (
                <Image
                    source={{ uri: imageUri }}
                    className="absolute h-full w-full"
                    resizeMode="cover"
                />
            )}

            {/* Gradient phía trên: trắng nhạt dần từ trên xuống */}
            <LinearGradient
                pointerEvents="none"
                colors={['rgba(255,255,255,0.35)', 'rgba(255,255,255,0)']}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '45%',
                }}
            />

            {/* Gradient phía dưới: đen nhạt dần từ dưới lên */}
            <LinearGradient
                pointerEvents="none"
                colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.45)']}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '55%',
                }}
            />

            {/* Phần trên: icon + tên category, chiếm hết chỗ còn lại */}
            <View
                className="items-center justify-center pt-8 pb-4"
                style={imageUri ? { flex: 1 } : undefined}
            >
                {!imageUri && (
                    <>
                        <View
                            className="mb-2 h-20 w-20 items-center justify-center rounded-full"
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <AppIcon
                                name={
                                    selectedCategory &&
                                        isValidIcon(selectedCategory.icon)
                                        ? selectedCategory.icon
                                        : 'wallet'
                                }
                                size={34}
                                color={theme.text}
                            />
                        </View>

                        <Text
                            className="text-lg font-semibold"
                            style={{ color: theme.text }}
                        >
                            {selectedCategory?.name ?? t("Select category")}
                        </Text>
                    </>
                )}
            </View>

            {/* Phần dưới: số tiền nằm ngay trên ô nhập chi tiết */}
            <View className="px-4 pb-4 gap-3">
                <View style={imageUri ? { backgroundColor: theme.surface, borderRadius: 18 } : undefined}>
                    <TransactionAmountInput
                        type={type}
                        value={amount}
                        onChangeText={onChangeAmount}
                    />
                </View>

                {/* Details */}
                <View
                    className="flex-row items-center rounded-2xl px-4 py-3"
                    style={{
                        backgroundColor: theme.surface,
                        opacity: 0.7,
                    }}
                >
                    <AppIcon
                        name="pencil"
                        size={18}
                        color={theme.textMuted}
                    />

                    <TextInput
                        className="ml-3 flex-1 p-0 text-sm py-2"
                        style={{ color: theme.text }}
                        placeholder={t("Add details...")}
                        placeholderTextColor={theme.textMuted}
                        value={details}
                        onChangeText={onChangeDetails}
                    />
                </View>
            </View>
        </View>
    );
};