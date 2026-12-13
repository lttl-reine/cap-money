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
    return (
        <View className="flex flex-row mx-4 mt-4 gap-2">
            <Badge
                label={`Đã chi ${todayExpense.toLocaleString('vi-VN')} hôm nay`}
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