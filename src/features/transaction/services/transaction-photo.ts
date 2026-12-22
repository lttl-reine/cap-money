import { deleteObject, getDownloadURL, getStorage, ref, uploadString } from 'firebase/storage';
import { getBackupCollection } from '@/services/firebase/firestore-paths';
import { doc } from 'firebase/firestore';
import { updateTransaction } from './transaction-service';

function folder(backup: string, id: string) {
    return 'cloud_backups/' + backup + '/transaction-photos/' + id + '/';
}

export async function attachPhoto(backup: string, id: string, jpeg: string) {
    const fileId = doc(getBackupCollection(backup, 'transactions')).id;
    const file = ref(getStorage(), folder(backup, id) + fileId + '.jpg');
    await uploadString(file, jpeg, 'base64', { contentType: 'image/jpeg' });
    try {
        const photoPath = await getDownloadURL(file);
        await updateTransaction(backup, id, { photoPath });
        return { photoPath };
    } catch (error) {
        await deleteObject(file).catch(() => undefined);
        throw error;
    }
}

export async function removeOwnedPhoto(backup: string, id: string, url: string) {
    const storage = getStorage();
    const file = ref(storage, url);
    if (file.bucket === ref(storage).bucket && file.fullPath.startsWith(folder(backup, id))) {
        await deleteObject(file);
    }
}
