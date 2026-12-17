import { getApp, getApps, initializeApp } from 'firebase/app';

import {
    // @ts-expect-error
    getReactNativePersistence,
    initializeAuth,
} from 'firebase/auth';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: 'AIzaSyAJOOaXqILC2fyufVb9uHWprFyTCPfcNNc',
    authDomain: 'https://firebaseapp.com',
    projectId: 'cap-money-74c3a',
    storageBucket: 'cap-money-74c3a.firebasestorage.app',
    messagingSenderId: '717973123532',
    appId: '1:717973123532:android:39ac02f3cdb52a60136d69',
};

const app = getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApp();

export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
