import { useLanguage } from '@/language';
import { Pressable, Text, View } from 'react-native';
import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';

const tabs = [
    ['accounts', 'Accounts', 'creditCard'],
    ['loans', 'Loans', 'receipt'],
    ['transfers', 'Transfer History', 'arrowLeftRight'],
] as const;
export type AccountTab = typeof tabs[number][0];

export function AccountTabs({ value, onChange }: {
    value: AccountTab;
    onChange: (tab: AccountTab) => void;
}) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    return (
        <View className="flex-row gap-2 px-4 pt-3 pb-3">
            {tabs.map(([key, title, icon]) => {
                const active = value === key;
                const color = active ? theme.primaryForeground : theme.textMuted;
                return (
                    <Pressable key={key} accessibilityRole="tab" accessibilityState={{ selected: active }}
                        onPress={() => onChange(key)}
                        className="flex-1 rounded-2xl items-center justify-center py-3 gap-1.5"
                        style={{ backgroundColor: active ? theme.primary : theme.surfaceStrong }}>
                        <AppIcon name={icon} color={color} size={21} />
                        <Text adjustsFontSizeToFit numberOfLines={1} className="text-xs px-1"
                            style={{ color, fontWeight: active ? '700' : '400' }}>{t(title)}</Text>
                    </Pressable>
                );
            })}
        </View>
    );
}
