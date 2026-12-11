import axios from '@/api/axios';
import { useAuth } from '@/contexts/auth-context';
import Button from '@/src/components/button';
import Input from '@/src/components/input';
import ScreenBackground from '@/src/components/screen-background';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';

export default function Login() {
  const { refreshUser } = useAuth();
  const { width } = useWindowDimensions();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<any>('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setError('');
    setMessage('');
    try {
      const response = await axios.post('/login', { email, password });
      await AsyncStorage.setItem('token', response.data.token);
      await refreshUser();
      router.replace('/home');
    } catch (e: any) {
      if (e.response?.data?.errors) setError(e.response.data.errors);
      else if (e.response?.data?.message) setMessage(e.response.data.message);
      else setMessage('Cannot reach the server. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const contentWidth = Math.min(width - 36, 520);

  return (
    <ScreenBackground>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 28 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ width: contentWidth, gap: 18 }}>
          <View style={{
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 28,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.82)',
            backgroundColor: 'rgba(255,255,255,0.68)',
            paddingHorizontal: 24,
            paddingVertical: 28,
            shadowColor: '#6552B8',
            shadowOpacity: 0.20,
            shadowRadius: 20,
            shadowOffset: { width: 0, height: 9 },
            elevation: 5,
          }}>
            <Text style={{ color: '#17152F', fontSize: 26, fontWeight: '800' }}>Welcome back</Text>
            <Text style={{ color: '#6F6A86', fontSize: 14, marginTop: 3 }}>Log in to continue</Text>
          </View>

          <View style={{ gap: 14, borderRadius: 26, borderWidth: 1, borderColor: 'rgba(255,255,255,0.82)', backgroundColor: 'rgba(255,255,255,0.70)', padding: 20, shadowColor: '#6552B8', shadowOpacity: 0.16, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 4 }}>
            <View>
              <Input label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
              {error?.email && <Text style={{ color: '#7657E8', marginTop: 4 }}>{error.email[0]}</Text>}
            </View>
            <View>
              <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry />
              {error?.password && <Text style={{ color: '#7657E8', marginTop: 4 }}>{error.password[0]}</Text>}
            </View>

            {!!message && <Text style={{ color: '#7657E8', textAlign: 'center' }}>{message}</Text>}

            <View style={{ flexDirection: 'row', alignItems: 'stretch', gap: 10 }}>
              <View style={{ flex: 1 }}>
                <Button label={loading ? 'Logging in...' : 'Login'} onPress={handleLogin} disabled={loading} />
              </View>
              <View style={{ flex: 1 }}>
                <Button label="Create account" variant="outline" onPress={() => router.push('/register')} disabled={loading} />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenBackground>
  );
}
