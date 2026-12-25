export const avatarPrefix = 'data:image/jpeg;base64,';

// Keep the same encoded size limit as firestore.rules.
export function isAvatarData(value: unknown): value is string {
    return typeof value === 'string' && value.length <= 512 * 1024 &&
        value.startsWith(avatarPrefix + '/9j/') &&
        /^[A-Za-z0-9+/]+={0,2}$/.test(value.slice(avatarPrefix.length));
}
