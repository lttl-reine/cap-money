import { useLanguage } from '@/language';
import { router } from 'expo-router';
import { AppIcon, IconName } from '@/components/ui/icons'
import { useTheme } from '@/theme/theme-provider'
import { hexToAlpha } from '@/utils/color'
import { formatCurrency } from '@/utils/format-currency'
import { Alert, Pressable, Text, View } from 'react-native'

type AccountProp = {
    id: string;
    name: string;
    icon?: IconName;
    amount?: number;
    iconColor: string;
    onDelete: (id: string) => void;
    onDrag: () => void;
    isActive?: boolean;
};

export const AccountRow = ({
    id,
    name,
    icon,
    amount = 0,
    iconColor,
    onDelete,
    onDrag,
    isActive = false,
}: AccountProp) => {
    const { t } = useLanguage();
    const { theme } = useTheme();

    const handleDelete = () => {
        Alert.alert(
            t("Delete account"),
            t('Delete “{name}”?', { name }),
            [
                {
                    text: t("Cancel"),
                    style: 'cancel',
                },
                {
                    text: t("Delete"),
                    style: 'destructive',
                    onPress: () => onDelete(id),
                },
            ],
        );
    };

    return (
        <View
            style={{ backgroundColor: theme.surface }}
            className="flex-row items-center mt-4 gap-2 p-2 rounded-2xl relative"
        >
            {/* Drag icon */}
            <Pressable
                onLongPress={onDrag}
                delayLongPress={200}
                className="justify-center py-2 rounded-2xl"
                style={{ backgroundColor: theme.border }}
            >
                <AppIcon name="gripVertical" size={20} />
            </Pressable>

            {/* Left content */}
            <View className="flex-1 flex-row items-center gap-2 min-w-0 ml-2">
                <View
                    style={{ backgroundColor: hexToAlpha(iconColor) }}
                    className="w-16 h-16 rounded-2xl items-center justify-center my-2"
                >
                    <AppIcon name={icon ?? 'wallet'} size={24} color={iconColor} />
                </View>

                <View className="flex-1 justify-center min-w-0">
                    <Text style={{ color: theme.text }} className="font-bold">
                        {name}
                    </Text>

                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        style={{ color: theme.success }}
                        className="text-xl font-bold"
                    >
                        {formatCurrency(amount)}
                    </Text>
                </View>
            </View>

            {/* Edit */}
            <Pressable
                accessibilityLabel={`${t('Edit')} ${name}`}
                disabled={isActive}
                onPress={() => router.push({ pathname: '/account/[id]', params: { id } })}
                className="items-center justify-center p-2"
            >
                <AppIcon name="pencil" color={theme.text} />
            </Pressable>
            <Pressable
                accessibilityLabel={`${t('Delete')} ${name}`}
                onPress={handleDelete}
                className="items-center justify-center mr-2 p-2"
            >
                <AppIcon name="trash" color={theme.danger} />
            </Pressable>
        </View>
    )
}