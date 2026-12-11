import { Image, Text, View } from 'react-native';

type Props = {
    title: string;
    description: string;
    image?: string;
}

export default function Card({ title, description, image }: Props) {
    return (
        <View className='overflow-hidden rounded-2xl bg-white'>
            {image && (
                <Image source={{ uri: image }} className='h-56 w-full bg-gray-200' resizeMode='cover' />
            )}
            <View className='gap-1 p-3'>
                <Text className='text-lg font-bold'>{title}</Text>
                <Text className='text-gray-700'>{description}</Text>
            </View>
        </View>
    )
}
