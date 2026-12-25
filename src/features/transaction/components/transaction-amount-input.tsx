import { amountDigits, formatAmountInput } from '@/utils/format-currency';
import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { Text, TextInput, View } from 'react-native';


type TransactionAmountInputProps = {
    type: 'EXPENSE' | 'INCOME';
    value: string;
    onChangeText: (value: string) => void;
    editable?: boolean;
};


const ICON_EDGE = 24;

export const TransactionAmountInput = ({
    type,
    value,
    onChangeText,
    editable = true,
}: TransactionAmountInputProps) => {
    const { theme } = useTheme();

    const formatted = formatAmountInput(value);
    const isExpense = type === 'EXPENSE';

    return (
        // width 100% the same width with view parent
        <View
            className="flex-row items-center justify-center"
            style={{ width: '100%' }}>
            {/* Left icon */}
            <View
                style={{ position: 'absolute', left: ICON_EDGE }}
                pointerEvents="none"
            >
                <AppIcon
                    name={isExpense ? 'minus' : 'plus'}
                    size={28}
                    color={isExpense ? theme.danger : theme.success}
                />
            </View>

            {/* Amount input*/}

            <TextInput
                value={formatted}
                onChangeText={text => onChangeText(amountDigits(text))}
                placeholder="0"
                placeholderTextColor={theme.textMuted}
                selectionColor={theme.primary}
                keyboardType="number-pad"
                editable={editable}
                className="flex-1 font-bold mx-14"
                style={{
                    fontSize: formatted.length > 10 ? 20 : formatted.length > 7 ? 26 : 36,
                    color: theme.text,
                    textAlign: 'center',
                }}
            />


            {/* Right currency */}
            <View
                style={{ position: 'absolute', right: ICON_EDGE }}
                pointerEvents="none"
            >
                <Text
                    style={{ color: theme.textMuted }}
                    className="text-2xl font-semibold"
                >
                    đ
                </Text>
            </View>
        </View>
    );
};
