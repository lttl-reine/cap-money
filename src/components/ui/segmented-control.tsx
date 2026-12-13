import { useTheme } from '@/theme/theme-provider';
import { Pressable, Text, View, type ViewProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

export type SegmentOption<T extends string = string> = {
    label: string;
    value: T;
};

type SegmentedControlProps<T extends string = string> = Omit<ViewProps, 'style' | 'children'> & {
    options: readonly SegmentOption<T>[];
    value: T;
    onChange: (value: T) => void;
    disabled?: boolean;
    className?: string;
};

export function SegmentedControl<T extends string = string>({
    options,
    value,
    onChange,
    disabled = false,
    className,
    ...props
}: SegmentedControlProps<T>) {
    const { theme } = useTheme();

    return (
        <View
            style={{ backgroundColor: theme.surface, borderColor: theme.surfaceStrong }}
            className={twMerge('self-start flex-row rounded-xl border p-1', className)}
            {...props}
        >
            {options.map((option) => {
                const isSelected = value === option.value;

                return (
                    <Pressable
                        key={option.value}
                        disabled={disabled}
                        onPress={() => onChange(option.value)}
                        accessibilityState={{ selected: isSelected, disabled }}
                        style={{ backgroundColor: isSelected ? theme.primary : 'transparent' }}
                        className={twMerge(
                            'items-center justify-center rounded-lg px-4 py-1',
                            disabled && 'opacity-40',
                        )}
                    >
                        <Text
                            style={{ color: isSelected ? theme.primaryForeground : theme.textMuted }}
                            className={`text-sm ${isSelected ? 'font-semibold' : 'font-normal'}`}
                        >
                            {option.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}