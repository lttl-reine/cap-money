export function ownsBackup(uid: string, verified: boolean, ownerUid: unknown) {
    return verified && uid.length > 0 && ownerUid === uid;
}
