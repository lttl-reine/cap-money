import { ThemeColors } from '@/theme/colors';
import { useTheme } from '@/theme/theme-provider';
import { Pressable, Text, type PressableProps } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { AppIcon, IconName } from './icons';

export type ChipVariant = 'filled' | 'outlined' | 'soft';

const SIZE = {
    sm: { box: 'px-2.5 py-1', text: 'text-xs', icon: 14 },
    md: { box: 'px-3 py-1.5', text: 'text-sm', icon: 16 },
    lg: { box: 'px-4 py-2', text: 'text-base', icon: 18 },
} as const;

export type ChipSize = keyof typeof SIZE;

export type ChipProps = Omit<PressableProps, 'style' | 'children'> & {
    label: string;
    selected?: boolean;
    variant?: ChipVariant;
    size?: ChipSize;
    leftIcon?: IconName;
    className?: string;
};

// Variant styles depend on the active theme
function getVariantStyles(theme: ThemeColors) {
    return {
        filled: { backgroundColor: theme.surface, borderColor: 'transparent' },
        outlined: { backgroundColor: 'transparent', borderColor: theme.border },
        soft: { backgroundColor: theme.surfaceStrong, borderColor: 'transparent' },
    } satisfies Record<ChipVariant, { backgroundColor: string; borderColor: string }>;
}

export function Chip({
    label,
    selected = false,
    disabled = false,
    variant = 'filled',
    size = 'md',
    leftIcon,
    className,
    ...props
}: ChipProps) {
    const { theme } = useTheme();
    const current = SIZE[size];

    // Selected style be the same, unselected base on variant
    const colors = selected
        ? { backgroundColor: theme.primarySoft, borderColor: theme.primary }
        : getVariantStyles(theme)[variant];

    const textColor = selected ? theme.text : theme.textMuted;

    return (
        <Pressable
            disabled={disabled}
            style={{ backgroundColor: colors.backgroundColor, borderColor: colors.borderColor }}
            className={twMerge(
                'self-start flex-row items-center justify-center gap-2 rounded-xl border active:opacity-80',
                current.box,
                disabled && 'opacity-40',
                className,
            )}
            {...props}
        >
            {leftIcon && <AppIcon name={leftIcon} size={current.icon} color={textColor} />}
            <Text style={{ color: textColor }} className={`${current.text} font-medium`}>
                {label}
            </Text>
        </Pressable>
    );
}