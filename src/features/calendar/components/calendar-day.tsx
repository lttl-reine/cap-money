import { useTheme } from '@/theme/theme-provider';
import { memo } from 'react';
import { Pressable, Text, View } from 'react-native';

type CalendarDayProps = {
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    isSelected: boolean;
    onPress: (date: Date) => void;
};

export const CalendarDay = memo(function CalendarDay({
    date,
    isCurrentMonth,
    isToday,
    isSelected,
    onPress,
}: CalendarDayProps) {
    const { theme } = useTheme();

    const textColor = isSelected ? theme.text : isToday ? theme.primary : theme.textMuted;

    return (
        <Pressable
            disabled={!isCurrentMonth}
            onPress={() => onPress(date)}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            className={`flex-1 items-center py-2 ${isCurrentMonth ? '' : 'opacity-0'}`}
        >
            <View
                style={{
                    backgroundColor: isSelected ? theme.primarySoft : theme.muted,
                    borderColor: isSelected ? theme.primary : 'transparent',
                }}
                className="w-[75%] aspect-square items-center justify-center rounded-xl border"
            >
                {/* Chỗ này sau này hiện số tiền chi/thu trong ngày */}
            </View>

            <Text style={{ color: textColor }} className="mt-1 text-sm">
                {date.getDate()}
            </Text>

            {/* Luôn chừa chỗ cho chấm để chiều cao các hàng bằng nhau */}
            <View
                style={{ backgroundColor: isToday ? theme.primary : 'transparent' }}
                className="mt-1 h-1.5 w-1.5 rounded-full"
            />
        </Pressable>
    );
});