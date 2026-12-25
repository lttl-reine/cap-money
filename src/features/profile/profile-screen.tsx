import { auth } from '@/services/firebase/config';
import { signOutGoogle } from '@/features/auth/google';
import { useState } from 'react';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { useLanguage } from '@/language';

import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { router } from 'expo-router';
import { Avatar } from '@/components/ui/avatar';
import { useAvatar, useChangeAvatar } from './use-avatar';
import { Alert, ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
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
    const { t, language, selectLanguage } = useLanguage();
    const [showLanguages, setShowLanguages] = useState(false);
    const { theme } = useTheme();

    const { data: avatar, isError: avatarError, refetch } = useAvatar();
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
                <Pressable className="relative" accessibilityRole="button" accessibilityLabel={t("Change profile photo")}
                    disabled={change.isPending} onPress={() => change.mutate()}>
                    <View
                        className="w-28 h-28 rounded-full items-center justify-center border-4"
                        style={{
                            borderColor: theme.primary,
                            backgroundColor: theme.primarySoft,
                        }}
                    >
                        {avatar ? <Avatar uri={avatar.uri} size={104} /> :
                            <AppIcon name="user" size={48} color={theme.primary} />}
                    </View>
                    <View className="absolute bottom-0 right-0 w-8 h-8 rounded-full items-center justify-center"
                        style={{ backgroundColor: theme.primary }}>
                        {change.isPending ? <ActivityIndicator size="small" color={theme.primaryForeground} /> :
                            <AppIcon name="pencil" size={15} color={theme.primaryForeground} />}
                    </View>
                </Pressable>
                {avatarError && (
                    <Pressable accessibilityRole="button" className="py-3" onPress={() => void refetch()}>
                        <Text style={{ color: theme.danger }}>{t('Could not load photo. Tap to retry.')}</Text>
                    </Pressable>
                )}
                {avatar?.local && (
                    <Pressable accessibilityRole="button" disabled={change.isPending}
                        className="py-3 px-4" onPress={() => change.mutate(avatar.uri)}>
                        <Text style={{ color: theme.primary }}>{t('Sync this photo')}</Text>
                    </Pressable>
                )}
                {change.isError && (
                    <Text accessibilityRole="alert" style={{ color: theme.danger }}>
                        {t("Could not save your photo. Tap the avatar to try again.")}
                    </Text>
                )}

                {/* Name */}
                <Text
                    className="text-xl font-bold"
                    style={{ color: theme.text }}
                >
                    {auth.currentUser?.displayName || auth.currentUser?.email}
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
                            {t("Member since Jun 2026")}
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
                            {t("Share Profile")}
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
                            {t("Transactions")}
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
                            {t("Total Income")}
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
                            {t("Total Expense")}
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
                        {t("Upgrade to Pro")}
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
            <ProfileSection title={t("Account & Backup")}>
                <ProfileItem
                    title={t("Sign out")}
                    icon="chartPie"
                    iconColor="#FFFFFF"
                    iconBackground="#4285F4"
                    onPress={() => void signOutGoogle().catch(() => Alert.alert(t('Google authentication failed. Check your connection and app configuration.')))}
                />
            </ProfileSection>

            {/* Friends & Sharing */}
            <ProfileSection title={t("Friends & Sharing")}>
                <ProfileItem
                    title={t("Friends")}
                    icon="users"
                    iconColor="#FFFFFF"
                    iconBackground="#4285F4"
                    onPress={() => handleItemPress('friends')}
                />

                <ProfileItem
                    title={t("Share App")}
                    icon="share"
                    iconColor="#FFFFFF"
                    iconBackground="#14B8A6"
                    onPress={() => handleItemPress('share-app')}
                />
            </ProfileSection>

            {/* Manage */}
            <ProfileSection title={t("Manage")}>
                <ProfileItem
                    title={t("Recurring Transactions")}
                    icon="repeat"
                    iconColor="#FFFFFF"
                    iconBackground="#6366F1"
                    onPress={() => handleItemPress('recurring')}
                />

                <ProfileItem
                    title={t("Manage Categories")}
                    icon="shapes"
                    iconColor="#FFFFFF"
                    iconBackground="#F97316"
                    onPress={() => router.push('/categories')}
                />

                <ProfileItem
                    title={t("Settings")}
                    icon="setting"
                    iconColor="#FFFFFF"
                    iconBackground="#64748B"
                    onPress={() => handleItemPress('settings')}
                />
            </ProfileSection>

            {/* Preferences */}
            <ProfileSection title={t("Preferences")}>
                <ProfileItem
                    title={t("Language")}
                    icon="globe"
                    iconColor="#FFFFFF"
                    iconBackground="#06B6D4"
                    value={language === "en" ? "English" : "Tiếng Việt"}
                    onPress={() => setShowLanguages(open => !open)}
                />
                {showLanguages && (
                    <View className="px-3 pb-3">
                        <SegmentedControl
                            fullWidth
                            options={[{ label: 'English', value: 'en' }, { label: 'Tiếng Việt', value: 'vi' }] as const}
                            value={language}
                            onChange={next => {
                                setShowLanguages(false);
                                void selectLanguage(next);
                            }}
                        />
                    </View>
                )}

                <ProfileItem
                    title={t("Theme")}
                    icon="sun"
                    iconColor="#FFFFFF"
                    iconBackground="#F59E0B"
                    value={t("System")}
                    onPress={() => handleItemPress('theme')}
                />

                <ProfileItem
                    title={t("Color theme")}
                    icon="palette"
                    iconColor="#FFFFFF"
                    iconBackground="#EC4899"
                    value={t("Blue")}
                    onPress={() => handleItemPress('color-theme')}
                />

                <ProfileItem
                    title={t("Currency")}
                    icon="dollarSign"
                    iconColor="#FFFFFF"
                    iconBackground="#22C55E"
                    value="🇻🇳 VND"
                    onPress={() => handleItemPress('currency')}
                />
            </ProfileSection>

            {/* Support */}
            <ProfileSection title={t("Support")}>
                <ProfileItem
                    title={t("How to use CapMoney")}
                    icon="helpCircle"
                    iconColor="#FFFFFF"
                    iconBackground="#8B5CF6"
                    onPress={() => handleItemPress('guide')}
                />

                <ProfileItem
                    title={t("Rate App")}
                    icon="star"
                    iconColor="#FFFFFF"
                    iconBackground="#F59E0B"
                    onPress={() => handleItemPress('rate')}
                />

                <ProfileItem
                    title={t("Feedback")}
                    icon="mail"
                    iconColor="#FFFFFF"
                    iconBackground="#3B82F6"
                    onPress={() => handleItemPress('feedback')}
                />
            </ProfileSection>

            {/* Data */}
            <ProfileSection title={t("Data")}>
                <ProfileItem
                    title={t("Reset all data")}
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
                    {t("Version 1.0.0 (Function)")}
                </Text>
            </View>
        </ScrollView>
    );
}
