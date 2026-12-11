import axios from '@/api/axios'
import Button from '@/src/components/button'
import ScreenBackground from '@/src/components/screen-background'
import { useTheme } from '@/contexts/theme-context'
import { useAuth } from '@/contexts/auth-context'
import { confirmAction, isEdited, notify, Post, storageUrl } from '@/src/lib/utils'
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router'
import { useCallback, useState } from 'react'
import { ActivityIndicator, Image, ScrollView, Text, View } from 'react-native'

export default function PostById() {
    const { id } = useLocalSearchParams()
    const { user } = useAuth()
    const { isDark } = useTheme()
    const [post, setPost] = useState<Post>()
    const [loading, setLoading] = useState(false)
    const [deleting, setDeleting] = useState(false)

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

    // Runs each time this screen is shown, so it refreshes after an edit
    useFocusEffect(useCallback(() => {
        getPostById()
    }, []))

    const handleDelete = () =>
        confirmAction('Delete post', 'Are you sure you want to delete this post?', async () => {
            setDeleting(true)
            try {
                await axios.delete(`/post/${id}`)
                // After OK, go to Home. Home reloads its list when it comes into view.
                notify('Success', 'Post deleted successfully.', () => router.navigate('/home'))
            } catch (e: any) {
                notify('Error', e.response?.data?.message ?? 'Could not delete the post.')
            } finally {
                setDeleting(false)
            }
        })

    if (loading && !post) {
        return (
            <View className='flex-1 items-center justify-center'>
                <ActivityIndicator size='large' />
            </View>
        )
    }

    if (!post) {
        return <Text className='mt-10 text-center text-gray-500'>Post not found.</Text>
    }

    const mine = post.user_id === user?.id // only the author can edit or delete
    const author = post.user?.name || 'Unknown'

    return (
        <ScreenBackground><ScrollView style={{ backgroundColor: 'transparent' }} contentContainerStyle={{ padding: 24, gap: 12, width: '100%', maxWidth: 760, alignSelf: 'center' }}>
            {!!post.image && (
                <Image source={{ uri: storageUrl(post.image) }} className='h-72 w-full rounded-xl bg-gray-200' resizeMode='cover' />
            )}
            <View className='flex-row items-center'>
                <View className='mr-2 h-9 w-9 items-center justify-center rounded-full bg-[#7657E8]'>
                    <Text className='font-bold text-white'>{author[0].toUpperCase()}</Text>
                </View>
                <Text className={`font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{author}</Text>
            </View>
            <Text className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{post.title}</Text>
            <Text className={`text-base ${isDark ? 'text-zinc-300' : 'text-gray-700'}`}>{post.description}</Text>
            {isEdited(post) && <Text className='text-xs text-gray-400'>(edited)</Text>}

            {mine && (
            <View className='mt-4 flex-row gap-3'>
                <View style={{ flex: 1 }}><Button
                    label='Edit Post'
                    onPress={() => router.push({ pathname: '/posts/edit/[id]', params: { id: String(id) } })}
                /></View>
                <View style={{ flex: 1 }}><Button
                    label={deleting ? 'Deleting...' : 'Delete Post'}
                    variant='outline'
                    onPress={handleDelete}
                    disabled={deleting}
                /></View>
            </View>
            )}
        </ScrollView></ScreenBackground>
    )
}
