import AsyncStorage from '@react-native-async-storage/async-storage';
import type { FirebaseApp } from 'firebase/app';
import {
    // @ts-expect-error Firebase exposes this export through its React Native entry.
    getReactNativePersistence,
    initializeAuth,
} from 'firebase/auth';

export function initializeSession(app: FirebaseApp) {
    return initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
}
