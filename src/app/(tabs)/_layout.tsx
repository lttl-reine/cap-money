import { AppIcon, IconName } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { Tabs } from 'expo-router';

type TabItem = {
    name: string;
    title: string;
    icon: IconName;
};

const TAB_ITEMS: TabItem[] = [
    { name: 'calendar', title: 'Giao dịch', icon: 'wallet' },
    { name: 'statistic', title: 'Thống kê', icon: 'chartPie' },
    { name: 'account', title: 'Tài khoản', icon: 'bank' },
    { name: 'budget', title: 'Ngân sách', icon: 'creditCard' },
    { name: 'profile', title: 'Cài đặt', icon: 'user' }
];

export default function TabLayout() {
    const { theme } = useTheme();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: theme.primary,
                tabBarInactiveTintColor: theme.textMuted,
                tabBarStyle: {
                    backgroundColor: theme.surface,
                    borderTopColor: theme.surfaceStrong,
                    height: 65,
                    paddingTop: 8,
                    paddingBottom: 8,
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
                        title: item.title,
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