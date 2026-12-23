import { useLocalSearchParams } from 'expo-router';
import { InvalidRoute } from '@/components/ui/invalid-route';
import { isDocumentId } from '@/utils/route-params';
import BudgetDetailScreen from '@/features/budget/budget-detail-screen';

export default function BudgetDetailPage() {
    const { id } = useLocalSearchParams();
    return isDocumentId(id) ? <BudgetDetailScreen id={id} /> : <InvalidRoute />;
}
