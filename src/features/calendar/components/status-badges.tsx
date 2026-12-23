import { useLanguage } from '@/language';
import { Badge } from "@/components/ui/badge";
import { View } from "react-native";


type StatusBadgeProps = {
    todayExpense?: number;
    streak?: number;
};

export const StatusBadges = ({
    todayExpense = 0,
    streak = 0,
}: StatusBadgeProps) => {
    const { t } = useLanguage();
    return (
        <View className="flex flex-row mx-4 mt-4 gap-2">
            <Badge
                label={t('Spent {amount} today', { amount: todayExpense.toLocaleString('vi-VN') })}
                tone="danger"
                leftIcon="cart"
            />

            <Badge
                label={streak.toString()}
                tone="warning"
                leftIcon="flame"
            />
        </View>
    );
};