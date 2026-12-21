import { ThemeColors } from '@/theme/colors';
import { useTheme } from '@/theme/theme-provider';
import { Text, View, type ViewProps } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { AppIcon, IconName } from './icons';

type Tone = 'neutral' | 'success' | 'info' | 'warning' | 'danger' | 'faded';

type BadgeProps = Omit<ViewProps, 'style' | 'children'> & {
    label: string;
    tone?: Tone;
    leftIcon?: IconName;
    className?: string;
};

// Chỉ màu mới phụ thuộc theme
function getToneStyles(theme: ThemeColors) {
    return {
        neutral: { backgroundColor: theme.primarySoft, color: theme.primary },
        success: { backgroundColor: theme.successSoft, color: theme.success },
        info: { backgroundColor: theme.infoSoft, color: theme.info },
        warning: { backgroundColor: theme.warningSoft, color: theme.warning },
        danger: { backgroundColor: theme.dangerSoft, color: theme.danger },
        faded: { backgroundColor: theme.muted, color: theme.text, opacity: '40' }
    } satisfies Record<Tone, { backgroundColor: string; color: string; opacity?: string }>;
}

export function Badge({ label, tone = 'neutral', leftIcon, className, ...props }: BadgeProps) {
    const { theme } = useTheme();
    const current = getToneStyles(theme)[tone];

    return (
        <View
            style={{ backgroundColor: current.backgroundColor }}
            className={twMerge(
                'flex-row items-center self-start gap-2 rounded-full px-3 py-1',
                className,
            )}
            {...props}
        >
            {leftIcon && (
                <AppIcon
                    name={leftIcon}
                    size={12}
                    color={current.color}
                    fill={current.color}
                />
            )}
            <Text style={{ color: current.color }} className="text-xs font-black">
                {label}
            </Text>
        </View>
    );
}