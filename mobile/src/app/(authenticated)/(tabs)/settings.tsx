import axios from '@/api/axios';
import ScreenBackground from '@/src/components/screen-background';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { ArrowLeft, LogOut } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Settings() {
  const [loggingOut, setLoggingOut] = useState(false);
  const { width } = useWindowDimensions();
  const panelWidth = Math.min(width - 32, 620);
  const bg = 'transparent';
  const logout = async () => {
    setLoggingOut(true);
    try { await axios.post('/logout'); } catch (error) { console.log(error); }
    finally { await AsyncStorage.removeItem('token'); setLoggingOut(false); router.replace('/login'); }
  };
  return <ScreenBackground><SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top']}>
    <View style={{ width: panelWidth, alignSelf: 'center', padding: 20, gap: 24 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} style={{ width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }}><ArrowLeft color="#FFFFFF" size={30}/></Pressable>
        <Text style={{ color: '#FFFFFF', fontSize: 30, fontWeight: '900' }}>Settings</Text>
      </View>
      <View style={{ backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)', padding: 18 }}>
        <Pressable onPress={logout} disabled={loggingOut} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 54, borderRadius: 28, borderWidth: 1, borderColor: 'rgba(255,255,255,0.38)', backgroundColor: 'rgba(255,255,255,0.12)' }}><LogOut color="#FFFFFF" size={20}/><Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 16 }}>{loggingOut ? 'Logging out...' : 'Log out'}</Text></Pressable>
      </View>
    </View>
  </SafeAreaView></ScreenBackground>;
}
