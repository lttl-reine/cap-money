import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Alert } from 'react-native';
import { translator, type Language } from './messages';

const storageKey = 'settings:language';
const LanguageContext = createContext<{
    language: Language;
    locale: 'vi-VN' | 'en-GB';
    t: ReturnType<typeof translator>;
    selectLanguage: (next: Language) => Promise<void>;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language | null>(null);
    useEffect(() => {
        AsyncStorage.getItem(storageKey)
            .then(value => setLanguage(value === 'en' ? 'en' : 'vi'))
            .catch(() => setLanguage('vi'));
    }, []);
    if (!language) return null;
    const t = translator(language);
    async function select(next: Language) {
        try {
            await AsyncStorage.setItem(storageKey, next);
            setLanguage(next);
        } catch {
            Alert.alert(t('Could not save language.'));
        }
    }

    return (
        <LanguageContext.Provider value={{ language, locale: language === 'vi' ? 'vi-VN' : 'en-GB', t, selectLanguage: select }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const value = useContext(LanguageContext);
    if (!value) throw new Error('LanguageProvider missing');
    return value;
}
