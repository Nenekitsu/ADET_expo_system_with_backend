import axios from '@/api/axios'
import Button from '@/src/components/button'
import Input from '@/src/components/input'
import ScreenBackground from '@/src/components/screen-background'
import { appendImage, notify, storageUrl } from '@/src/lib/utils'
import * as ImagePicker from 'expo-image-picker'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Image, ScrollView, Text, View } from 'react-native'

export default function EditPost() {
    const { id } = useLocalSearchParams()

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [currentImage, setCurrentImage] = useState<string | null>(null) // image already on the server
    const [newImage, setNewImage] = useState<string | null>(null)         // image picked now (optional)
    const [error, setError] = useState<any>('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    // Load the current post information into the form
    useEffect(() => {
        const loadPost = async () => {
            try {
                const { data } = await axios.get(`/post/${id}`)
                setTitle(data.post.title)
                setDescription(data.post.description)
                setCurrentImage(data.post.image)
            } catch (e) {
                setMessage('Could not load the post.')
            } finally {
                setLoading(false)
            }
        }
        loadPost()
    }, [id])

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 0.8,
        })
        if (!result.canceled) {
            setNewImage(result.assets[0].uri)
        }
    }

    const handleUpdate = async () => {
        setSaving(true)
        setError('')
        setMessage('')
        try {
            const formData = new FormData()
            // POST with _method=PUT: Laravel treats it as the PUT /api/post/{id} route.
            // (PHP cannot read file uploads sent as a real PUT request.)
            formData.append('_method', 'PUT')
            formData.append('title', title)
            formData.append('description', description)
            if (newImage) await appendImage(formData, newImage) // no new image = keep the old one

            await axios.post(`/post/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            })

            // Success message, then back to the post details screen
            notify('Success', 'Post updated successfully.', () => {
                if (router.canGoBack()) router.back()
                else router.replace({ pathname: '/posts/[id]', params: { id: String(id) } })
            })
        } catch (e: any) {
            if (e.response?.data?.errors) setError(e.response.data.errors)
            else setMessage(e.response?.data?.message ?? 'Could not update the post. Try again.')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <View className='flex-1 items-center justify-center'>
                <ActivityIndicator size='large' />
            </View>
        )
    }

    const shownImage = newImage ?? storageUrl(currentImage)

    return (
        <ScreenBackground><ScrollView contentContainerStyle={{ padding: 24, gap: 16 }} keyboardShouldPersistTaps='handled'>
            <View>
                <Input label='Title' value={title} onChangeText={setTitle} />
                {error?.title && <Text className='text-red-300'>{error.title[0]}</Text>}
            </View>
            <View>
                <Input label='Description' value={description} onChangeText={setDescription} multiline />
                {error?.description && <Text className='text-red-300'>{error.description[0]}</Text>}
            </View>

            {shownImage && (
                <Image source={{ uri: shownImage }} className='h-52 w-full rounded-xl bg-gray-200' resizeMode='cover' />
            )}
            {error?.image && <Text className='text-red-300'>{error.image[0]}</Text>}
            <Text className='text-gray-500'>
                {newImage ? 'New image selected.' : 'Leave the image as is to keep the current one.'}
            </Text>

            <Button label='Change Image' variant='outline' onPress={pickImage} />
            {newImage && <Button label='Keep Current Image' variant='outline' onPress={() => setNewImage(null)} />}

            {!!message && <Text className='text-center text-red-300'>{message}</Text>}

            <Button label={saving ? 'Saving...' : 'Update Post'} onPress={handleUpdate} disabled={saving} />
        </ScrollView></ScreenBackground>
    )
}
