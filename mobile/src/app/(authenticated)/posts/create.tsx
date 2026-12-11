import axios from '@/api/axios'
import Button from '@/src/components/button'
import Input from '@/src/components/input'
import { appendImage } from '@/src/lib/utils'
import * as ImagePicker from 'expo-image-picker'
import { router } from 'expo-router'
import { useState } from 'react'
import { Image, ScrollView, Text, View } from 'react-native'

export default function Create() {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [image, setImage] = useState<string | null>(null)
    const [error, setError] = useState<any>('')
    const [message, setMessage] = useState('')
    const [saving, setSaving] = useState(false)

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 0.7,
        })

        if (!result.canceled) {
            setImage(result.assets[0].uri)
        }
    }

    const handleCreate = async () => {
        setSaving(true)
        setError('')
        setMessage('')
        try {
            const formData = new FormData()
            formData.append('title', title)
            formData.append('description', description)
            if (image) await appendImage(formData, image)

            await axios.post('/post', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            })

            if (router.canGoBack()) router.back()
            else router.replace('/home')
        } catch (e: any) {
            if (e.response?.data?.errors) setError(e.response.data.errors)
            else setMessage('Could not create the post. Check your connection.')
        } finally {
            setSaving(false)
        }
    }

    return (
        <ScrollView className='bg-white' contentContainerStyle={{ padding: 24, gap: 16 }} keyboardShouldPersistTaps='handled'>
            <View>
                <Input label='Title' value={title} onChangeText={setTitle} />
                {error?.title && <Text className='text-[#e60023]'>{error.title[0]}</Text>}
            </View>
            <View>
                <Input label='Description' value={description} onChangeText={setDescription} multiline />
                {error?.description && <Text className='text-[#e60023]'>{error.description[0]}</Text>}
            </View>

            {image && (
                <Image source={{ uri: image }} className='h-52 w-full rounded-xl' resizeMode='cover' />
            )}
            {error?.image && <Text className='text-[#e60023]'>{error.image[0]}</Text>}

            <Button label={image ? 'Change Image' : 'Select Image'} variant='outline' onPress={pickImage} />
            {image && <Button label='Remove Image' variant='outline' onPress={() => setImage(null)} />}

            {!!message && <Text className='text-center text-[#e60023]'>{message}</Text>}

            <Button label={saving ? 'Posting...' : 'Create Post'} onPress={handleCreate} disabled={saving} />
        </ScrollView>
    )
}
