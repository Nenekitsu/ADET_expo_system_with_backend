import Button from '@/src/components/button'
import Input from '@/src/components/input'
import { router } from 'expo-router'
import { useState } from 'react'
import { Image, Text, View } from 'react-native'
import * as ImagePicker from 'expo-image-picker';
import axios from '@/api/axios'

export default function Create() {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [image, setImage] = useState<string | null>(null);
    const [error, setError] = useState<any>('');

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 0.8,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const handleCreate = async () => {
        try {
            const formData = new FormData();

            formData.append('title', title);
            formData.append('description', description);

            if (image) {
                const filename = image.split('/').pop() || 'post.jpg';

                formData.append('image', {
                    uri: image,
                    name: filename,
                    type: 'image/jpeg',
                } as any);
            }

            await axios.post('/post', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setTitle('');
            setDescription('');
            setImage(null);

            router.back();
        } catch (error: any) {
            setError(error.response.data.errors);
        }
    };

    return (
        <View className='p-6 gap-4'>
            <View>
                <Input label='Title' value={title} onChangeText={setTitle} />
                {error?.title && <Text className='text-red-500'>{error.title[0]}</Text>}
            </View>
            <View>
                <Input label='Description' value={description} onChangeText={setDescription} />
                {error?.description && <Text className='text-red-500'>{error.description[0]}</Text>}
            </View>
            <Button
                label="Select Image"
                onPress={pickImage}
            />
            {image && (
                <Image
                    source={{ uri: image }}
                    className="w-full h-52 rounded-lg"
                    resizeMode="cover"
                />
            )}
            <Button label='Create Post' onPress={handleCreate} />
        </View>
    )
}