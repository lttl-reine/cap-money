import { AppIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Text, View } from 'react-native';
type CategoryHeroProps = {
    imageUri?: string | null;
    categoryName: string;
    amountText: string;
    details: string;
    onChangeDetails: (value: string) => void;
    theme: { secondary: string };
};

export function CategoryHeroCard({
    imageUri,
    categoryName,
    amountText,
    details,
    onChangeDetails,
    theme,
}: CategoryHeroProps) {

    console.log({
        AppIcon,
        Input,
        LinearGradient,
        Image,
        Text,
        View,
    });
    return (
        <View className="relative w-full h-[35%] rounded-xl overflow-hidden bg-blue-400">
            {/* Lớp nền: có ảnh thì hiện ảnh, không có thì hiện cụm icon + tên + số tiền */}
            {imageUri ? (
                <Image
                    source={{ uri: imageUri }}
                    className="w-full h-full"
                    resizeMode="cover"
                />
            ) : (
                <View className="flex-1 items-center justify-center pb-14">
                    <View className="w-20 h-20 rounded-full bg-blue-200 items-center justify-center">
                        <AppIcon name="food" size={32} />
                    </View>

                    <View className="w-full items-center mt-2">
                        <Text
                            style={{ color: theme.secondary }}
                            className="text-base font-bold"
                        >
                            {categoryName}
                        </Text>
                        <Text
                            style={{ color: theme.secondary }}
                            className="text-2xl font-bold"
                        >
                            {amountText}
                        </Text>
                    </View>
                </View>
            )}

            {/* Gradient đen nhẹ ở phần đáy để tăng độ tương phản cho Input / ảnh */}
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.25)', 'rgba(0,0,0,0.72)']}
                locations={[0, 0.55, 1]}
                pointerEvents="none"
                className="absolute inset-0"
            />

            {/* Input ghim ở đáy ô category */}
            <View className="absolute left-0 right-0 bottom-0 p-3">
                <Input
                    leftIcon="pencil"
                    label="Details"
                    size="sm"
                    placeholder="Add details"
                    value={details}
                    onChangeText={onChangeDetails}
                />
            </View>
        </View>
    );
}
