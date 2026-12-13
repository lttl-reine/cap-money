import { useColorScheme } from 'nativewind';
import { createContext, ReactNode, useContext } from 'react';

import { colors, ThemeColors } from './colors';

type ThemeContextType = {
    theme: ThemeColors;
    colorScheme: 'light' | 'dark';
    setColorScheme: (scheme: 'light' | 'dark' | 'system') => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const { colorScheme, setColorScheme } = useColorScheme();

    const currentTheme = colorScheme === 'dark' ? 'dark' : 'light';

    return (
        <ThemeContext.Provider
            value={{
                theme: colors[currentTheme],
                colorScheme: currentTheme,
                setColorScheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }

    return context;
}