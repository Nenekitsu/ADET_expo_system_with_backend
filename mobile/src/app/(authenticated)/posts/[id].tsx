import axios from '@/api/axios';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Image, Text, View } from 'react-native';

type PostProps = {
    title: string;
    description: string;
    image: string;
}

export default function PostById() {
    const { id } = useLocalSearchParams()
    const [post, setPost] = useState<PostProps>()
    const [loading, setLoading] = useState(false)

    const getPostById = async () => {
        setLoading(true)
        try {
            const { data } = await axios.get(`/post/${id}`)
            setPost(data.post)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useFocusEffect(useCallback(() => {
        getPostById()
    }, []))

    return loading ? (
        <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" />
        </View>
    ) : (
        <View className='flex-1 p-6'>
            <Image source={{ uri: `${process.env.EXPO_PUBLIC_API_URL}/storage/${post?.image}` }} className='h-40' />
            <View className='gap-2 p-2'>
                <Text className='font-bold text-xl'>{post?.title}</Text>
                <Text className='text-sm text-gray-700'>{post?.description}</Text>
            </View>
        </View>
    )
}