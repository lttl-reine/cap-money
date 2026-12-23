import { useLanguage } from '@/language';
import { Stack } from 'expo-router';


export default function TransactionLayout() {
    const { t } = useLanguage();
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ title: t("Transactions") }} />
            <Stack.Screen
                name="create"
                options={{ title: t("New Transaction"), presentation: 'modal' }}
            />
        </Stack>
    );
}