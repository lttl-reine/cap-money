import { usePhotoDraft } from './hooks/use-photo-draft';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '@/language';

import {
    CameraType,
    CameraView,
    useCameraPermissions,
} from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import {
    ImagePlus,
    RotateCcw,
    SwitchCamera,
    X,
    Zap,
    ZapOff,
} from 'lucide-react-native';

import { useTheme } from '@/theme/theme-provider';

export default function TransactionScreen() {
    const { t } = useLanguage();
    const router = useRouter();
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();

    const { setUri } = usePhotoDraft();
    const cameraRef = useRef<CameraView>(null);

    const [permission, requestPermission] = useCameraPermissions();

    const [facing, setFacing] = useState<CameraType>('back');
    const [flash, setFlash] = useState(false);
    const [zoom, setZoom] = useState(0);

    const [photoUri, setPhotoUri] = useState<string | null>(null);
    const [preview, setPreview] = useState<'loading' | 'ready' | 'failed'>('loading');
    const [isCapturing, setIsCapturing] = useState(false);

    const handleFlipCamera = () => {
        setFacing(current => current === 'back' ? 'front' : 'back');
    };

    const handleZoom = (value: 0 | 0.2) => {
        setZoom(value);
    };

    const handleTakePhoto = async () => {
        if (!cameraRef.current || preview !== 'ready' || isCapturing) return;

        try {
            setIsCapturing(true);

            const photo = await cameraRef.current.takePictureAsync({
                quality: 0.8,
            });

            if (photo) {
                setPhotoUri(photo.uri);
            }
        } catch (error) {
            console.error('Failed to take photo:', error);
        } finally {
            setIsCapturing(false);
        }
    };

    const handlePickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 0.8,
        });

        if (!result.canceled) {
            setPhotoUri(result.assets[0].uri);
        }
    };

    const handleContinue = (uri: string | null) => {
        setUri(uri);
        router.push('/transaction/create');
    };

    if (!permission) {
        return (
            <View className="flex-1 items-center justify-center">
                <ActivityIndicator />
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View
                className="flex-1 items-center justify-center px-6"
                style={{ backgroundColor: theme.background }}
            >
                <Text style={{ color: theme.text }} className="text-lg font-bold">
                    {t("Camera permission required")}
                </Text>

                <Pressable
                    onPress={requestPermission}
                    className="mt-4 rounded-full px-6 py-3"
                    style={{ backgroundColor: theme.primary }}
                >
                    <Text className="text-white font-semibold">
                        {t("Grant Permission")}
                    </Text>
                </Pressable>
            </View>
        );
    }

    return (
        <View className="flex-1" style={{ backgroundColor: '#000', paddingBottom: insets.bottom }}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <View className="absolute top-14 left-5 z-20">
                <Pressable
                    onPress={() => router.back()}
                    className="w-10 h-10 rounded-full items-center justify-center"
                    style={{ backgroundColor: '#00000066' }}
                >
                    <X color="#FFFFFF" size={24} />
                </Pressable>
            </View>

            {/* Camera */}
            <View className="flex-1 overflow-hidden">
                {photoUri ? (
                    <Image
                        source={{ uri: photoUri }}
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                ) : preview === 'failed' ? (
                    <Pressable accessibilityRole="button" className="flex-1 items-center justify-center gap-3"
                        onPress={() => setPreview('loading')}>
                        <Text className="text-white">{t('Camera unavailable')}</Text>
                        <Text className="text-white font-semibold">{t('Try again')}</Text>
                    </Pressable>
                ) : (
                    <CameraView
                        ref={cameraRef}
                        facing={facing}
                        flash={flash ? 'on' : 'off'}
                        zoom={zoom}
                        style={StyleSheet.absoluteFill}
                        onCameraReady={() => setPreview('ready')}
                        onMountError={() => setPreview('failed')}
                    />
                )}

                {!photoUri && preview === 'loading' && (
                    <ActivityIndicator style={StyleSheet.absoluteFill} color="#fff" />
                )}

                {/* Camera controls */}
                {!photoUri && preview === 'ready' && (
                    <View className="absolute top-14 right-5 flex-row items-center gap-3">
                        <Pressable
                            onPress={() => setFlash(value => !value)}
                            className="w-10 h-10 rounded-full items-center justify-center"
                            style={{ backgroundColor: '#00000066' }}
                        >
                            {flash
                                ? <Zap color="#FFD54F" size={20} />
                                : <ZapOff color="#FFFFFF" size={20} />
                            }
                        </Pressable>

                        <Pressable
                            onPress={handleFlipCamera}
                            className="w-10 h-10 rounded-full items-center justify-center"
                            style={{ backgroundColor: '#00000066' }}
                        >
                            <SwitchCamera color="#FFFFFF" size={22} />
                        </Pressable>
                    </View>
                )}

                {/* Zoom */}
                {!photoUri && preview === 'ready' && (
                    <View className="absolute bottom-8 self-center flex-row rounded-full p-1 gap-1"
                        style={{ backgroundColor: '#00000066' }}
                    >
                        <Pressable
                            onPress={() => handleZoom(0)}
                            className="px-4 py-2 rounded-full"
                            style={{
                                backgroundColor: zoom === 0 ? '#FFFFFF33' : 'transparent',
                            }}
                        >
                            <Text className="text-white font-semibold">1x</Text>
                        </Pressable>

                        <Pressable
                            onPress={() => handleZoom(0.2)}
                            className="px-4 py-2 rounded-full"
                            style={{
                                backgroundColor: zoom === 0.2 ? '#FFFFFF33' : 'transparent',
                            }}
                        >
                            <Text className="text-white font-semibold">2x</Text>
                        </Pressable>
                    </View>
                )}
            </View>

            {/* Bottom controls */}
            <View className="items-center py-8 gap-5">
                {photoUri ? (
                    <View className="flex-row items-center gap-12">
                        <Pressable
                            onPress={() => {
                                setPreview('loading');
                                setPhotoUri(null);
                            }}
                            className="items-center gap-2"
                        >
                            <RotateCcw color="#FFFFFF" size={24} />
                            <Text className="text-white text-xs">{t("Retake")}</Text>
                        </Pressable>

                        <Pressable
                            onPress={() => handleContinue(photoUri)}
                            className="w-16 h-16 rounded-full items-center justify-center"
                            style={{ backgroundColor: theme.primary }}
                        >
                            <Text className="text-white font-bold">{t("Use")}</Text>
                        </Pressable>
                    </View>
                ) : (
                    <Pressable
                        onPress={handleTakePhoto}
                        disabled={isCapturing || preview !== 'ready'}
                        className="w-[76px] h-[76px] rounded-full items-center justify-center border-4 border-white"
                    >
                        <View className="w-[62px] h-[62px] rounded-full bg-white items-center justify-center">
                            {isCapturing && <ActivityIndicator color="#000" />}
                        </View>
                    </Pressable>
                )}

                <Pressable
                    onPress={handlePickImage}
                    className="flex-row items-center gap-2 rounded-full px-5 py-3"
                    style={{ backgroundColor: '#FFFFFF20' }}
                >
                    <ImagePlus color="#FFFFFF" size={20} />

                    <Text className="text-white font-semibold">
                        {t("Choose from Library")}
                    </Text>
                </Pressable>

                <Pressable onPress={() => handleContinue(null)}>
                    <Text className="text-white/60 text-sm">
                        {t("Skip Photo")}
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}
