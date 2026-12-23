import { useLanguage } from '@/language';

import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { Pressable, Text, View } from 'react-native';

type TransactionFormActionsProps = {
    onCancel: () => void;
    saving?: boolean;
    onConfirm: () => void;
};

export const TransactionFormActions = ({
    onCancel,
    saving,
    onConfirm,
}: TransactionFormActionsProps) => {
    const { t } = useLanguage();
    const { theme } = useTheme();

    return (
        <View className="flex-row items-center justify-center gap-8 px-4 py-4">
            <View className="items-center justify-center">
                <Pressable
                    disabled={saving} onPress={onCancel}
                    className="h-16 w-16 items-center justify-center rounded-full"
                    style={{ backgroundColor: theme.surface }}
                >
                    <AppIcon
                        name="x"
                        size={22}
                        color={theme.textMuted}
                    />
                </Pressable>

                <Text
                    className="mt-1 text-xs"
                    style={{ color: theme.textMuted }}
                >
                    {t("Cancel")}
                </Text>
            </View>

            <Pressable
                disabled={saving} onPress={onConfirm}
                className="h-20 w-20 items-center justify-center rounded-full"
                style={{ backgroundColor: theme.danger }}
            >
                <AppIcon
                    name="check"
                    size={22}
                    color={theme.text}
                />
            </Pressable>
        </View>
    );
};
