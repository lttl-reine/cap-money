import { BackupGate } from '@/features/auth/backup-gate';
import { LanguageProvider } from '@/language';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/query/query-client';
import { ThemeProvider } from '@/theme/theme-provider';
import { isDevice } from 'expo-device';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { LogBox, Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import '../global.css';

void SplashScreen.preventAutoHideAsync();

// Keep developer overlays on emulators while testing on physical phones.
if (__DEV__ && Platform.OS !== 'web' && isDevice) {
  LogBox.ignoreAllLogs();
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <ThemeProvider>
            <BackupGate>
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(auth)" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="categories" />
                <Stack.Screen name="statistic/[id]" />
                <Stack.Screen name="transaction" />
              </Stack>
            </BackupGate>
          </ThemeProvider>
        </LanguageProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}