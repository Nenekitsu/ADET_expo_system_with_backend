import axios from '@/api/axios';
import { useAuth } from '@/contexts/auth-context';
import Button from '@/src/components/button';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { View, Text } from 'react-native';

export default function Profile() {
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await axios.post('/logout');
      await AsyncStorage.removeItem('token');
      router.replace('/login');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View>
      <Text>{user?.name}</Text>
      <Text>{user?.email}</Text>
      <Button
        label="Logout"
        onPress={handleLogout}
      />
    </View>
  );
}
