
import { AppIcon, IconName } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { Pressable, Text, View } from 'react-native';

type ProfileItemProps = {
    title: string;
    icon: IconName;
    iconColor: string;
    iconBackground: string;
    value?: string;
    danger?: boolean;
    onPress?: () => void;
};

export function ProfileItem({
    title,
    icon,
    iconColor,
    iconBackground,
    value,
    danger = false,
    onPress,
}: ProfileItemProps) {
    const { theme } = useTheme();

    return (
        <Pressable
            onPress={onPress}
            className="flex-row items-center px-3 py-3 gap-3"
        >
            {/* Icon */}
            <View
                className="w-9 h-9 rounded-xl items-center justify-center"
                style={{ backgroundColor: iconBackground }}
            >
                <AppIcon
                    name={icon}
                    size={19}
                    color={iconColor}
                />
            </View>

            {/* Title */}
            <Text
                numberOfLines={1}
                className="flex-1 text-sm font-medium"
                style={{
                    color: danger ? theme.danger : theme.text,
                }}
            >
                {title}
            </Text>

            {/* Value */}
            {value && (
                <Text
                    className="text-xs"
                    style={{ color: theme.textMuted }}
                >
                    {value}
                </Text>
            )}

            {/* Chevron */}
            <AppIcon
                name="chevRight"
                size={17}
                color={theme.textMuted}
            />
        </Pressable>
    );
}
