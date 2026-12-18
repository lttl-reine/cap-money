
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { hexToAlpha } from '@/utils/color';
import { Pressable, Text, View } from 'react-native';

type CategoryRowProp = {
    name: string;
    iconName: string;
    iconColor: string;
    onPress?: () => void;
};

export const CategoryRow = ({
    name,
    iconName,
    iconColor,
    onPress,
}: CategoryRowProp) => {
    const { theme } = useTheme();

    return (
        <Pressable
            onPress={onPress}
            className="flex-row items-center gap-3 py-2"
        >
            {/* Drag icon */}
            <AppIcon
                name="gripVertical"
                color={theme.textMuted}
                size={18}
            />

            {/* Category icon */}
            <View
                className="w-12 h-12 rounded-full items-center justify-center"
                style={{ backgroundColor: hexToAlpha(iconColor, '20') }}
            >
                <AppIcon
                    name={
                        isValidIcon(iconName)
                            ? iconName
                            : 'bank'
                    }
                    size={24}
                    color={iconColor}
                />
            </View>

            {/* Category info */}
            <View className="flex-1 min-w-0 gap-1">
                <Text
                    numberOfLines={1}
                    style={{ color: theme.text }}
                    className="text-base font-semibold"
                >
                    {name}
                </Text>
            </View>

            {/* Edit icon */}
            <View className="flex-row items-center pr-2">
                <AppIcon
                    name="pencil"
                    color={theme.textMuted}
                    size={12}
                />
            </View>
        </Pressable>
    );
};
