import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import { auth } from '@/services/firebase/config';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
let client: ReturnType<typeof createClient> | undefined;

export function photoBucket() {
    if (!url || !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url) || !key?.startsWith('sb_publishable_')) {
        throw new Error('Missing Supabase photo configuration');
    }
    client ??= createClient(url, key, {
        accessToken: async () => {
            const user = auth.currentUser;
            if (!user) throw new Error('Sign in to access photos');
            return user.getIdToken();
        },
    });
    return client.storage.from('transaction-photos');
}
