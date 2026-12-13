import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTheme } from '@/theme/theme-provider';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function SignUpScreen() {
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
                Sign Up
            </Text>

            {/* Input section */}
            <View className='mt-10 mx-5 gap-2'>
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-sm font-semibold'>
                    Username
                </Text>

                <Input label="Username" leftIcon='user' />
            </View>
            <View className='mt-5 mx-5 gap-2'>
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-sm font-semibold'>
                    Email
                </Text>

                <Input label="Email" leftIcon='at' />
            </View>
            <View className='mt-5 mx-5 gap-2'>
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-sm font-semibold'>
                    Password
                </Text>
                <Input label="Password" leftIcon='lock' rightIcon='eyeSlash' secureTextEntry={true} />
            </View>

            {/* Button section */}
            <View className='mt-5 mx-5 gap-2'>
                <Button title="Sign up" variant='primary' />
            </View>

            <View className='flex flex-row justify-center items-center mt-5 gap-1'>
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-sm font-semibold'>
                    Already have an account?
                </Text>
                <Pressable onPress={() => router.push('/login')}>
                    <Text
                        style={{
                            color: theme.primary
                        }}
                        className='text-sm font-semibold'>
                        Login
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
                <Button title='Login with Google' variant='secondary' brandIcon='google' />
                <Button title='Login with X' variant='secondary' brandIcon='x' brandIconColor={theme.text} />
            </View>

        </View>
    );
}