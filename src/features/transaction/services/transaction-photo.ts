import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { deleteObject, getStorage, ref } from 'firebase/storage';
import { compressPhoto } from '../utils/compress-photo';
import { decode } from 'base64-arraybuffer';
import { auth } from '@/services/firebase/config';
import { photoBucket } from '@/services/supabase/photos';
import { ownedObject, photoFolder, photoPrefix } from '../utils/photo-path';
import { getBackupCollection } from '@/services/firebase/firestore-paths';
import { doc } from 'firebase/firestore';
import { updateTransaction } from './transaction-service';

function currentUid() {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Sign in to access photos');
    return uid;
}

async function uploadPhoto(backup: string, id: string, jpeg: ArrayBuffer) {
    const fileId = doc(getBackupCollection(backup, 'transactions')).id;
    const path = photoFolder(currentUid(), backup, id) + fileId + '.jpg';
    const { error } = await photoBucket().upload(path, jpeg, { contentType: 'image/jpeg' });
    if (error) throw error;
    return photoPrefix + path;
}

export async function signPhoto(backup: string, id: string, path: string) {
    const object = ownedObject(path, currentUid(), backup, id);
    const { data, error } = await photoBucket().createSignedUrl(object, 3600);
    if (error) throw error;
    return data.signedUrl;
}

export async function uploadDraftPhoto(backup: string, id: string, uri: string) {
    const image = await ImageManipulator.manipulate(uri).renderAsync();
    const originalEdge = Math.max(image.width, image.height);
    let resized = image;
    const jpeg = await compressPhoto(originalEdge, async (edge, quality) => {
        if (Math.max(resized.width, resized.height) !== edge) {
            const size = image.width >= image.height ? { width: edge } : { height: edge };
            resized = await ImageManipulator.manipulate(image).resize(size).renderAsync();
        }
        const { base64 } = await resized.saveAsync({
            format: SaveFormat.JPEG, compress: quality, base64: true,
        });
        if (!base64) throw new Error('Missing JPEG data');
        return decode(base64);
    });
    return uploadPhoto(backup, id, jpeg);
}

export async function attachPhoto(backup: string, id: string, uri: string) {
    const photoPath = await uploadDraftPhoto(backup, id, uri);
    try {
        await updateTransaction(backup, id, { photoPath });
        return { photoPath };
    } catch (error) {
        await removeOwnedPhoto(backup, id, photoPath).catch(() => undefined);
        throw error;
    }
}

export async function removeOwnedPhoto(backup: string, id: string, url: string) {
    if (url.startsWith(photoPrefix)) {
        const object = ownedObject(url, currentUid(), backup, id);
        const { error } = await photoBucket().remove([object]);
        if (error) throw error;
        return;
    }
    // Older transactions may still reference Firebase Storage.
    const storage = getStorage();
    const file = ref(storage, url);
    if (file.bucket === ref(storage).bucket && file.fullPath.startsWith('cloud_backups/' + backup + '/transaction-photos/' + id + '/')) {
        await deleteObject(file);
    }
}
