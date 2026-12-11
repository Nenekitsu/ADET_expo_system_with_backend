import axios from '@/api/axios';
import { useAuth } from '@/contexts/auth-context';
import Button from '@/src/components/button';
import Input from '@/src/components/input';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Profile() {
  const { user, refreshUser } = useAuth();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [birthday, setBirthday] = useState('');
  const [error, setError] = useState<any>('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  const openEdit = () => {
    setName(user.name);
    setBio(user.bio ?? '');
    setLocation(user.location ?? '');
    setBirthday(user.birthday ?? '');
    setError('');
    setMessage('');
    setEditing(true);
  };

  const saveProfile = async () => {
    setSaving(true);
    setError('');
    setMessage('');
    try {
      await axios.put('/user', { name, bio, location, birthday });
      await refreshUser(); // load the new details into the app
      setEditing(false);
    } catch (e: any) {
      if (e.response?.data?.errors) setError(e.response.data.errors);
      else setMessage(e.response?.data?.message ?? 'Could not save. Try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('/logout');
    } catch (e) {
      console.log(e);
    } finally {
      await AsyncStorage.removeItem('token');
      router.replace('/login');
    }
  };

  return (
    <SafeAreaView className='flex-1 items-center bg-white pt-8' edges={['top']}>
      <View className='h-28 w-28 items-center justify-center rounded-full bg-[#e60023]'>
        <Text className='text-5xl font-bold text-white'>{user.name[0]?.toUpperCase()}</Text>
      </View>
      <Text className='mt-4 text-2xl font-bold'>{user.name}</Text>
      <Text className='text-gray-500'>@{user.email.split('@')[0]}</Text>
      {!!user.bio && <Text className='mt-2 px-8 text-center text-gray-700'>{user.bio}</Text>}

      <View className='mt-5 w-48'>
        <Button label='Edit Profile' onPress={openEdit} />
      </View>

      <View className='mt-7 w-80 gap-3 rounded-2xl bg-gray-100 p-4'>
        <Text>Email: {user.email}</Text>
        <Text>Location: {user.location || 'Not set'}</Text>
        <Text>Birthday: {user.birthday || 'Not set'}</Text>
      </View>

      <View className='mt-6 w-48'>
        <Button label='Logout' variant='outline' onPress={handleLogout} />
      </View>

      <Modal visible={editing} animationType='slide' onRequestClose={() => setEditing(false)}>
        <SafeAreaView className='flex-1 bg-white'>
          <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }} keyboardShouldPersistTaps='handled'>
            <Text className='text-2xl font-bold'>Edit profile</Text>
            <View>
              <Input label='Name' value={name} onChangeText={setName} />
              {error?.name && <Text className='text-[#e60023]'>{error.name[0]}</Text>}
            </View>
            <View>
              <Input label='Bio' value={bio} onChangeText={setBio} multiline />
              {error?.bio && <Text className='text-[#e60023]'>{error.bio[0]}</Text>}
            </View>
            <Input label='Location' value={location} onChangeText={setLocation} />
            <Input label='Birthday' value={birthday} onChangeText={setBirthday} />
            {!!message && <Text className='text-center text-[#e60023]'>{message}</Text>}
            <Button label={saving ? 'Saving...' : 'Save'} onPress={saveProfile} disabled={saving} />
            <Button label='Cancel' variant='outline' onPress={() => setEditing(false)} />
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}
