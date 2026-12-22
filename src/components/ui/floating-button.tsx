import { type Href, router } from 'expo-router';
import { Pressable } from 'react-native';

import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';

type FloatingButtonProps = {
    label?: string;
    href?: Href;
};

export function FloatingButton({
    label = 'Add Transaction',
    href = '/transaction',
}: FloatingButtonProps) {
    const { theme } = useTheme();

    const handlePress = () => {
        router.push(href);
    };

    return (
        <Pressable
            onPress={handlePress}
            accessibilityRole="button"
            accessibilityLabel={label}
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
            <AppIcon name="plus" size={24} color="#FFFFFF" />
        </Pressable>
    );
}