import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth } from '@/services/firebase/config';
import { getBackupCollection } from '@/services/firebase/firestore-paths';
import { isAvatarData } from '../utils/avatar-data';

const legacyKey = (backup: string) => 'profile:avatar:' + backup;

function avatarRef(backup: string, uid: string) {
    if (!uid || auth.currentUser?.uid !== uid) throw new Error('Avatar session changed');
    return doc(getBackupCollection(backup, 'avatars'), uid);
}

export async function loadAvatar(backup: string, uid: string) {
    const snapshot = await getDoc(avatarRef(backup, uid));
    if (snapshot.exists()) {
        const uri = snapshot.get('image');
        if (!isAvatarData(uri)) throw new Error('Invalid avatar');
        return { uri, local: false };
    }
    const legacy = await AsyncStorage.getItem(legacyKey(backup));
    return isAvatarData(legacy) ? { uri: legacy, local: true } : null;
}

export async function saveAvatar(backup: string, uid: string, uri: string) {
    if (!isAvatarData(uri)) throw new Error('Invalid avatar');
    await setDoc(avatarRef(backup, uid), { image: uri });
    await AsyncStorage.removeItem(legacyKey(backup)).catch(() => undefined);
    return { uri, local: false };
}
