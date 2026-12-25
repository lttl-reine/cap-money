import { useState, type ReactNode } from 'react';
import { Image, type ImageStyle, type StyleProp } from 'react-native';
import { useTransactionPhoto } from '../hooks/use-transaction-photo';
import type { Transaction } from '../types/transaction.type';

type Props = {
    transaction: Pick<Transaction, 'id' | 'photoPath'>;
    style: StyleProp<ImageStyle>;
    fallback?: ReactNode;
};

export function TransactionPhoto({ transaction, style, fallback = null }: Props) {
    const { uri } = useTransactionPhoto(transaction.id, transaction.photoPath);
    const [failed, setFailed] = useState('');
    if (!uri || failed === uri) return <>{fallback}</>;
    return <Image source={{ uri }} style={style} resizeMode="cover" onError={() => setFailed(uri)} />;
}
