import { useState } from 'react';
import { PhotoDraft } from '@/features/transaction/hooks/use-photo-draft';
import { useLanguage } from '@/language';
import { Stack } from 'expo-router';


export default function TransactionLayout() {
    const { t } = useLanguage();
    const [uri, setUri] = useState<string | null>(null);
    return (
        <PhotoDraft.Provider value={{ uri, setUri }}>
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="index" options={{ title: t("Transactions") }} />
                <Stack.Screen
                    name="create"
                    options={{ title: t("New Transaction"), presentation: 'modal' }}
                />
            </Stack>
        </PhotoDraft.Provider>
    );
}