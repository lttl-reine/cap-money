export const photoPrefix = 'supabase://';

export function photoFolder(uid: string, backup: string, id: string) {
    if (![uid, backup, id].every(part => /^[a-zA-Z0-9_-]+$/.test(part))) {
        throw new Error('Invalid photo folder');
    }
    return [uid, backup, id].join('/') + '/';
}

export function ownedObject(path: string, uid: string, backup: string, id: string) {
    const folder = photoFolder(uid, backup, id);
    const prefix = photoPrefix + folder;
    const filename = path.slice(prefix.length);
    if (!path.startsWith(prefix) || !/^[a-zA-Z0-9_-]+\.jpg$/.test(filename)) {
        throw new Error('Invalid transaction photo path');
    }
    return folder + filename;
}
