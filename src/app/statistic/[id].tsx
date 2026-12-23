import { useLocalSearchParams } from 'expo-router';
import { InvalidRoute } from '@/components/ui/invalid-route';
import StatisticDetailScreen from '@/features/statistic/statistic-detail-screen';
import { isDocumentId } from '@/utils/route-params';

export default function StatisticDetailPage() {
    const { id, start, end, accountId, type = 'EXPENSE' } = useLocalSearchParams();
    if (type !== 'EXPENSE' && type !== 'INCOME') return <InvalidRoute />;
    if (typeof id !== 'string' || !id.trim() ||
        (accountId !== undefined && !isDocumentId(accountId))) return <InvalidRoute />;

    if (start === undefined && end === undefined) {
        return <StatisticDetailScreen type={type} id={id} accountId={accountId} range={null} />;
    }
    const timestamp = (value: unknown) => typeof value === 'string' && /^-?\d+$/.test(value)
        && Number.isFinite(new Date(Number(value)).getTime());
    if (!timestamp(start) || !timestamp(end) || Number(start) >= Number(end)) return <InvalidRoute />;
    return <StatisticDetailScreen type={type} id={id} accountId={accountId}
        range={{ start: Number(start), end: Number(end) }} />;
}
