import { useTheme } from '@/theme/theme-provider';
import { Pressable, Text, View, type ViewProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

export type SegmentOption<T extends string = string> = {
    label: string;
    value: T;
};

// Viết nguyên chuỗi class để Tailwind quét được
const SIZE_CONFIG = {
    sm: { container: 'rounded-lg p-1', item: 'rounded-md px-3 py-1.5', text: 'text-xs' },
    md: { container: 'rounded-xl p-1', item: 'rounded-lg px-4 py-2', text: 'text-sm' },
    lg: { container: 'rounded-2xl p-1.5', item: 'rounded-xl px-5 py-3', text: 'text-base' },
} as const;

// Type suy ra từ config, thêm size mới chỉ cần sửa một chỗ
type SegmentedControlSize = keyof typeof SIZE_CONFIG;

type SegmentedControlProps<T extends string = string> =
    Omit<ViewProps, 'style' | 'children'> & {
        options: readonly SegmentOption<T>[];
        value: T;
        onChange: (value: T) => void;
        size?: SegmentedControlSize;
        fullWidth?: boolean;
        disabled?: boolean;
        className?: string;
    };

export function SegmentedControl<T extends string = string>({
    options,
    value,
    onChange,
    size = 'md',
    fullWidth = false,
    disabled = false,
    className,
    ...props
}: SegmentedControlProps<T>) {
    const { theme } = useTheme();
    const sizeConfig = SIZE_CONFIG[size];

    return (
        <View
            style={{ backgroundColor: theme.surface, borderColor: theme.surfaceStrong }}
            className={twMerge(
                'flex-row border',
                fullWidth ? 'self-stretch' : 'self-start',
                sizeConfig.container,
                className,
            )}
            {...props}
        >
            {options.map((option) => {
                const isSelected = value === option.value;

                return (
                    <Pressable
                        key={option.value}
                        disabled={disabled}
                        onPress={() => {
                            console.log(option.value, 'selected =', isSelected, 'value =', value);
                            onChange(option.value);
                        }}
                        accessibilityState={{ selected: isSelected, disabled }}
                        style={{ backgroundColor: isSelected ? theme.primary : 'transparent' }}
                        className={twMerge(
                            'items-center justify-center',
                            sizeConfig.item,
                            fullWidth && 'flex-1',
                            disabled && 'opacity-40',
                        )}
                    >
                        <Text
                            style={{ color: isSelected ? theme.primaryForeground : theme.textMuted }}
                            className={twMerge(
                                sizeConfig.text,
                                isSelected ? 'font-semibold' : 'font-normal',
                            )}
                        >
                            {option.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}