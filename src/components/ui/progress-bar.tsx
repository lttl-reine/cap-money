
import { useTheme } from '@/theme/theme-provider';
import { View } from 'react-native';

type ProgressBarProps = {
    progress: number;
    height?: number;
    color?: string;
    backgroundColor?: string;
};

export function ProgressBar({
    progress,
    height = 5,
    color,
    backgroundColor,
}: ProgressBarProps) {
    const { theme } = useTheme();

    // Giới hạn progress từ 0 đến 100
    const percentage = Math.min(Math.max(progress, 0), 100);

    return (
        <View
            className="w-full overflow-hidden rounded-full"
            style={{
                height,
                backgroundColor: backgroundColor ?? theme.border,
            }}
        >
            <View
                className="h-full rounded-full"
                style={{
                    width: `${percentage}%`,
                    backgroundColor: color ?? theme.primary,
                }}
            />
        </View>
    );
}
