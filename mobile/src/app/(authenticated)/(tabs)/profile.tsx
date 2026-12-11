import axios from '@/api/axios';
import { useAuth } from '@/contexts/auth-context';
import Button from '@/src/components/button';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Profile() {
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await axios.post('/logout');
    } catch (error) {
      console.log(error);
    } finally {
      await AsyncStorage.removeItem('token');
      router.replace('/login');
    }
  };

  if (!user) return null;

  return (
    <SafeAreaView className='flex-1 items-center bg-white pt-10' edges={['top']}>
      <View className='h-28 w-28 items-center justify-center rounded-full bg-[#e60023]'>
        <Text className='text-5xl font-bold text-white'>{user.name[0]?.toUpperCase()}</Text>
      </View>
      <Text className='mt-4 text-2xl font-bold'>{user.name}</Text>
      <Text className='text-gray-500'>@{user.email.split('@')[0]}</Text>

      <View className='mt-7 w-72 gap-3 rounded-2xl bg-gray-100 p-4'>
        <Text>Name: {user.name}</Text>
        <Text>Email: {user.email}</Text>
      </View>

      <View className='mt-6 w-48'>
        <Button label='Logout' variant='outline' onPress={handleLogout} />
      </View>
    </SafeAreaView>
  );
}
