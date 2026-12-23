import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { twMerge } from 'tailwind-merge';

import { AppIcon, type IconName } from '@/components/ui/icons';
import { ThemeColors } from '@/theme/colors';
import { useTheme } from '@/theme/theme-provider';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';

const SIZE = {
    xs: { box: 'w-6 h-6', icon: 12 },
    sm: { box: 'w-[24px] h-[24px]', icon: 12 },
    md: { box: 'w-[46px] h-[46px]', icon: 20 },
    lg: { box: 'w-[54px] h-[54px]', icon: 24 },
} as const;

type Size = keyof typeof SIZE;

type IconButtonProps = Omit<PressableProps, 'style' | 'children'> & {
    name: IconName;
    variant?: Variant;
    size?: Size;
    className?: string;
    style?: StyleProp<ViewStyle>;
};

function getVariantStyles(theme: ThemeColors, isLight: boolean) {
    return {
        primary: { backgroundColor: theme.primary, borderColor: isLight ? theme.primary : theme.accent, color: isLight ? theme.primaryForeground : theme.accentForeground },
        secondary: { backgroundColor: theme.secondarySoft, borderColor: theme.secondarySoft, color: theme.secondary },
        outline: { backgroundColor: 'transparent', borderColor: theme.border, color: theme.text },
        ghost: { backgroundColor: 'transparent', borderColor: 'transparent', color: theme.mutedForeground },
        danger: { backgroundColor: theme.dangerSoft, borderColor: theme.dangerSoft, color: theme.danger },
        success: { backgroundColor: theme.successSoft, borderColor: theme.successSoft, color: theme.success },
    } satisfies Record<Variant, { backgroundColor: string; borderColor: string; color: string }>;
}

export function IconButton({
    name,
    variant = 'secondary',
    size = 'md',
    disabled,
    className,
    style,
    ...props
}: IconButtonProps) {
    const { theme, colorScheme } = useTheme();

    const current = SIZE[size];
    const colors = getVariantStyles(theme, colorScheme === 'light')[variant];

    return (
        <Pressable
            disabled={disabled}
            style={[{ backgroundColor: colors.backgroundColor, borderColor: colors.borderColor }, style]}
            className={twMerge(
                'items-center justify-center rounded-full border',
                current.box,
                disabled ? 'opacity-50' : 'active:opacity-80',
                className,
            )}
            {...props}
        >
            <AppIcon name={name} size={current.icon} color={colors.color} />
        </Pressable>
    );
}