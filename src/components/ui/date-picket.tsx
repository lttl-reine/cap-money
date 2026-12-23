import { useLanguage } from '@/language';

import DateTimePicker, {
    DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { CalendarDays, ChevronDown } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useTheme } from '@/theme/theme-provider';

type CalendarButtonProps = {
    value: Date;
    onChange: (date: Date) => void;
    disabled?: boolean;
    label?: string;
};

export function CalendarButton({
    value,
    onChange,
    disabled = false,
    label,
}: CalendarButtonProps) {
    const { t, locale } = useLanguage();
    const { theme } = useTheme();
    const [showDatePicker, setShowDatePicker] = useState(false);

    const formattedDate = value.toLocaleDateString(locale, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });

    const handleDateChange = (
        event: DateTimePickerEvent,
        selectedDate?: Date,
    ) => {
        setShowDatePicker(false);

        if (event.type === 'set' && selectedDate) {
            onChange(selectedDate);
        }
    };

    return (
        <>
            <Pressable
                disabled={disabled}
                onPress={() => setShowDatePicker(true)}
                className="flex-row items-center justify-between rounded-xl border px-4 py-3"
                style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                    opacity: disabled ? 0.5 : 1,
                }}
            >
                <View className="flex-row items-center">
                    <View
                        className="h-10 w-10 items-center justify-center rounded-lg"
                        style={{
                            backgroundColor: theme.primarySoft,
                        }}
                    >
                        <CalendarDays
                            size={20}
                            color={theme.primary}
                        />
                    </View>

                    <View className="ml-3">
                        <Text
                            className="text-xs"
                            style={{ color: theme.textMuted }}
                        >
                            {label ?? t('Transaction date')}
                        </Text>

                        <Text
                            className="mt-1 text-sm font-medium"
                            style={{ color: theme.text }}
                        >
                            {formattedDate}
                        </Text>
                    </View>
                </View>

                <ChevronDown
                    size={20}
                    color={theme.textMuted}
                />
            </Pressable>

            {showDatePicker && (
                <DateTimePicker
                    value={value}
                    mode="date"
                    display="default"
                    onChange={handleDateChange}
                />
            )}
        </>
    );
}
