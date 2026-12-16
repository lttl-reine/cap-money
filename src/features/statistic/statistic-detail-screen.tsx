import { Badge } from '@/components/ui/badge';
import { IconButton } from '@/components/ui/icon-button';
import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { router } from 'expo-router';
import { Image, ScrollView, Text, View } from 'react-native';
import { TransactionRow } from './components/transaction-row';

type StatisticDetailProp = {
    id: string
}

const StatisticDetailScreen = (
    { id }: StatisticDetailProp
) => {

    const { theme } = useTheme();
    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            className="flex-1"
            contentContainerClassName="px-4 pb-8 pt-12"
        >
            {/* Category name */}
            <IconButton name="chevLeft" size='sm' variant='outline' onPress={() => router.back()} />
            <View className='flex items-center justify-center'>
                <IconButton name="bank" size='lg' variant='primary' />
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-2xl font-bold mt-2'>
                    {id}
                </Text>
            </View>

            {/* Overview */}
            <View
                style={{
                    backgroundColor: theme.surface
                }}
                className='flex rounded-2xl items-center gap-2 p-4 mt-8'>
                <View className='flex-row justify-center gap-2'>
                    <Text
                        style={{
                            color: theme.text
                        }}
                        className='font-bold text-md'>
                        {id}
                    </Text>
                    <Badge label="Customize" />
                </View>

                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-sm'>
                    2 transactions
                </Text>

                <Text
                    style={{
                        color: theme.primary
                    }}
                    className='text-2xl font-bold'>
                    {formatCurrency(1234512)}
                </Text>
            </View>

            {/* detail */}
            <View className="flex-row gap-3">
                {/* Total */}
                <View
                    style={{ backgroundColor: theme.surface }}
                    className="flex-1 basis-0 min-w-0 rounded-2xl items-center gap-2 p-4 mt-8"
                    onLayout={(e) => console.log('total', e.nativeEvent.layout.width, e.nativeEvent.layout.height)}>
                    <AppIcon name="listOrder" color={theme.primary} />

                    <Text style={{ color: theme.text }} className="text-xl font-bold">
                        2
                    </Text>

                    <Text style={{ color: theme.text }} className="text-xs">
                        Total
                    </Text>
                </View>

                {/* Average */}
                <View
                    style={{ backgroundColor: theme.surface }}
                    className="flex-1 basis-0 min-w-0 rounded-2xl items-center gap-2 p-4 mt-8"
                    onLayout={(e) => console.log('total', e.nativeEvent.layout.width, e.nativeEvent.layout.height)}>
                    <AppIcon name="chartNoAxes" color={theme.danger} />

                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        style={{ color: theme.text }}
                        className="text-xl font-bold"
                    >
                        {formatCurrency(1234512)}
                    </Text>

                    <Text style={{ color: theme.text }} className="text-xs">
                        Average
                    </Text>
                </View>

                {/* Photos */}
                <View
                    style={{ backgroundColor: theme.surface }}
                    className="flex-1 basis-0 min-w-0 rounded-2xl items-center gap-2 p-4 mt-8"
                    onLayout={(e) => console.log('total', e.nativeEvent.layout.width, e.nativeEvent.layout.height)}>
                    <AppIcon name="camera" color={theme.error} />

                    <Text style={{ color: theme.text }} className="text-xl font-bold">
                        2
                    </Text>

                    <Text style={{ color: theme.text }} className="text-xs">
                        Photos
                    </Text>
                </View>
            </View>

            {/* images */}
            <View
                style={{
                    backgroundColor: theme.surface
                }}
                className='flex rounded-2xl gap-2 p-4 mt-8'>
                <View className='flex-row gap-2 justify-between mb-2'>
                    <View className='flex-row gap-2 items-center'>
                        <AppIcon name="image" color={theme.primary} />
                        <Text
                            style={{
                                color: theme.text
                            }}
                            className='text-lg font-bold'>
                            Photos
                        </Text>
                    </View>

                    <Text
                        style={{
                            color: theme.primary
                        }}
                        className='text-lg font-bold'>
                        See all
                    </Text>
                </View>
                <View
                    className='flex flex-row gap-4'>
                    {/* image 1 */}
                    <View
                        className='flex items-start'>
                        <View className="w-32 aspect-square rounded-xl overflow-hidden">
                            <Image
                                source={{ uri: 'https://picsum.photos/300' }}
                                className="w-full h-full"
                                resizeMode="cover"
                            />

                        </View>
                        <View
                            className='w-32 items-center mt-2'>
                            <Text
                                style={{
                                    color: theme.text
                                }}
                                className='font-bold text-lg'>
                                {formatCurrency(21312)}
                            </Text>
                            <Text
                                style={{
                                    color: theme.textMuted
                                }}
                                className='font-normal text-sm'>
                                {id}
                            </Text>
                        </View>

                    </View>

                    {/* image 2 */}
                    <View
                        className='flex items-start'>
                        <View className="w-32 aspect-square rounded-xl overflow-hidden">
                            <Image
                                source={{ uri: 'https://picsum.photos/300' }}
                                className="w-full h-full"
                                resizeMode="cover"
                            />

                        </View>
                        <View
                            className='w-32 items-center mt-2'>
                            <Text
                                style={{
                                    color: theme.text
                                }}
                                className='font-bold text-lg'>
                                {formatCurrency(21312)}
                            </Text>
                            <Text
                                style={{
                                    color: theme.textMuted
                                }}
                                className='font-normal text-sm'>
                                {id}
                            </Text>
                        </View>

                    </View>
                </View>
            </View>

            <View className='flex-row items-center gap-2 mt-4'>
                <AppIcon name='receipt' color={theme.primary} />
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-lg font-bold'>
                    All transactions
                </Text>
            </View>

            {/* transaction detail */}
            <TransactionRow name="Bach hoa xanh" icon="wallet" date="15/12/2026" amount={1234512} />
            <TransactionRow name="Bach hoa xanh" icon="wallet" date="15/12/2026" amount={1234512} />
            <TransactionRow name="Bach hoa xanh" icon="wallet" date="15/12/2026" amount={1234512} />
        </ScrollView>
    )
}

export default StatisticDetailScreen