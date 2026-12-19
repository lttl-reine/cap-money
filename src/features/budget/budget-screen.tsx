import { useTheme } from "@/theme/theme-provider";
import { ScrollView, Text, View } from "react-native";
import { BudgetRow } from "./components/budget-row";
import { Budget } from "./types/budget.type";

type BudgetProp = {
    budgets: Budget[],
    isLoading?: boolean
}
const BudgetScreen = ({ budgets, isLoading }: BudgetProp) => {
    const { theme } = useTheme();
    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            className="flex-1"
            contentContainerClassName="px-4 pb-8"
        >
            <Text
                style={{
                    color: theme.text
                }}
                className="text-2xl font-bold my-12">
                Budgets
            </Text>
            <View className="gap-4">
                {budgets.map(item => (
                    <BudgetRow
                        amount={item.amount}
                        name={item.name}
                        iconName={item.iconName}
                        frequency={item.frequency} />
                ))}
            </View>



        </ScrollView >
    );
};

export default BudgetScreen;