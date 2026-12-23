import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { BACKUP_ID } from '@/config/backup';

const key = ['backup', BACKUP_ID, 'avatar'] as const;
const storageKey = 'profile:avatar:' + BACKUP_ID;

export function useAvatar() {
    return useQuery({
        queryKey: key,
        queryFn: () => AsyncStorage.getItem(storageKey),
        staleTime: Infinity,
        networkMode: 'always',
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
    const avatar = 'data:image/jpeg;base64,' + saved.base64;
    await AsyncStorage.setItem(storageKey, avatar);
    return avatar;
}

export function useChangeAvatar() {
    const client = useQueryClient();
    return useMutation({
        mutationFn: pickAvatar,
        networkMode: 'always',
        retry: false,
        onSuccess: async avatar => {
            if (!avatar) return;
            await client.cancelQueries({ queryKey: key });
            client.setQueryData(key, avatar);
        },
    });
}
