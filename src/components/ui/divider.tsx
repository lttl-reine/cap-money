import { useTheme } from '@/theme/theme-provider';
import { View } from 'react-native';

type DividerProps = {
    orientation?: 'horizontal' | 'vertical';
    color?: string;
    thickness?: number;
    length?: number | `${number}%`;
};

export function Divider({
    orientation = 'horizontal',
    color,
    thickness = 1,
    length = '100%',
}: DividerProps) {
    const { theme } = useTheme();

    return (
        <View
            style={{
                backgroundColor: color ?? theme.border,
                width: orientation === 'vertical' ? thickness : length,
                height: orientation === 'vertical' ? length : thickness,
            }}
        />
    );
}