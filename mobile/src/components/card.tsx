import { ReactNode } from 'react';
import { Image, Text, View } from 'react-native';

type Props = {
    title: string;
    description: string;
    image?: string;
    author?: string;
    edited?: boolean;
    actions?: ReactNode;
}

export default function Card({ title, description, image, author, edited, actions }: Props) {
    const name = author || 'Unknown'

    return (
        <View className='overflow-hidden rounded-2xl bg-white'>
            <View className='flex-row items-center p-3'>
                <View className='mr-2 h-9 w-9 items-center justify-center rounded-full bg-[#e60023]'>
                    <Text className='font-bold text-white'>{name[0].toUpperCase()}</Text>
                </View>
                <Text className='flex-1 font-bold'>{name}</Text>
                {actions}
            </View>
            {image && (
                <Image source={{ uri: image }} className='h-56 w-full bg-gray-200' resizeMode='cover' />
            )}
            <View className='gap-1 p-3'>
                <Text className='text-lg font-bold'>{title}</Text>
                <Text className='text-gray-700'>{description}</Text>
                {edited && <Text className='text-xs text-gray-400'>(edited)</Text>}
            </View>
        </View>
    )
}
