import { IconButton } from "@/components/ui/icon-button";
import { useTheme } from "@/theme/theme-provider";
import { formatCurrency } from "@/utils/format-currency";
import { Text, View } from "react-native";


type SummaryRowProps = {
    expense?: number;
    income?: number;
};

export const SummaryRow = ({
    expense = 0,
    income = 0,
}: SummaryRowProps) => {
    const { theme } = useTheme();
    return (
        <View
            className='flex-row items-center justify-between my-4 gap-2 '>
            <View
                style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.surfaceStrong
                }}
                className='flex-row items-center gap-2 rounded-2xl py-2 px-6 border'>
                <IconButton name='upRight' variant='danger' size='sm' />
                <View>
                    <Text
                        style={{ color: theme.text }}
                        className="text-lg font-bold"
                    >
                        {formatCurrency(expense)}
                    </Text>
                    <Text
                        style={{
                            color: theme.danger
                        }}
                        className='text-md font-semibold'>
                        Expense
                    </Text>
                </View>
            </View>
            <View
                style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.surfaceStrong
                }}
                className='flex-row items-center gap-2 rounded-2xl py-2 px-6 border'>
                <IconButton name='downLeft' variant='success' size='sm' />
                <View>
                    <Text
                        style={{ color: theme.text }}
                        className="text-lg font-bold"
                    >
                        {formatCurrency(income)}
                    </Text>
                    <Text
                        style={{
                            color: theme.success
                        }}
                        className='text-md font-semibold'>
                        Income
                    </Text>
                </View>
            </View>

        </View>
    );
};