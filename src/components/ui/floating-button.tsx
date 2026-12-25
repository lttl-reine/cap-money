import { useLanguage } from '@/language';
import { useCallback, useState } from 'react';
import { type Href, router, useFocusEffect } from 'expo-router';
import { ActivityIndicator, Pressable } from 'react-native';

import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';

type FloatingButtonProps = {
    label?: string;
    href?: Href;
};

export function FloatingButton({
    label,
    href = '/transaction',
}: FloatingButtonProps) {
    const { t } = useLanguage();
    const { theme } = useTheme();

    const [isOpening, setIsOpening] = useState(false);

    useFocusEffect(useCallback(() => {
        setIsOpening(false);
    }, []));

    const handlePress = () => {
        if (isOpening) return;
        setIsOpening(true);
        router.push(href);
    };

    return (
        <Pressable
            onPress={handlePress}
            disabled={isOpening}
            accessibilityState={{ busy: isOpening, disabled: isOpening }}
            accessibilityRole="button"
            accessibilityLabel={label ?? t('Add Transaction')}
            className="flex-row items-center justify-center rounded-full px-5 py-4"
            style={{
                position: 'absolute',
                bottom: 24,
                right: 20,
                backgroundColor: theme.primary,
                elevation: 6,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.25,
                shadowRadius: 5,
                zIndex: 100,
            }}
        >
            {isOpening ? (
                <ActivityIndicator color="#FFFFFF" style={{ width: 24, height: 24 }} />
            ) : (
                <AppIcon name="plus" size={24} color="#FFFFFF" />
            )}
        </Pressable>
    );
}