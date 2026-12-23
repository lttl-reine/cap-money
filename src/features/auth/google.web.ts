import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '@/services/firebase/config';

export async function signInGoogle() {
    await signInWithPopup(auth, new GoogleAuthProvider());
}

export function signOutGoogle() {
    return signOut(auth);
}
