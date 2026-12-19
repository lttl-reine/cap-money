
import { useState } from 'react';
import {
    Image,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from 'react-native';

import DateTimePicker, {
    DateTimePickerEvent,
} from '@react-native-community/datetimepicker';

import {
    ArrowDownLeft,
    ArrowUpRight,
    CalendarDays,
    Check,
    ChevronDown,
    Pencil,
    Utensils,
    Wallet,
    X,
} from 'lucide-react-native';

import { useTheme } from '@/theme/theme-provider';

type TransactionType = 'EXPENSE' | 'INCOME';

type CreateTransactionScreenProps = {
    accountName: string;
    categoryName: string;
    amountText: string;
    imageUri?: string | null;

    onPressAccount: () => void;
    onPressCategory: () => void;

    onCancel: () => void;
    onConfirm: (data: {
        type: TransactionType;
        date: Date;
        details: string;
    }) => void;
};

export default function CreateTransactionScreen({
    accountName,
    categoryName,
    amountText,
    imageUri,
    onPressAccount,
    onPressCategory,
    onCancel,
    onConfirm,
}: CreateTransactionScreenProps) {
    const { theme } = useTheme();

    const [type, setType] = useState<TransactionType>('EXPENSE');
    const [date, setDate] = useState(new Date());
    const [details, setDetails] = useState('');
    const [showDatePicker, setShowDatePicker] = useState(false);

    const formattedDate = date.toLocaleDateString('vi-VN', {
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
            setDate(selectedDate);
        }
    };

    const handleConfirm = () => {
        onConfirm({
            type,
            date,
            details,
        });
    };

    return (
        <View
            className="flex-1"
            style={{ backgroundColor: theme.background }}
        >
            <ScrollView
                className="flex-1"
                contentContainerClassName="p-4 pb-6"
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View className="mb-5 flex-row items-center justify-between">
                    <Text
                        className="text-xl font-bold"
                        style={{ color: theme.text }}
                    >
                        Create Transaction
                    </Text>
                </View>

                {/* Category Hero Card */}
                <View
                    className="mb-5 h-64 overflow-hidden rounded-2xl"
                    style={{ backgroundColor: theme.surfaceStrong }}
                >
                    {imageUri ? (
                        <Image
                            source={{ uri: imageUri }}
                            className="absolute h-full w-full"
                            resizeMode="cover"
                        />
                    ) : (
                        <View className="flex-1 items-center justify-center pb-12">
                            <View
                                className="mb-3 h-20 w-20 items-center justify-center rounded-full"
                                style={{ backgroundColor: theme.primarySoft }}
                            >
                                <Utensils
                                    size={34}
                                    color={theme.primary}
                                />
                            </View>

                            <Text
                                className="text-base font-semibold"
                                style={{ color: theme.text }}
                            >
                                {categoryName}
                            </Text>

                            <Text
                                className="mt-1 text-2xl font-bold"
                                style={{ color: theme.text }}
                            >
                                {amountText}
                            </Text>
                        </View>
                    )}

                    {/* Details input */}
                    <View
                        className="absolute bottom-0 left-0 right-0 flex-row items-center rounded-b-2xl px-4 py-3"
                        style={{
                            backgroundColor: theme.surface,
                        }}
                    >
                        <Pencil
                            size={18}
                            color={theme.textMuted}
                        />

                        <TextInput
                            className="ml-3 flex-1 p-0 text-sm"
                            style={{ color: theme.text }}
                            placeholder="Add details..."
                            placeholderTextColor={theme.textMuted}
                            value={details}
                            onChangeText={setDetails}
                        />
                    </View>
                </View>

                {/* Account and Category Dropdowns */}
                <View className="mb-4 flex-row gap-3">
                    {/* Account */}
                    <Pressable
                        onPress={onPressAccount}
                        className="h-14 flex-1 flex-row items-center justify-between rounded-xl border px-3"
                        style={{
                            backgroundColor: theme.surface,
                            borderColor: theme.border,
                        }}
                    >
                        <View className="flex-1 flex-row items-center">
                            <Wallet
                                size={18}
                                color={theme.primary}
                            />

                            <Text
                                numberOfLines={1}
                                className="ml-2 flex-1 text-sm font-medium"
                                style={{ color: theme.text }}
                            >
                                {accountName}
                            </Text>
                        </View>

                        <ChevronDown
                            size={18}
                            color={theme.textMuted}
                        />
                    </Pressable>

                    {/* Category */}
                    <Pressable
                        onPress={onPressCategory}
                        className="h-14 flex-1 flex-row items-center justify-between rounded-xl border px-3"
                        style={{
                            backgroundColor: theme.surface,
                            borderColor: theme.border,
                        }}
                    >
                        <View className="flex-1 flex-row items-center">
                            <Utensils
                                size={18}
                                color={theme.primary}
                            />

                            <Text
                                numberOfLines={1}
                                className="ml-2 flex-1 text-sm font-medium"
                                style={{ color: theme.text }}
                            >
                                {categoryName}
                            </Text>
                        </View>

                        <ChevronDown
                            size={18}
                            color={theme.textMuted}
                        />
                    </Pressable>
                </View>

                {/* Expense / Income Selector */}
                <View className="mb-4 flex-row items-center gap-3">
                    {/* Expense */}
                    <Pressable
                        onPress={() => setType('EXPENSE')}
                        className="h-12 w-12 items-center justify-center rounded-full"
                        style={{
                            backgroundColor:
                                type === 'EXPENSE'
                                    ? theme.dangerSoft
                                    : theme.surface,
                            borderWidth: type === 'EXPENSE' ? 1.5 : 0,
                            borderColor: theme.danger,
                        }}
                    >
                        <ArrowUpRight
                            size={23}
                            color={
                                type === 'EXPENSE'
                                    ? theme.danger
                                    : theme.textMuted
                            }
                        />
                    </Pressable>

                    {/* Income */}
                    <Pressable
                        onPress={() => setType('INCOME')}
                        className="h-12 w-12 items-center justify-center rounded-full"
                        style={{
                            backgroundColor:
                                type === 'INCOME'
                                    ? theme.successSoft
                                    : theme.surface,
                            borderWidth: type === 'INCOME' ? 1.5 : 0,
                            borderColor: theme.success,
                        }}
                    >
                        <ArrowDownLeft
                            size={23}
                            color={
                                type === 'INCOME'
                                    ? theme.success
                                    : theme.textMuted
                            }
                        />
                    </Pressable>
                </View>

                {/* Date Picker Button */}
                <Pressable
                    onPress={() => setShowDatePicker(true)}
                    className="h-14 flex-row items-center justify-between rounded-xl border px-4"
                    style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                    }}
                >
                    <View className="flex-row items-center">
                        <CalendarDays
                            size={20}
                            color={theme.primary}
                        />

                        <Text
                            className="ml-3 text-sm font-medium"
                            style={{ color: theme.text }}
                        >
                            {formattedDate}
                        </Text>
                    </View>

                    <ChevronDown
                        size={18}
                        color={theme.textMuted}
                    />
                </Pressable>

                {showDatePicker && (
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        onChange={handleDateChange}
                    />
                )}
            </ScrollView>

            {/* Bottom Actions */}
            <View
                className="flex-row justify-end gap-3 border-t px-4 py-4"
                style={{
                    backgroundColor: theme.background,
                    borderColor: theme.border,
                }}
            >
                {/* Cancel */}
                <Pressable
                    onPress={onCancel}
                    className="h-12 w-12 items-center justify-center rounded-full"
                    style={{
                        backgroundColor: theme.dangerSoft,
                    }}
                >
                    <X
                        size={22}
                        color={theme.danger}
                    />
                </Pressable>

                {/* Confirm */}
                <Pressable
                    onPress={handleConfirm}
                    className="h-12 w-12 items-center justify-center rounded-full"
                    style={{
                        backgroundColor: theme.successSoft,
                    }}
                >
                    <Check
                        size={22}
                        color={theme.success}
                    />
                </Pressable>
            </View>
        </View>
    );
}
