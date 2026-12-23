import { useLanguage } from '@/language';

import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import DateTimePicker, {
    DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

type TransactionDatePickerProps = {
    date: Date;
    onChange: (date: Date) => void;
};

export const TransactionDatePicker = ({
    date,
    onChange,
}: TransactionDatePickerProps) => {
    const { locale } = useLanguage();
    const { theme } = useTheme();
    const [visible, setVisible] = useState(false);

    const formattedDate = date.toLocaleDateString(locale, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });

    const handleDateChange = (
        event: DateTimePickerEvent,
        selectedDate?: Date,
    ) => {
        setVisible(false);

        if (event.type === 'set' && selectedDate) {
            onChange(selectedDate);
        }
    };

    return (
        <>
            <Pressable
                onPress={() => setVisible(true)}
                className="flex-row self-center items-center justify-between rounded-full px-4 py-3"
                style={{ backgroundColor: theme.surface }}
            >
                <View className="flex-row items-center">
                    <AppIcon
                        name="calendar"
                        size={20}
                        color={theme.textMuted}
                    />

                    <Text
                        className="mx-3 text-sm font-medium"
                        style={{ color: theme.text }}
                    >
                        {formattedDate}
                    </Text>
                </View>

                <AppIcon
                    name="chevDown"
                    size={18}
                    color={theme.textMuted}
                />
            </Pressable>

            {visible && (
                <DateTimePicker
                    value={date}
                    mode="date"
                    display="default"
                    onChange={handleDateChange}
                />
            )}
        </>
    );
};
