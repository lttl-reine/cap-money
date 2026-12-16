import { Chip } from "@/components/ui/chip";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { useTheme } from "@/theme/theme-provider";
import { useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";
import { MonthNavigator } from "../calendar/components/month-navigator";
import { SummaryRow } from "../calendar/components/summary-row";
import { FinancialOverviewCard } from "./components/financial-overview-card";
import { PercentageLabel } from "./components/percentage-label";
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

    const pieData = [
        {
            value: 47,
            color: '#009FFF',
            gradientCenterColor: '#006DFF',
            focused: true,
        },
        { value: 40, color: '#93FCF8', gradientCenterColor: '#3BE9DE' },
        { value: 16, color: '#BDB2FA', gradientCenterColor: '#8F80F3' },
        { value: 3, color: '#FFA5BA', gradientCenterColor: '#FF7F97' },
    ];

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
                className="mt-16 mb-4"
            />

            <MonthNavigator month={currentMonth} onChange={setCurrentMonth} />
            {/* Account chips */}
            <View className="mt-6 flex-row gap-4">
                <Chip label="All" variant="outlined" size="lg" leftIcon="gallery" selected />
            </View>
            <View>
                <SummaryRow expense={12302123} income={12302123} />
            </View>
            <View>
                <FinancialOverviewCard></FinancialOverviewCard>
            </View>
            <View style={{ backgroundColor: theme.background, padding: 20, alignItems: 'center' }}>
                <PieChart
                    data={pieData}
                    donut
                    radius={120}
                    innerRadius={80}
                    innerCircleColor={theme.background}
                    strokeWidth={6}
                    strokeColor={theme.background}
                    centerLabelComponent={() => {
                        return (
                            <View className="jusify-center items-center">
                                <Text style={{ color: theme.textMuted }}
                                    className="font-normal text-sm">Expense</Text>
                                <Text
                                    style={{ color: theme.danger }}
                                    className="font-bold text-lg">
                                    123.412.12
                                </Text>

                            </View>
                        );
                    }}
                />


            </View>
            <PercentageLabel label="Ăn uống" percentage={26} value={123532} />
            <PercentageLabel label="Ăn uống" percentage={26} value={123532} />
            <PercentageLabel label="Ăn uống" percentage={26} value={123532} />
        </ScrollView >
    );
};

export default StatisticScreen;