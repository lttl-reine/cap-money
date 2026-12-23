import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Message } from '@/messages';
import { useLanguage } from '@/language';
import { AppIcon, IconName } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { Tabs } from 'expo-router';

type TabItem = {
    name: string;
    title: Message;
    icon: IconName;
};

const TAB_ITEMS: TabItem[] = [
    { name: 'calendar', title: 'Transactions', icon: 'wallet' },
    { name: 'statistic', title: 'Statistics', icon: 'chartPie' },
    { name: 'account', title: 'Accounts', icon: 'bank' },
    { name: 'budget', title: 'Budgets', icon: 'creditCard' },
    { name: 'profile', title: 'Settings', icon: 'user' }
];

export default function TabLayout() {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: theme.primary,
                tabBarInactiveTintColor: theme.textMuted,
                tabBarStyle: {
                    backgroundColor: theme.surface,
                    borderTopColor: theme.surfaceStrong,
                    height: 65 + insets.bottom,
                    paddingTop: 8,
                    paddingBottom: 8 + insets.bottom,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '500',
                },
            }}
        >
            {TAB_ITEMS.map((item) => (
                <Tabs.Screen
                    key={item.name}
                    name={item.name}
                    options={{
                        title: t(item.title),
                        tabBarIcon: ({ focused, size }) => (
                            <AppIcon
                                name={item.icon}
                                color={focused ? theme.primary : theme.textMuted}
                                size={size}
                            />
                        ),
                    }}
                />
            ))}
        </Tabs>
    );
}