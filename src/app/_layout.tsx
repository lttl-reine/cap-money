import { ThemeProvider } from '@/theme/theme-provider';
import { Stack } from 'expo-router';
import '../global.css';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="statistic/[id]" />
        <Stack.Screen name="categories/index" />
        <Stack.Screen name="categories/create" />
      </Stack>
    </ThemeProvider>
  );
}