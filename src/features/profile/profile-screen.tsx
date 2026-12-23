
import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { router } from 'expo-router';
import { Avatar } from '@/components/ui/avatar';
import { useAvatar, useChangeAvatar } from './use-avatar';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { ProfileItem } from './components/profile-item';

// Section component
type ProfileSectionProps = {
    title: string;
    children: React.ReactNode;
};

function ProfileSection({ title, children }: ProfileSectionProps) {
    const { theme } = useTheme();

    return (
        <View className="gap-2">
            <Text
                className="text-xs font-medium uppercase ml-2"
                style={{ color: theme.textMuted }}
            >
                {title}
            </Text>

            <View
                className="rounded-2xl overflow-hidden"
                style={{ backgroundColor: theme.surface }}
            >
                {children}
            </View>
        </View>
    );
}

export default function ProfileScreen() {
    const { theme } = useTheme();

    const { data: avatar } = useAvatar();
    const change = useChangeAvatar();

    const handleItemPress = (key: string) => {

        // TODO: Navigate to the corresponding screen
    };

    return (
        <ScrollView
            className="flex-1"
            style={{ backgroundColor: theme.background }}
            contentContainerClassName="px-4 pt-4 pb-8 gap-5"
            showsVerticalScrollIndicator={false}
        >
            {/* Profile Header */}
            <View
                className="rounded-3xl p-5 items-center gap-3"
                style={{ backgroundColor: theme.surface }}
            >
                {/* Avatar */}
                <Pressable className="relative" accessibilityRole="button" accessibilityLabel="Change profile photo"
                    disabled={change.isPending} onPress={() => change.mutate()}>
                    <View
                        className="w-28 h-28 rounded-full items-center justify-center border-4"
                        style={{
                            borderColor: theme.primary,
                            backgroundColor: theme.primarySoft,
                        }}
                    >
                        {avatar ? <Avatar uri={avatar} size={104} /> :
                            <AppIcon name="user" size={48} color={theme.primary} />}
                    </View>
                    <View className="absolute bottom-0 right-0 w-8 h-8 rounded-full items-center justify-center"
                        style={{ backgroundColor: theme.primary }}>
                        {change.isPending ? <ActivityIndicator size="small" color={theme.primaryForeground} /> :
                            <AppIcon name="pencil" size={15} color={theme.primaryForeground} />}
                    </View>
                </Pressable>
                {change.isError && (
                    <Text accessibilityRole="alert" style={{ color: theme.danger }}>
                        Could not save your photo. Tap the avatar to try again.
                    </Text>
                )}

                {/* Name */}
                <Text
                    className="text-xl font-bold"
                    style={{ color: theme.text }}
                >
                    Linh
                </Text>

                {/* Member and share */}
                <View className="flex-row items-center justify-center gap-3">
                    <View className="flex-row items-center gap-1">
                        <AppIcon
                            name="calendar"
                            size={13}
                            color={theme.textMuted}
                        />
                        <Text
                            className="text-xs"
                            style={{ color: theme.textMuted }}
                        >
                            Member since Jun 2026
                        </Text>
                    </View>

                    <Pressable
                        onPress={() => handleItemPress('share-profile')}
                        className="flex-row items-center gap-2 px-3 py-2 rounded-full"
                        style={{ backgroundColor: theme.warningSoft }}
                    >
                        <AppIcon
                            name="link"
                            size={13}
                            color={theme.text}
                        />
                        <Text
                            className="text-xs font-semibold"
                            style={{ color: theme.text }}
                        >
                            Share Profile
                        </Text>
                    </Pressable>
                </View>

                {/* Divider */}
                <View
                    className="w-full h-px my-2"
                    style={{ backgroundColor: theme.border }}
                />

                {/* Statistics */}
                <View className="flex-row w-full">
                    <View className="flex-1 items-center gap-1">
                        <Text
                            className="font-bold text-sm"
                            style={{ color: theme.text }}
                        >
                            56
                        </Text>
                        <Text
                            className="text-xs"
                            style={{ color: theme.textMuted }}
                        >
                            Transactions
                        </Text>
                    </View>

                    <View className="flex-1 items-center gap-1">
                        <Text
                            className="font-bold text-sm"
                            style={{ color: theme.success }}
                        >
                            20.655.000đ
                        </Text>
                        <Text
                            className="text-xs"
                            style={{ color: theme.textMuted }}
                        >
                            Total Income
                        </Text>
                    </View>

                    <View className="flex-1 items-center gap-1">
                        <Text
                            className="font-bold text-sm"
                            style={{ color: theme.danger }}
                        >
                            7.819.585đ
                        </Text>
                        <Text
                            className="text-xs"
                            style={{ color: theme.textMuted }}
                        >
                            Total Expense
                        </Text>
                    </View>
                </View>
            </View>

            {/* Upgrade Pro */}
            <Pressable
                onPress={() => handleItemPress('upgrade-pro')}
                className="flex-row items-center justify-between rounded-2xl px-4 py-4"
                style={{ backgroundColor: theme.warning }}
            >
                <View className="flex-row items-center gap-3">
                    <AppIcon
                        name="award"
                        size={22}
                        color={theme.text}
                    />
                    <Text
                        className="font-bold"
                        style={{ color: theme.text }}
                    >
                        Upgrade to Pro
                    </Text>
                </View>

                <AppIcon
                    name="chevRight"
                    color={theme.text}
                    size={20}
                />
            </Pressable>

            {/* Account & Backup */}
            {/* check icon */}
            <ProfileSection title="Account & Backup">
                <ProfileItem
                    title="Continue with Google"
                    icon="chartPie"
                    iconColor="#FFFFFF"
                    iconBackground="#4285F4"
                    onPress={() => handleItemPress('google')}
                />
            </ProfileSection>

            {/* Friends & Sharing */}
            <ProfileSection title="Friends & Sharing">
                <ProfileItem
                    title="Friends"
                    icon="users"
                    iconColor="#FFFFFF"
                    iconBackground="#4285F4"
                    onPress={() => handleItemPress('friends')}
                />

                <ProfileItem
                    title="Share App"
                    icon="share"
                    iconColor="#FFFFFF"
                    iconBackground="#14B8A6"
                    onPress={() => handleItemPress('share-app')}
                />
            </ProfileSection>

            {/* Manage */}
            <ProfileSection title="Manage">
                <ProfileItem
                    title="Recurring Transactions"
                    icon="repeat"
                    iconColor="#FFFFFF"
                    iconBackground="#6366F1"
                    onPress={() => handleItemPress('recurring')}
                />

                <ProfileItem
                    title="Manage Categories"
                    icon="shapes"
                    iconColor="#FFFFFF"
                    iconBackground="#F97316"
                    onPress={() => router.push('/categories')}
                />

                <ProfileItem
                    title="Settings"
                    icon="setting"
                    iconColor="#FFFFFF"
                    iconBackground="#64748B"
                    onPress={() => handleItemPress('settings')}
                />
            </ProfileSection>

            {/* Preferences */}
            <ProfileSection title="Preferences">
                <ProfileItem
                    title="Language"
                    icon="globe"
                    iconColor="#FFFFFF"
                    iconBackground="#06B6D4"
                    value="English"
                    onPress={() => handleItemPress('language')}
                />

                <ProfileItem
                    title="Theme"
                    icon="sun"
                    iconColor="#FFFFFF"
                    iconBackground="#F59E0B"
                    value="System"
                    onPress={() => handleItemPress('theme')}
                />

                <ProfileItem
                    title="Color theme"
                    icon="palette"
                    iconColor="#FFFFFF"
                    iconBackground="#EC4899"
                    value="Blue"
                    onPress={() => handleItemPress('color-theme')}
                />

                <ProfileItem
                    title="Currency"
                    icon="dollarSign"
                    iconColor="#FFFFFF"
                    iconBackground="#22C55E"
                    value="🇻🇳 VND"
                    onPress={() => handleItemPress('currency')}
                />
            </ProfileSection>

            {/* Support */}
            <ProfileSection title="Support">
                <ProfileItem
                    title="How to use CapMoney"
                    icon="helpCircle"
                    iconColor="#FFFFFF"
                    iconBackground="#8B5CF6"
                    onPress={() => handleItemPress('guide')}
                />

                <ProfileItem
                    title="Rate App"
                    icon="star"
                    iconColor="#FFFFFF"
                    iconBackground="#F59E0B"
                    onPress={() => handleItemPress('rate')}
                />

                <ProfileItem
                    title="Feedback"
                    icon="mail"
                    iconColor="#FFFFFF"
                    iconBackground="#3B82F6"
                    onPress={() => handleItemPress('feedback')}
                />
            </ProfileSection>

            {/* Data */}
            <ProfileSection title="Data">
                <ProfileItem
                    title="Reset all data"
                    icon="trash"
                    iconColor="#FFFFFF"
                    iconBackground="#EF4444"
                    danger
                    onPress={() => handleItemPress('reset-data')}
                />
            </ProfileSection>

            {/* Footer */}
            <View className="items-center gap-1 py-2">
                <Text
                    className="text-sm font-semibold"
                    style={{ color: theme.textMuted }}
                >
                    CapMoney
                </Text>

                <Text
                    className="text-xs"
                    style={{ color: theme.textMuted }}
                >
                    Version 1.0.0 (Function)
                </Text>
            </View>
        </ScrollView>
    );
}
