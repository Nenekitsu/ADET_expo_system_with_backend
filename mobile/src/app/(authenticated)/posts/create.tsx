import axios from '@/api/axios';
import Input from '@/src/components/input';
import ScreenBackground from '@/src/components/screen-background';
import { appendImage, notify } from '@/src/lib/utils';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { ArrowLeft, ImagePlus, Send, X } from 'lucide-react-native';
import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Create() {
  const { width } = useWindowDimensions();
  const [title, setTitle] = useState(''); const [description, setDescription] = useState(''); const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<any>(''); const [message, setMessage] = useState(''); const [saving, setSaving] = useState(false);
  const fg = '#FFFFFF'; const muted = 'rgba(255,255,255,0.72)'; const panel = 'rgba(255,255,255,0.12)'; const bg = 'transparent';
  const contentWidth = Math.min(width - 32, 680);
  const pickImage = async () => { const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, quality: 0.7 }); if (!result.canceled) setImage(result.assets[0].uri); };
  const handleCreate = async () => {
    setSaving(true); setError(''); setMessage('');
    try { const formData = new FormData(); formData.append('title', title); formData.append('description', description); if (image) await appendImage(formData, image); await axios.post('/post', formData, { headers: { 'Content-Type': 'multipart/form-data' } }); notify('Success', 'Your post was shared successfully.', () => { if (router.canGoBack()) router.back(); else router.replace('/home'); }); }
    catch (e: any) { if (e.response?.data?.errors) setError(e.response.data.errors); else setMessage('Could not create the post. Check your connection.'); }
    finally { setSaving(false); }
  };
  return <ScreenBackground><SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top', 'bottom']}>
    <ScrollView contentContainerStyle={{ width: contentWidth, alignSelf: 'center', paddingVertical: 22, gap: 17 }} keyboardShouldPersistTaps="handled">
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 8 }}>
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}><ArrowLeft color="#FFFFFF" size={30}/></Pressable>
        <Text style={{ color: fg, fontSize: 28, fontWeight: '900' }}>Create Post</Text>
      </View>
      <View><Text style={{ color: fg, fontSize: 30, fontWeight: '900' }}>Create a post</Text><Text style={{ color: muted, marginTop: 5, fontSize: 16 }}>Share something with the community</Text></View>
      <View style={{ backgroundColor: panel, borderRadius: 28, borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)', padding: 18, gap: 16 }}>
        <Pressable onPress={pickImage} style={{ minHeight: image ? 220 : 190, borderRadius: 22, borderWidth: 2, borderStyle: 'dashed', borderColor: 'rgba(255,255,255,0.48)', backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          {image ? <Image source={{ uri: image }} style={{ width: '100%', height: 250 }} resizeMode="cover"/> : <><View className="mb-4 h-16 w-16 items-center justify-center rounded-full bg-white/20"><ImagePlus color="#FFFFFF" size={31}/></View><Text style={{ color: fg, fontWeight: '800', fontSize: 21 }}>Add a photo</Text><Text style={{ color: muted, marginTop: 6, fontSize: 14 }}>Choose an image from your device</Text></>}
        </Pressable>
        {error?.image && <Text className="text-red-100">{error.image[0]}</Text>}
        <View style={{ flexDirection: 'row', gap: 10 }}><View style={{ flex: 1 }}><Pressable onPress={pickImage} style={{ minHeight: 54, borderRadius: 28, borderWidth: 1, borderColor: 'rgba(255,255,255,0.38)', backgroundColor: 'rgba(255,255,255,0.12)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 }}><ImagePlus color="#FFFFFF" size={22}/><Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 16 }}>{image ? 'Change photo' : 'Choose photo'}</Text></Pressable></View>{image && <Pressable onPress={() => setImage(null)} style={{ width: 54, height: 54, alignItems: 'center', justifyContent: 'center', borderRadius: 27, borderWidth: 1, borderColor: 'rgba(255,255,255,0.38)', backgroundColor: 'rgba(255,255,255,0.12)' }}><X color="#FFFFFF" size={21}/></Pressable>}</View>
        <View><Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '800', marginBottom: 8 }}>Title</Text><Input label="" value={title} onChangeText={setTitle} placeholder="Enter a title..." placeholderTextColor="rgba(255,255,255,0.66)" style={{ color: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.28)', minHeight: 54 }}/>{error?.title && <Text className="text-red-100">{error.title[0]}</Text>}</View>
        <View><Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '800', marginBottom: 8 }}>Description</Text><Input label="" value={description} onChangeText={setDescription} placeholder="Write something..." placeholderTextColor="rgba(255,255,255,0.66)" multiline style={{ color: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.28)', minHeight: 116, textAlignVertical: 'top' }}/>{error?.description && <Text className="text-red-100">{error.description[0]}</Text>}</View>
        {!!message && <Text className="text-center text-red-100">{message}</Text>}
        <Pressable onPress={handleCreate} disabled={saving} style={{ minHeight: 58, borderRadius: 30, overflow: 'hidden', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: saving ? 0.65 : 1 }}>
          <LinearGradient colors={['#FF6B78', '#D93850', '#8F182B']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}/>
          <Send color="#FFFFFF" size={24}/><Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '900' }}>{saving ? 'Posting...' : 'Share post'}</Text>
        </Pressable>
      </View>
    </ScrollView>
  </SafeAreaView></ScreenBackground>;
}
