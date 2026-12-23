
import { ThemeColors } from '@/theme/colors';
import { useTheme } from '@/theme/theme-provider';
import {
    ActivityIndicator,
    Pressable,
    Text
} from 'react-native';
import { twMerge } from 'tailwind-merge';
import { AppIcon, IconName } from './icons';
import { BrandIcon } from './icons/brand-icon';
import { BrandIconName } from './icons/brand-icons';

// Types
type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
const SIZE = {
    sm: { box: 'h-9 px-3 rounded-lg', text: 'text-[13px]', icon: 16 },
    md: { box: 'h-11 px-4 rounded-xl', text: 'text-sm', icon: 18 },
    lg: { box: 'h-[52px] px-5 rounded-xl', text: 'text-base', icon: 20 },
} as const;

type Size = keyof typeof SIZE;

type ButtonProps = {
    title: string;
    variant?: Variant;
    size?: Size;
    leftIcon?: IconName;
    rightIcon?: IconName;
    brandIcon?: BrandIconName;
    brandIconColor?: string;
    loading?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
    className?: string;
    onPress?: () => void;
};



// Variant styles depend on the active theme
function getVariantStyles(theme: ThemeColors, isLight: boolean) {
    return {
        primary: { backgroundColor: theme.primary, borderColor: 'transparent', textColor: isLight ? theme.primaryForeground : theme.text },
        secondary: { backgroundColor: theme.secondarySoft, borderColor: theme.secondarySoft, textColor: theme.secondary },
        outline: { backgroundColor: 'transparent', borderColor: theme.border, textColor: theme.text },
        ghost: { backgroundColor: 'transparent', borderColor: 'transparent', textColor: theme.mutedForeground },
        danger: { backgroundColor: theme.dangerSoft, borderColor: theme.dangerSoft, textColor: theme.danger },
        success: { backgroundColor: theme.successSoft, borderColor: theme.successSoft, textColor: theme.success },
    } satisfies Record<Variant, { backgroundColor: string; borderColor: string; textColor: string }>;
}

export function Button({
    title,
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    brandIcon,
    brandIconColor,
    loading = false,
    disabled = false,
    fullWidth = false,
    className,
    ...props
}: ButtonProps) {
    const { theme, colorScheme } = useTheme();

    const isDisabled = disabled || loading;
    const current = SIZE[size];
    const colors = getVariantStyles(theme, colorScheme === 'light')[variant];

    return (
        <Pressable
            style={{ backgroundColor: colors.backgroundColor, borderColor: colors.borderColor }}
            className={twMerge(
                'flex-row items-center justify-center gap-2 border active:opacity-80',
                current.box,
                fullWidth && 'w-full',
                isDisabled && 'opacity-50',
                className,
            )}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={colors.textColor} />
            ) : (
                <>
                    {brandIcon && (
                        <BrandIcon
                            name={brandIcon}
                            size={20}
                            color={brandIconColor ?? (colorScheme === 'light' ? colors.textColor : theme.text)}
                        />
                    )}
                    {leftIcon && <AppIcon name={leftIcon} size={current.icon} color={colors.textColor} />}
                    <Text style={{ color: colors.textColor }} className={`${current.text} font-semibold`}>
                        {title}
                    </Text>
                    {rightIcon && <AppIcon name={rightIcon} size={current.icon} color={colors.textColor} />}
                </>
            )}
        </Pressable>
    );
}