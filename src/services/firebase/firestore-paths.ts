import { collection } from "firebase/firestore";
import { db } from "./config";

export const getBackupCollection = (
    backupId: string,
    collectionName: string,
) => {
    return collection(
        db,
        'cloud_backups',
        backupId,
        collectionName,
    );
};