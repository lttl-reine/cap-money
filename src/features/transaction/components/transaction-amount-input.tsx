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
const INPUT_SIDE_PADDING = 56;

export const TransactionAmountInput = ({
    type,
    value,
    onChangeText,
    editable = true,
}: TransactionAmountInputProps) => {
    const { theme } = useTheme();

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
                value={value}
                onChangeText={onChangeText}
                placeholder="0"
                placeholderTextColor={theme.textMuted}
                selectionColor={theme.primary}
                keyboardType="numeric"
                editable={editable}
                className="text-4xl font-bold px-12"
                style={{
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
