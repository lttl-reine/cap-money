import { useLocalSearchParams } from 'expo-router';
import { InvalidRoute } from '@/components/ui/invalid-route';
import { isDocumentId } from '@/utils/route-params';
import EditAccountScreen from '@/features/account/edit-account-screen';

export default function EditAccountPage() {
    const { id } = useLocalSearchParams();
    return isDocumentId(id) ? <EditAccountScreen key={id} id={id} /> : <InvalidRoute />;
}
