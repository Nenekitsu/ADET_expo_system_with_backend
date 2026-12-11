import axios from '@/api/axios';
import { useAuth } from '@/contexts/auth-context';
import Button from '@/src/components/button';
import Input from '@/src/components/input';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

export default function Register() {
  const { refreshUser } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password_confirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState<any>('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    setError('');
    setMessage('');
    try {
      const response = await axios.post('/register', {
        name,
        email,
        password,
        password_confirmation,
      });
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

  return (
    <ScrollView className='bg-white' contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} keyboardShouldPersistTaps='handled'>
      <View className='gap-4 p-6'>
        <View className='mb-2 items-center'>
          <Text className='text-3xl font-bold'>Create account</Text>
          <Text className='text-gray-500'>Join and start pinning ideas</Text>
        </View>

        <View>
          <Input label='Name' value={name} onChangeText={setName} />
          {error?.name && <Text className='text-[#e60023]'>{error.name[0]}</Text>}
        </View>
        <View>
          <Input label='Email' value={email} onChangeText={setEmail} autoCapitalize='none' keyboardType='email-address' />
          {error?.email && <Text className='text-[#e60023]'>{error.email[0]}</Text>}
        </View>
        <View>
          <Input label='Password' value={password} onChangeText={setPassword} secureTextEntry={true} />
          {error?.password && <Text className='text-[#e60023]'>{error.password[0]}</Text>}
        </View>
        <View>
          <Input label='Confirm Password' value={password_confirmation} onChangeText={setPasswordConfirmation} secureTextEntry={true} />
          {error?.password_confirmation && <Text className='text-[#e60023]'>{error.password_confirmation[0]}</Text>}
        </View>

        {!!message && <Text className='text-center text-[#e60023]'>{message}</Text>}

        <Button label={loading ? 'Creating...' : 'Register'} onPress={handleRegister} disabled={loading} />
        <Button label='I already have an account' variant='outline' onPress={() => router.replace('/login')} />
      </View>
    </ScrollView>
  )
}
