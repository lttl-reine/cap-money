import { useLanguage } from '@/language';

import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

type TransactionFormActionsProps = {
    onCancel: () => void;
    saving?: boolean;
    onConfirm: () => void;
};

export const TransactionFormActions = ({
    onCancel,
    saving = false,
    onConfirm,
}: TransactionFormActionsProps) => {
    const { t } = useLanguage();
    const { theme } = useTheme();

    return (
        <View className="flex-row items-center justify-center gap-8 px-4 py-4">
            <View className="items-center justify-center">
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={t("Cancel")}
                    disabled={saving} onPress={onCancel}
                    className="h-16 w-16 items-center justify-center rounded-full"
                    style={{ backgroundColor: theme.surface, opacity: saving ? 0.5 : 1 }}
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
                accessibilityRole="button"
                accessibilityLabel={saving ? t("Saving…") : t("Save")}
                accessibilityState={{ busy: saving, disabled: saving }}
                disabled={saving} onPress={onConfirm}
                className="h-20 min-w-20 flex-row items-center justify-center gap-2 rounded-full px-5 active:opacity-80"
                style={{ backgroundColor: saving ? theme.primary : theme.danger }}
            >
                {saving ? (
                    <>
                        <ActivityIndicator color={theme.primaryForeground} />
                        <Text accessibilityLiveRegion="polite" className="font-semibold" style={{ color: theme.primaryForeground }}>
                            {t("Saving…")}
                        </Text>
                    </>
                ) : (
                    <AppIcon name="check" size={22} color={theme.text} />
                )}
            </Pressable>
        </View>
    );
};
