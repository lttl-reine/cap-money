import { useLanguage } from '@/language';
import { ThemeColors } from '@/theme/colors';
import { useTheme } from '@/theme/theme-provider';
import { useState } from 'react';
import { Pressable, Text, TextInput, View, type TextInputProps } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { AppIcon, IconName } from './icons/index';

type InputVariant = 'default' | 'filled' | 'quiet';

// Chỉ giữ phần không phụ thuộc theme: class Tailwind + cỡ icon
const SIZE = {
    sm: { box: 'h-10 px-3', text: 'text-sm', icon: 16 },
    md: { box: 'h-12 px-4', text: 'text-base', icon: 18 },
    lg: { box: 'h-14 px-4', text: 'text-base', icon: 20 },
} as const;

type InputSize = keyof typeof SIZE;

type InputProps = Omit<TextInputProps, 'style'> & {
    label?: string;
    variant?: InputVariant;
    size?: InputSize;
    error?: string;
    leftIcon?: IconName;
    rightIcon?: IconName;
    onRightIconPress?: () => void;
    className?: string;
};

function getVariantStyles(theme: ThemeColors) {
    return {
        default: { backgroundColor: theme.surface, borderColor: theme.border },
        filled: { backgroundColor: theme.surfaceStrong, borderColor: 'transparent' },
        quiet: { backgroundColor: 'transparent', borderColor: 'transparent' },
    } satisfies Record<InputVariant, { backgroundColor: string; borderColor: string }>;
}

export function Input({
    label,
    variant = 'default',
    size = 'md',
    error,
    leftIcon,
    rightIcon,
    onRightIconPress,
    secureTextEntry = false,
    editable = true,
    className,
    onFocus,
    onBlur,
    ...props
}: InputProps) {
    const { t } = useLanguage();
    const { theme } = useTheme();

    const [isFocus, setIsFocus] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const isPassword = secureTextEntry;
    const current = SIZE[size];
    const base = getVariantStyles(theme)[variant];

    const borderColor = error ? theme.danger : isFocus ? theme.primary : base.borderColor;

    const currentRightIcon: IconName | undefined = isPassword
        ? isPasswordVisible ? 'eyeSlash' : 'eye'
        : rightIcon;

    const handleRightIconPress = () => {
        if (isPassword) setIsPasswordVisible((v) => !v);
        else onRightIconPress?.();
    };

    return (
        <View className={twMerge('gap-2', className)}>
            <View
                style={{ backgroundColor: base.backgroundColor, borderColor }}
                className={twMerge(
                    'flex-row items-center gap-2 rounded-xl border',
                    current.box,
                    !editable && 'opacity-50',
                )}
            >
                {leftIcon ? <AppIcon name={leftIcon} size={current.icon} color={theme.textMuted} /> : null}

                <TextInput
                    placeholder={`${label}`}
                    placeholderTextColor={theme.textMuted}
                    selectionColor={theme.primary}
                    style={{ color: theme.text }}
                    className={twMerge('flex-1 py-0', current.text)}
                    editable={editable}
                    secureTextEntry={isPassword && !isPasswordVisible}
                    onFocus={(e) => {
                        setIsFocus(true);
                        onFocus?.(e);
                    }}
                    onBlur={(e) => {
                        setIsFocus(false);
                        onBlur?.(e);
                    }}
                    {...props}
                />

                {currentRightIcon ? (
                    <Pressable
                        onPress={handleRightIconPress}
                        disabled={!isPassword && !onRightIconPress}
                        hitSlop={8}
                        accessibilityRole="button"
                        accessibilityLabel={isPassword ? (isPasswordVisible ? t("Hide password") : t("Show password")) : undefined}
                    >
                        <AppIcon name={currentRightIcon} size={current.icon} color={theme.textMuted} />
                    </Pressable>
                ) : null}
            </View>

            {error ? (
                <Text style={{ color: theme.danger }} className="text-xs">
                    {error}
                </Text>
            ) : null}
        </View>
    );
}