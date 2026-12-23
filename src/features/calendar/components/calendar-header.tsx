import { useAvatar } from "@/features/profile/use-avatar";
import { Avatar } from "@/components/ui/avatar";
import { useTheme } from "@/theme/theme-provider";
import { Text, View } from "react-native";


const CalendarHeader = () => {
    const { data: avatar } = useAvatar();
    const now = new Date();
    const hours = now.getHours();
    const { theme } = useTheme()
    return (
        < View className='flex-row justify-between items-center mx-4 mt-20' >
            <View>
                <Text style={{
                    color: theme.textMuted
                }}
                    className='text-sm font-semibold'>
                    Chào {hours < 12 ? 'Buổi Sáng' : hours < 18 ? 'Buổi Chiều' : 'Buổi Tối'}</Text>
                <Text style={{
                    color: theme.text
                }}
                    className='text-2xl font-semibold'>
                    Linh Lê</Text>
            </View>
            <Avatar uri={avatar} />
        </View >
    );
}

export default CalendarHeader