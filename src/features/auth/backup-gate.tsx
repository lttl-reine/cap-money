import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, ScrollView, Text } from 'react-native';
import { Button } from '@/components/ui/button';
import { BACKUP_ID } from '@/config/backup';
import { useLanguage } from '@/language';
import { queryClient } from '@/lib/query/query-client';
import { auth, db } from '@/services/firebase/config';
import { useTheme } from '@/theme/theme-provider';
import { ownsBackup } from './backup-access';
import { signInGoogle, signOutGoogle } from './google';

type Access = 'checking' | 'allowed' | 'unlinked' | 'error';

export function BackupGate({ children }: { children: ReactNode }) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const [user, setUser] = useState<User | null>();
    const [access, setAccess] = useState<Access>('checking');
    const [attempt, setAttempt] = useState(0);
    const [busy, setBusy] = useState(false);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let stop: (() => void) | undefined;
        const unsubscribe = onAuthStateChanged(auth, current => {
            stop?.();
            queryClient.clear();
            setAccess('checking');
            setUser(current);
            if (!current) return;
            stop = onSnapshot(doc(db, 'cloud_backups', BACKUP_ID), { includeMetadataChanges: true },
                snapshot => {
                    if (auth.currentUser !== current || snapshot.metadata.fromCache || snapshot.metadata.hasPendingWrites) return;
                    const allowed = ownsBackup(current.uid, current.emailVerified, snapshot.data()?.ownerUid);
                    if (!allowed) queryClient.clear();
                    setAccess(allowed ? 'allowed' : 'unlinked');
                },
                error => {
                    if (auth.currentUser !== current) return;
                    queryClient.clear();
                    setAccess(error.code === 'permission-denied' ? 'unlinked' : 'error');
                });
        });
        return () => {
            unsubscribe();
            stop?.();
        };
    }, [attempt]);

    useEffect(() => {
        if (!user || access !== 'checking') return;
        const timeout = setTimeout(() => setAccess('error'), 15000);
        return () => clearTimeout(timeout);
    }, [user, access]);

    async function authenticate() {
        setBusy(true);
        setFailed(false);
        try {
            if (user) await signOutGoogle();
            else await signInGoogle();
        } catch {
            setFailed(true);
        } finally {
            setBusy(false);
        }
    }

    if (user && access === 'allowed') return <>{children}</>;
    const checking = user === undefined || (user && access === 'checking');
    return (
        <ScrollView style={{ backgroundColor: theme.background }}
            contentContainerClassName="grow justify-center gap-4 px-6 py-16">
            <Text className="text-3xl font-bold" style={{ color: theme.text }}>Cap Money</Text>
            {checking && <ActivityIndicator color={theme.primary} />}
            {user && <>
                <Text selectable style={{ color: theme.text }}>{user.email}</Text>
                {access !== 'checking' && <>
                    <Text style={{ color: theme.textMuted }}>{access === 'unlinked'
                        ? t('Backup access not confirmed. Ask the project administrator to verify your Firebase UID.')
                        : t('Could not verify backup access. Check your connection.')}</Text>
                    <Text selectable style={{ color: theme.text }}>UID: {user.uid}</Text>
                    <Button title={t('Try again')} onPress={() => setAttempt(value => value + 1)} />
                </>}
            </>}
            {failed && <Text accessibilityRole="alert" style={{ color: theme.danger }}>
                {t('Google authentication failed. Check your connection and app configuration.')}
            </Text>}
            {user !== undefined && <Button variant="secondary" title={user ? t('Sign out') : t('Continue with Google')}
                loading={busy} disabled={busy} onPress={authenticate} />}
        </ScrollView>
    );
}
