import { useLanguage } from '@/language';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme/theme-provider';
import { IconButton } from './icon-button';

export function InvalidRoute() {
    const { t } = useLanguage();
    const { theme } = useTheme();
    return (
        <View className="flex-1 items-center justify-center" style={{ backgroundColor: theme.background }}>
            <Text style={{ color: theme.text }}>{t("Invalid link")}</Text>
            <IconButton name="chevLeft" onPress={() => router.canGoBack() ? router.back() : router.replace('/')} />
        </View>
    );
}
