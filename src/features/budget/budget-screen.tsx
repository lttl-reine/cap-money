import { useTheme } from "@/theme/theme-provider";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { BudgetRow } from "./components/budget-row";
import { getBudgets } from "./services/budget-service";
import { Budget } from "./types/budget.type";

const BudgetScreen = () => {
    const { theme } = useTheme();

    // get budget info
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [loading, setLoading] = useState(true)

    const backupId = "dc6ecfe6-ed7c-444c-8d53-b00fe2a77c86";

    useEffect(() => {
        const fetchBudgets = async () => {
            try {
                const data = await getBudgets(backupId);
                setBudgets(data);
            } catch (error) {
                console.error('Failed to fetch accounts: ', error);
            } finally {
                setLoading(false)
            }
        };

        fetchBudgets();
    }, [backupId])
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