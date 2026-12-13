import { Image } from 'react-native';
import { DefaultAvatar } from './default-avatar';

type AvatarProps = { uri?: string | null; size?: number };

export function Avatar({ uri, size = 40 }: AvatarProps) {
    if (!uri) return <DefaultAvatar size={size} />;
    return (
        <Image
            source={{ uri }}
            style={{ width: size, height: size, borderRadius: size / 2 }}
        />
    );
}