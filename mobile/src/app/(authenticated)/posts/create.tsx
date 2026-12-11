import axios from '@/api/axios';
import { useTheme } from '@/contexts/theme-context';
import Button from '@/src/components/button';
import Input from '@/src/components/input';
import ScreenBackground from '@/src/components/screen-background';
import { appendImage, notify } from '@/src/lib/utils';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { ImagePlus, X } from 'lucide-react-native';
import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Create() {
  const { isDark } = useTheme(); const { width } = useWindowDimensions();
  const [title, setTitle] = useState(''); const [description, setDescription] = useState(''); const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<any>(''); const [message, setMessage] = useState(''); const [saving, setSaving] = useState(false);
  const fg = isDark ? '#fafafa' : '#18181b'; const muted = isDark ? '#a1a1aa' : '#71717a'; const panel = isDark ? 'rgba(35,32,60,0.9)' : 'rgba(255,255,255,0.78)'; const bg = 'transparent';
  const contentWidth = Math.min(width - 32, 680);
  const pickImage = async () => { const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, quality: 0.7 }); if (!result.canceled) setImage(result.assets[0].uri); };
  const handleCreate = async () => {
    setSaving(true); setError(''); setMessage('');
    try { const formData = new FormData(); formData.append('title', title); formData.append('description', description); if (image) await appendImage(formData, image); await axios.post('/post', formData, { headers: { 'Content-Type': 'multipart/form-data' } }); notify('Success', 'Your post was shared successfully.', () => { if (router.canGoBack()) router.back(); else router.replace('/home'); }); }
    catch (e: any) { if (e.response?.data?.errors) setError(e.response.data.errors); else setMessage('Could not create the post. Check your connection.'); }
    finally { setSaving(false); }
  };
  return <ScreenBackground><SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['bottom']}>
    <ScrollView contentContainerStyle={{ width: contentWidth, alignSelf: 'center', paddingVertical: 22, gap: 17 }} keyboardShouldPersistTaps="handled">
      <View><Text style={{ color: fg, fontSize: 26, fontWeight: '800' }}>Create a post</Text><Text style={{ color: muted, marginTop: 4 }}>Share a photo and tell your story.</Text></View>
      <View style={{ backgroundColor: panel, borderRadius: 20, padding: 17, gap: 16 }}>
        <Pressable onPress={pickImage} style={{ minHeight: image ? 220 : 190, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', borderColor: isDark ? '#52525b' : '#d4d4d8', backgroundColor: isDark ? '#27272a' : '#fafafa', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          {image ? <Image source={{ uri: image }} style={{ width: '100%', height: 250 }} resizeMode="cover"/> : <><View className="mb-3 h-14 w-14 items-center justify-center rounded-full bg-violet-50"><ImagePlus color="#7657E8" size={27}/></View><Text style={{ color: fg, fontWeight: '700', fontSize: 16 }}>Add a photo</Text><Text style={{ color: muted, marginTop: 5, fontSize: 12 }}>Choose an image from your device</Text></>}
        </Pressable>
        {error?.image && <Text className="text-[#7657E8]">{error.image[0]}</Text>}
        <View style={{ flexDirection: 'row', gap: 10 }}><View style={{ flex: 1 }}><Button label={image ? 'Change photo' : 'Choose photo'} variant="outline" onPress={pickImage}/></View>{image && <Pressable onPress={() => setImage(null)} style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 14, borderWidth: 1, borderColor: '#e4e4e7' }}><X color={muted} size={20}/></Pressable>}</View>
        <View><Input label="Title" value={title} onChangeText={setTitle}/>{error?.title && <Text className="text-[#7657E8]">{error.title[0]}</Text>}</View>
        <View><Input label="Description" value={description} onChangeText={setDescription} multiline/>{error?.description && <Text className="text-[#7657E8]">{error.description[0]}</Text>}</View>
        {!!message && <Text className="text-center text-[#7657E8]">{message}</Text>}
        <View style={{ marginTop: 3 }}><Button label={saving ? 'Posting...' : 'Share post'} onPress={handleCreate} disabled={saving}/></View>
      </View>
    </ScrollView>
  </SafeAreaView></ScreenBackground>;
}
