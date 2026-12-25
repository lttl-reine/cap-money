import { avatarPrefix } from './utils/avatar-data';
import { auth } from '@/services/firebase/config';
import { queryKeys } from '@/lib/query/query-keys';
import { loadAvatar, saveAvatar } from './services/avatar-service';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { BACKUP_ID } from '@/config/backup';

export function useAvatar() {
    const uid = auth.currentUser?.uid ?? '';
    return useQuery({
        queryKey: queryKeys.avatar.detail(BACKUP_ID, uid),
        enabled: !!uid,
        queryFn: () => loadAvatar(BACKUP_ID, uid),
        staleTime: 60_000,
    });
}

async function pickAvatar() {
    const result = await launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
    });
    if (result.canceled) return;

    const { uri, width, height } = result.assets[0];
    const side = Math.min(width, height);
    const context = ImageManipulator.manipulate(uri);
    if (width !== height) {
        context.crop({
            originX: Math.floor((width - side) / 2),
            originY: Math.floor((height - side) / 2),
            width: side,
            height: side,
        });
    }
    const image = await context.resize({ width: 384 }).renderAsync();
    const saved = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.85, base64: true });
    if (!saved.base64) throw new Error('Could not encode avatar');
    return avatarPrefix + saved.base64;
}

export function useChangeAvatar() {
    const client = useQueryClient();
    const uid = auth.currentUser?.uid ?? '';
    const key = queryKeys.avatar.detail(BACKUP_ID, uid);
    return useMutation({
        mutationFn: async (localPhoto?: string) => {
            const uri = localPhoto ?? await pickAvatar();
            if (!uri) return;
            return saveAvatar(BACKUP_ID, uid, uri);
        },
        networkMode: 'always',
        retry: false,
        onSuccess: async avatar => {
            if (!avatar || uid !== auth.currentUser?.uid) return;
            await client.cancelQueries({ queryKey: key });
            client.setQueryData(key, avatar);
        },
    });
}
