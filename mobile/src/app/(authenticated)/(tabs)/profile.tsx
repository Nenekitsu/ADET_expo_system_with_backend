import axios from '@/api/axios';
import { useAuth } from '@/contexts/auth-context';
import { useTheme } from '@/contexts/theme-context';
import Button from '@/src/components/button';
import Input from '@/src/components/input';
import ScreenBackground from '@/src/components/screen-background';
import GradientText from '@/src/components/gradient-text';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const { isDark } = useTheme();
  const { width } = useWindowDimensions();
  const [editing, setEditing] = useState(false); const [loggingOut, setLoggingOut] = useState(false);
  const [name, setName] = useState(''); const [bio, setBio] = useState(''); const [location, setLocation] = useState(''); const [birthday, setBirthday] = useState('');
  const [error, setError] = useState<any>(''); const [message, setMessage] = useState(''); const [saving, setSaving] = useState(false);
  if (!user) return null;
  const fg = isDark ? '#F8F6FF' : '#252044'; const muted = isDark ? '#D0CBE5' : '#77718F';
  const openEdit = () => { setName(user.name); setBio(user.bio ?? ''); setLocation(user.location ?? ''); setBirthday(user.birthday ?? ''); setError(''); setMessage(''); setEditing(true); };
  const saveProfile = async () => { setSaving(true); setError(''); setMessage(''); try { await axios.put('/user', { name, bio, location, birthday }); await refreshUser(); setEditing(false); } catch (e: any) { if (e.response?.data?.errors) setError(e.response.data.errors); else setMessage(e.response?.data?.message ?? 'Could not save. Try again.'); } finally { setSaving(false); } };
  const logout = async () => { setLoggingOut(true); try { await axios.post('/logout'); } catch (e) { console.log(e); } finally { await AsyncStorage.removeItem('token'); setLoggingOut(false); router.replace('/login'); } };
  const glass = { backgroundColor: isDark ? 'rgba(35,32,60,0.9)' : 'rgba(255,255,255,0.78)', borderColor: 'rgba(255,255,255,0.82)', borderWidth: 1, borderRadius: 22, shadowColor: '#6554B5', shadowOpacity: 0.15, shadowRadius: 16, shadowOffset: { width: 0, height: 7 }, elevation: 4 } as const;
  return <ScreenBackground><SafeAreaView style={{ flex: 1, backgroundColor: 'transparent' }} edges={['top']}>
    <View style={{ width: Math.min(width - 32, 620), alignSelf: 'center', paddingTop: 12, paddingBottom: 4 }}>
      <GradientText text="Profile" size={28} />
      <Text style={{ color: muted, marginTop: 2 }}>Your space to share your vibe.</Text>
    </View>
    <ScrollView contentContainerStyle={{ width: Math.min(width - 32, 620), alignSelf: 'center', alignItems: 'center', padding: 18, paddingTop: 20, gap: 12 }}>
      <View style={{ width: 112, height: 112, borderRadius: 56, alignItems: 'center', justifyContent: 'center', backgroundColor: '#8067E8', borderWidth: 5, borderColor: 'rgba(255,255,255,0.85)', shadowColor: '#6652B8', shadowOpacity: 0.25, shadowRadius: 15, elevation: 5 }}><Text style={{ color: 'white', fontSize: 46, fontWeight: '800' }}>{user.name[0]?.toUpperCase()}</Text></View>
      <Text style={{ color: fg, marginTop: 5, fontSize: 25, fontWeight: '900' }}>{user.name}</Text>
      <Text style={{ color: muted }}>@{user.email.split('@')[0]}</Text>
      {!!user.bio && <Text style={{ color: fg, marginTop: 5, textAlign: 'center' }}>{user.bio}</Text>}
      <View style={{ width: 190, marginTop: 8 }}><Button label="Edit Profile" onPress={openEdit}/></View>
      <View style={{ width: '100%', marginTop: 12, gap: 14, padding: 19, ...glass }}>
        <Text style={{ color: fg, fontWeight: '800', fontSize: 17 }}>About Me</Text>
        <Text style={{ color: fg }}>Email: {user.email}</Text><Text style={{ color: fg }}>Location: {user.location || 'Not set'}</Text><Text style={{ color: fg }}>Birthday: {user.birthday || 'Not set'}</Text>
      </View>
      <View style={{ width: '100%', marginTop: 4 }}>
        <Button label={loggingOut ? 'Logging out...' : 'Log out'} variant="outline" onPress={logout} disabled={loggingOut} />
      </View>
    </ScrollView>
    <Modal visible={editing} animationType="slide" onRequestClose={() => setEditing(false)}><ScreenBackground><SafeAreaView style={{ flex: 1 }}><ScrollView contentContainerStyle={{ width: Math.min(width - 32, 620), alignSelf: 'center', padding: 20, gap: 14 }} keyboardShouldPersistTaps="handled"><Text style={{ color: fg, fontSize: 24, fontWeight: '900' }}>Edit profile</Text><View style={{ padding: 16, borderRadius: 20, gap: 14, ...glass }}><View><Input label="Name" value={name} onChangeText={setName}/>{error?.name && <Text style={{ color: '#7657E8' }}>{error.name[0]}</Text>}</View><View><Input label="Bio" value={bio} onChangeText={setBio} multiline/>{error?.bio && <Text style={{ color: '#7657E8' }}>{error.bio[0]}</Text>}</View><Input label="Location" value={location} onChangeText={setLocation}/><Input label="Birthday" value={birthday} onChangeText={setBirthday}/>{!!message && <Text style={{ color: '#7657E8', textAlign: 'center' }}>{message}</Text>}<Button label={saving ? 'Saving...' : 'Save Profile'} onPress={saveProfile} disabled={saving}/><Button label="Cancel" variant="outline" onPress={() => setEditing(false)}/></View></ScrollView></SafeAreaView></ScreenBackground></Modal>
  </SafeAreaView></ScreenBackground>;
}
