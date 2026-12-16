import StatisticDetailScreen from '@/features/statistic/statistic-detail-screen';
import { useLocalSearchParams } from 'expo-router';

export default function StatisticDetailPage() {
    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <StatisticDetailScreen id={id} />
    );
}