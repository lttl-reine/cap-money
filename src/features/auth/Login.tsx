import { useLanguage } from '@/language';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { useTheme } from '@/theme/theme-provider';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function LoginScreen() {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const router = useRouter();
    return (
        <View
            style={{
                backgroundColor: theme.background
            }}
            className="w-full flex-1"
        >
            <Text
                style={{
                    color: theme.text
                }}
                className='text-3xl font-bold text-center mt-20'>
                {t("Log in")}
            </Text>
            <View className='mt-10 mx-5 gap-2'>
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-sm font-semibold'>
                    {t("Username")}
                </Text>

                <Input label="Email" leftIcon='mail' />
            </View>
            <View className='mt-5 mx-5 gap-2'>
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-sm font-semibold'>
                    {t("Password")}
                </Text>
                <Input label={t("Password")} leftIcon='lock' rightIcon='eyeSlash' secureTextEntry={true} />
            </View>
            <View className='flex flex-row justify-between mt-5 mx-5'>
                <View className='flex flex-row gap-2 items-center'>
                    <Checkbox></Checkbox>
                    <Text
                        style={{
                            color: theme.text
                        }}
                        className='text-sm font-semibold'>
                        {t("Remember me")}
                    </Text>
                </View>
                <Text
                    style={{
                        color: theme.primary
                    }}
                    className='text-sm font-semibold'>
                    {t("Forgot Password?")}
                </Text>
            </View>
            <View className='mt-5 mx-5 gap-2'>
                <Button title={t("Sign in")} variant='primary' />
            </View>
            <View className='flex flex-row justify-center items-center mt-5 gap-1'>
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-sm font-semibold'>
                    {t("Don't have an account?")}
                </Text>
                <Pressable onPress={() => router.push('/signup')}>
                    <Text
                        style={{
                            color: theme.primary
                        }}
                        className='text-sm font-semibold'>
                        {t("Sign up")}
                    </Text>
                </Pressable>
            </View>

            <View
                style={{
                    height: 1,
                    width: 'auto',
                    backgroundColor: theme.backgroundHigh,
                    marginTop: 20,
                    marginHorizontal: 20,
                }}
            />

            <View className='mt-5 mx-5 gap-2'>
                <Button title={t("Login with Google")} variant='secondary' brandIcon='google' />
                <Button title={t("Login with X")} variant='secondary' brandIcon='x' brandIconColor={theme.text} />
            </View>
        </View>
    );
}