import { useLanguage } from '@/language';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
import { router } from 'expo-router';
import { FloatingButton } from '@/components/ui/floating-button';
import { useTheme } from "@/theme/theme-provider";
import { ScrollView, Text, View } from "react-native";
import { Category } from "../category/types/category.type";
import { Transaction } from "../transaction/types/transaction.type";
import { BudgetRow } from "./components/budget-row";
import { Budget } from "./types/budget.type";
import { getBudgetCarry, getBudgetDaysRemaining, getBudgetSpentAmount } from "./utils/budget-statistics";

type BudgetProp = {
    budgets: Budget[],
    transactions: Transaction[],
    categories: Category[],
    isLoading?: boolean
}
const BudgetScreen = ({ budgets, transactions, categories, isLoading }: BudgetProp) => {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const refreshControl = usePullToRefresh('budgets', 'transactions', 'categories');

    return (
        <View className="flex-1" style={{ backgroundColor: theme.background }}>
            <ScrollView alwaysBounceVertical refreshControl={refreshControl}
                style={{ backgroundColor: theme.background }}
                className="flex-1"
                contentContainerClassName="px-4 pb-28"
            >
                <Text
                    style={{
                        color: theme.text
                    }}
                    className="text-2xl font-bold my-12">
                    {t("Budgets")}
                </Text>
                <View className="gap-4">
                    {budgets.map((item) => {

                        const spentAmount = getBudgetSpentAmount(
                            item,
                            transactions,
                            categories,
                        );

                        const daysRemaining = getBudgetDaysRemaining(item);
                        return (
                            <BudgetRow
                                key={item.id}
                                budget={item}
                                onPress={() => router.push({ pathname: '/budget/[id]', params: { id: item.id } })}
                                amount={item.amount}
                                carry={getBudgetCarry(item, transactions, categories)}
                                spentAmount={spentAmount}
                                daysRemaining={daysRemaining}
                                name={item.name}
                                frequency={item.frequency}
                                iconName={item.icon}
                                color={item.colorHex}
                            />
                        );
                    })}
                </View>
            </ScrollView>
            <FloatingButton label={t("Add Budget")} href="/budget/create" />
        </View>
    );
};

export default BudgetScreen;