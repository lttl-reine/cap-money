const backupId = process.env.EXPO_PUBLIC_BACKUP_ID;

if (!backupId) {
    throw new Error('EXPO_PUBLIC_BACKUP_ID is not configured');
}

export const BACKUP_ID = backupId;