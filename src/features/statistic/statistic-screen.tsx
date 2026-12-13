import { Chip } from "@/components/ui/chip";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { useTheme } from "@/theme/theme-provider";
import { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { MonthNavigator } from "../calendar/components/month-navigator";

const navOptions = [
    { label: 'Tháng', value: 'month' },
    { label: 'Năm', value: 'year' },
    { label: 'Tất cả', value: 'all' },
] as const;

type Period = typeof navOptions[number]['value'];

const StatisticScreen = () => {
    const { theme } = useTheme();
    const [selectedPeriod, setSelectedPeriod] = useState<Period>('month');
    console.log('Current period:', selectedPeriod);

    const today = useMemo(() => new Date(), []);
    const [currentMonth, setCurrentMonth] = useState(
        new Date(today.getFullYear(), today.getMonth(), 1),
    );
    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            className="flex-1"
            contentContainerClassName="px-4 pb-8"
        >
            <SegmentedControl
                options={navOptions}
                value={selectedPeriod}
                onChange={setSelectedPeriod}
                size="lg"
                fullWidth
                className="my-16"
            />

            <MonthNavigator month={currentMonth} onChange={setCurrentMonth} />
            {/* Account chips */}
            <View className="mx-4 mt-6 flex-row gap-4">
                <Chip label="All" variant="outlined" size="lg" leftIcon="gallery" selected />
            </View>
        </ScrollView>
    );
};

export default StatisticScreen;