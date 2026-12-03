import axios from '@/api/axios';
import Button from '@/src/components/button'
import Input from '@/src/components/input'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import { View, Text } from 'react-native'

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password_confirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState<any>('');

  const handleRegister = async () => {
    try {
      const response = await axios.post('/register', {
        name,
        email,
        password,
        password_confirmation,
      });
      await AsyncStorage.setItem('token', response.data.token);
      router.replace('/home');
    } catch (error: any) {
      setError(error.response.data.errors);
    }
  };

  return (
    <View className='p-6 gap-4'>
      <View>
        <Input label='Name' value={name} onChangeText={setName} />
        {error?.name && <Text className='text-red-500'>{error.name[0]}</Text>}
      </View>
      <View>
        <Input label='Email' value={email} onChangeText={setEmail} />
        {error?.email && <Text className='text-red-500'>{error.email[0]}</Text>}
      </View>
      <View>
        <Input label='Password' value={password} onChangeText={setPassword} secureTextEntry={true} />
        {error?.password && <Text className='text-red-500'>{error.password[0]}</Text>}
      </View>
      <View>
        <Input label='Confirm Password' value={password_confirmation} onChangeText={setPasswordConfirmation} secureTextEntry={true} />
        {error?.password_confirmation && <Text className='text-red-500'>{error.password_confirmation[0]}</Text>}
      </View>
      <Button label='Register' onPress={handleRegister} />
    </View>
  )
}