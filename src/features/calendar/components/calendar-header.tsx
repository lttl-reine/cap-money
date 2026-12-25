import { auth } from '@/services/firebase/config';
import { useLanguage } from '@/language';
import { useAvatar } from "@/features/profile/use-avatar";
import { Avatar } from "@/components/ui/avatar";
import { useTheme } from "@/theme/theme-provider";
import { Text, View } from "react-native";


const CalendarHeader = () => {
    const { data: avatar } = useAvatar();
    const now = new Date();
    const hours = now.getHours();
    const { t } = useLanguage();
    const { theme } = useTheme()
    return (
        < View className='flex-row justify-between items-center mx-4 mt-20' >
            <View>
                <Text style={{
                    color: theme.textMuted
                }}
                    className='text-sm font-semibold'>
                    {t(hours < 12 ? 'Good morning' : hours < 18 ? 'Good afternoon' : 'Good evening')}</Text>
                <Text style={{
                    color: theme.text
                }}
                    className='text-2xl font-semibold'>
                    {auth.currentUser?.displayName || auth.currentUser?.email}</Text>
            </View>
            <Avatar uri={avatar?.uri} />
        </View >
    );
}

export default CalendarHeader