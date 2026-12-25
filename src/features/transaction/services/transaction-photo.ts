import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { deleteObject, getDownloadURL, getStorage, ref, uploadString } from 'firebase/storage';
import { getBackupCollection } from '@/services/firebase/firestore-paths';
import { doc } from 'firebase/firestore';
import { updateTransaction } from './transaction-service';

function folder(backup: string, id: string) {
    return 'cloud_backups/' + backup + '/transaction-photos/' + id + '/';
}

async function uploadPhoto(backup: string, id: string, jpeg: string) {
    const fileId = doc(getBackupCollection(backup, 'transactions')).id;
    const file = ref(getStorage(), folder(backup, id) + fileId + '.jpg');
    await uploadString(file, jpeg, 'base64', { contentType: 'image/jpeg' });
    try {
        return await getDownloadURL(file);
    } catch (error) {
        await deleteObject(file).catch(() => undefined);
        throw error;
    }
}

export async function uploadDraftPhoto(backup: string, id: string, uri: string) {
    const image = await ImageManipulator.manipulate(uri).renderAsync();
    const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
    const resized = scale === 1 ? image : await ImageManipulator.manipulate(image)
        .resize({ width: Math.max(1, Math.round(image.width * scale)) }).renderAsync();
    const { base64 } = await resized.saveAsync({ format: SaveFormat.JPEG, compress: 0.8, base64: true });
    if (!base64) throw new Error('Missing JPEG data');
    return uploadPhoto(backup, id, base64);
}

export async function attachPhoto(backup: string, id: string, jpeg: string) {
    const photoPath = await uploadPhoto(backup, id, jpeg);
    try {
        await updateTransaction(backup, id, { photoPath });
        return { photoPath };
    } catch (error) {
        await removeOwnedPhoto(backup, id, photoPath).catch(() => undefined);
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
