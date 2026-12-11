import axios from '@/api/axios';
import { useAuth } from '@/contexts/auth-context';
import Button from '@/src/components/button';
import Input from '@/src/components/input';
import ScreenBackground from '@/src/components/screen-background';
import { router } from 'expo-router';
import { ArrowLeft, Cake, Info, Mail, MapPin, Pencil, Settings } from 'lucide-react-native';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const { width } = useWindowDimensions();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(''); const [bio, setBio] = useState(''); const [location, setLocation] = useState(''); const [birthday, setBirthday] = useState('');
  const [error, setError] = useState<any>(''); const [message, setMessage] = useState(''); const [saving, setSaving] = useState(false);
  if (!user) return null;
  const fg = '#FFFFFF'; const muted = 'rgba(255,255,255,0.72)';
  const openEdit = () => { setName(user.name); setBio(user.bio ?? ''); setLocation(user.location ?? ''); setBirthday(user.birthday ?? ''); setError(''); setMessage(''); setEditing(true); };
  const saveProfile = async () => { setSaving(true); setError(''); setMessage(''); try { await axios.put('/user', { name, bio, location, birthday }); await refreshUser(); setEditing(false); } catch (e: any) { if (e.response?.data?.errors) setError(e.response.data.errors); else setMessage(e.response?.data?.message ?? 'Could not save. Try again.'); } finally { setSaving(false); } };
  const glass = { backgroundColor: '#FFFFFF', borderColor: 'rgba(153,27,27,0.16)', borderWidth: 1, shadowColor: '#991B1B', shadowOpacity: 0.15, shadowRadius: 16, shadowOffset: { width: 0, height: 7 }, elevation: 4 } as const;
  return <ScreenBackground><SafeAreaView style={{ flex: 1, backgroundColor: 'transparent' }} edges={['top']}>
    <View style={{ width: Math.min(width - 32, 620), alignSelf: 'center', paddingTop: 12, paddingBottom: 4, flexDirection: 'row', alignItems: 'center' }}>
      <Pressable accessibilityLabel="Go back" onPress={() => router.canGoBack() ? router.back() : router.replace('/home')} style={{ width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }}><ArrowLeft color="#FFFFFF" size={30}/></Pressable>
      <View style={{ flex: 1 }}>
        <Text style={{ color: fg, fontSize: 30, fontWeight: '900' }}>Profile</Text>
        <Text style={{ color: muted, marginTop: 2 }}>Your space to share your vibe.</Text>
      </View>
      <Pressable accessibilityLabel="Open settings" onPress={() => router.push('/settings')} style={{ width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }}><Settings color="#FFFFFF" size={28}/></Pressable>
    </View>
    <ScrollView contentContainerStyle={{ width: Math.min(width - 32, 620), alignSelf: 'center', alignItems: 'center', padding: 18, paddingTop: 24, gap: 12 }}>
      <View style={{ width: 118, height: 118, borderRadius: 59, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 5, borderColor: '#FFFFFF', shadowColor: '#991B1B', shadowOpacity: 0.25, shadowRadius: 15, elevation: 5 }}><Text style={{ color: 'white', fontSize: 48, fontWeight: '900' }}>{user.name[0]?.toUpperCase()}</Text></View>
      <Text style={{ color: fg, marginTop: 5, fontSize: 25, fontWeight: '900' }}>{user.name}</Text>
      <Text style={{ color: muted }}>@{user.email.split('@')[0]}</Text>
      {!!user.bio && <Text style={{ color: fg, marginTop: 5, textAlign: 'center' }}>{user.bio}</Text>}
      <Pressable onPress={openEdit} style={{ minWidth: 190, minHeight: 48, marginTop: 8, borderRadius: 25, borderWidth: 1, borderColor: 'rgba(255,255,255,0.42)', backgroundColor: 'rgba(255,255,255,0.12)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Pencil color="#FFFFFF" size={19}/><Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 16 }}>Edit Profile</Text></Pressable>
      <View style={{ width: '100%', marginTop: 12, gap: 16, padding: 19, borderRadius: 24, ...glass }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><Info color="#3F0A12" size={22}/><Text style={{ color: '#3F0A12', fontWeight: '900', fontSize: 19 }}>About Me</Text></View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><Mail color="#3F0A12" size={20}/><Text style={{ color: '#3F0A12' }}>Email: {user.email}</Text></View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><MapPin color="#3F0A12" size={20}/><Text style={{ color: '#3F0A12' }}>Location: {user.location || 'Not set'}</Text></View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><Cake color="#3F0A12" size={20}/><Text style={{ color: '#3F0A12' }}>Birthday: {user.birthday || 'Not set'}</Text></View>
      </View>
    </ScrollView>
    <Modal visible={editing} animationType="slide" onRequestClose={() => setEditing(false)}><ScreenBackground><SafeAreaView style={{ flex: 1 }}><ScrollView contentContainerStyle={{ width: Math.min(width - 32, 620), alignSelf: 'center', padding: 20, gap: 14 }} keyboardShouldPersistTaps="handled"><Text style={{ color: fg, fontSize: 24, fontWeight: '900' }}>Edit profile</Text><View style={{ padding: 16, borderRadius: 20, gap: 14, ...glass }}><View><Input label="Name" value={name} onChangeText={setName}/>{error?.name && <Text style={{ color: '#FCA5A5' }}>{error.name[0]}</Text>}</View><View><Input label="Bio" value={bio} onChangeText={setBio} multiline/>{error?.bio && <Text style={{ color: '#FCA5A5' }}>{error.bio[0]}</Text>}</View><Input label="Location" value={location} onChangeText={setLocation}/><Input label="Birthday" value={birthday} onChangeText={setBirthday}/>{!!message && <Text style={{ color: '#FCA5A5', textAlign: 'center' }}>{message}</Text>}<Button label={saving ? 'Saving...' : 'Save Profile'} onPress={saveProfile} disabled={saving}/><Button label="Cancel" variant="outline" onPress={() => setEditing(false)}/></View></ScrollView></SafeAreaView></ScreenBackground></Modal>
  </SafeAreaView></ScreenBackground>;
}
