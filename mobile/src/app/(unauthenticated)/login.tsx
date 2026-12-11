import axios from '@/api/axios';
import { useAuth } from '@/contexts/auth-context';
import Button from '@/src/components/button';
import Input from '@/src/components/input';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

export default function Login() {
  const { refreshUser } = useAuth();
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
      await refreshUser(); // load the logged-in user into the app
      router.replace('/home');
    } catch (e: any) {
      if (e.response?.data?.errors) setError(e.response.data.errors);
      else if (e.response?.data?.message) setMessage(e.response.data.message);
      else setMessage('Cannot reach the server. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className='flex-1 justify-center gap-4 bg-white p-6'>
      <View className='mb-4 items-center'>
        <View className='h-20 w-20 items-center justify-center rounded-full bg-[#e60023]'>
          <Text className='text-4xl font-bold text-white'>P</Text>
        </View>
        <Text className='mt-4 text-3xl font-bold'>Welcome back</Text>
        <Text className='text-gray-500'>Log in to continue</Text>
      </View>

      <View>
        <Input label='Email' value={email} onChangeText={setEmail} autoCapitalize='none' keyboardType='email-address' />
        {error?.email && <Text className='text-[#e60023]'>{error.email[0]}</Text>}
      </View>
      <View>
        <Input label='Password' value={password} onChangeText={setPassword} secureTextEntry={true} />
        {error?.password && <Text className='text-[#e60023]'>{error.password[0]}</Text>}
      </View>

      {!!message && <Text className='text-center text-[#e60023]'>{message}</Text>}

      <Button label={loading ? 'Logging in...' : 'Login'} onPress={handleLogin} disabled={loading} />
      <Button label='Create Account' variant='outline' onPress={() => router.push('/register')} />
    </View>
  )
}
