import axios from '@/api/axios';
import Button from '@/src/components/button'
import Input from '@/src/components/input'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router'
import { useState } from 'react';
import { Text, View } from 'react-native'

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<any>('');

  const handleLogin = async () => {
    try {
      const response = await axios.post('/login', {
        email,
        password,
      });
      await AsyncStorage.setItem('token', response.data.token);
      router.replace('/home');
    } catch (error: any) {
      setError(error.response?.data.errors);
    }
  };

  return (
    <View className='p-6 gap-4'>
      <View>
        <Input label='Email' value={email} onChangeText={setEmail}/>
        {error?.email && <Text className='text-red-500'>{error.email[0]}</Text>}
      </View>
      <View>
        <Input label='Password' value={password} onChangeText={setPassword} secureTextEntry={true}/>
        {error?.password && <Text className='text-red-500'>{error.password[0]}</Text>}
      </View>
      <Button label='Login' onPress={handleLogin}/>
      <Button label='Create Account' onPress={() => router.push('/register')}/>
    </View>
  )
}