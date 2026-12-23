import { Platform } from 'react-native';
import { GoogleAuthProvider, signInWithCredential, signOut } from 'firebase/auth';
import { auth } from '@/services/firebase/config';

export async function signInGoogle() {
    const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    if (!webClientId) throw new Error('Missing Google web client ID');
    const { GoogleSignin, isSuccessResponse } = await import('@react-native-google-signin/google-signin');
    GoogleSignin.configure({ webClientId });
    if (Platform.OS === 'android') {
        await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    }
    const result = await GoogleSignin.signIn();
    if (!isSuccessResponse(result)) return;
    if (!result.data.idToken) throw new Error('Missing Google ID token');
    await signInWithCredential(auth, GoogleAuthProvider.credential(result.data.idToken));
}

export async function signOutGoogle() {
    await signOut(auth);
    const { GoogleSignin } = await import('@react-native-google-signin/google-signin');
    GoogleSignin.configure({ webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID });
    await GoogleSignin.signOut();
}
