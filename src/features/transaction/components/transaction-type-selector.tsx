
import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { Pressable, View } from 'react-native';

type TransactionType = 'EXPENSE' | 'INCOME';

type TransactionTypeSelectorProps = {
    type: TransactionType;
    onChange: (type: TransactionType) => void;
};

export const TransactionTypeSelector = ({
    type,
    onChange,
}: TransactionTypeSelectorProps) => {
    const { theme } = useTheme();

    return (
        <View
            className="my-4 flex-row self-center justify-center gap-3 rounded-full p-1"
            style={{ backgroundColor: theme.surface }}
        >
            <Pressable
                onPress={() => onChange('EXPENSE')}
                className="h-12 w-12 items-center justify-center rounded-full"
                style={{
                    backgroundColor:
                        type === 'EXPENSE' ? theme.danger : theme.surface,
                }}
            >
                <AppIcon
                    name="upRight"
                    size={23}
                    color={type === 'EXPENSE' ? theme.text : theme.textMuted}
                />
            </Pressable>

            <Pressable
                onPress={() => onChange('INCOME')}
                className="h-12 w-12 items-center justify-center rounded-full"
                style={{
                    backgroundColor:
                        type === 'INCOME' ? theme.success : theme.surface,
                }}
            >
                <AppIcon
                    name="downLeft"
                    size={23}
                    color={type === 'INCOME' ? theme.text : theme.textMuted}
                />
            </Pressable>
        </View>
    );
};
