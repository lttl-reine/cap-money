import { useTheme } from '@/theme/theme-provider';
import { useState } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { AppIcon } from './icons';

type CheckboxProps = Omit<PressableProps, 'style' | 'onPress' | 'children'> & {
    checked?: boolean;                      // truyền vào = controlled
    defaultChecked?: boolean;               // không truyền checked = uncontrolled
    onChange?: (checked: boolean) => void;
    className?: string;
};

export function Checkbox({
    checked,
    defaultChecked = false,
    onChange,
    disabled = false,
    className,
    ...props
}: CheckboxProps) {
    const { theme } = useTheme();
    const [innerChecked, setInnerChecked] = useState(defaultChecked);

    const isControlled = checked !== undefined;
    const value = isControlled ? checked : innerChecked;

    const toggle = () => {
        const next = !value;
        if (!isControlled) setInnerChecked(next);
        onChange?.(next);
    };

    return (
        <Pressable
            disabled={disabled}
            onPress={toggle}
            hitSlop={10}
            style={{
                backgroundColor: value ? theme.primary : 'transparent',
                borderColor: value ? theme.primary : theme.textMuted,
            }}
            className={twMerge(
                'h-4 w-4 items-center justify-center rounded-[5px] border',
                disabled && 'opacity-50',
                className,
            )}
            {...props}
        >
            {value && <AppIcon name="check" size={12} color={theme.primaryForeground} />}
        </Pressable>
    );
}