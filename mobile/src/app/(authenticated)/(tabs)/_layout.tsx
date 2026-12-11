import { router, Tabs } from "expo-router";
import { Home, PlusCircle, User } from 'lucide-react-native';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#FFFFFF', tabBarInactiveTintColor: 'rgba(255,255,255,0.65)', tabBarStyle: { height: 72, paddingTop: 8, paddingBottom: 9, borderTopColor: 'rgba(255,255,255,0.20)', borderTopWidth: 1, backgroundColor: 'rgba(74,12,18,0.88)', elevation: 12 }, tabBarLabelStyle: { fontSize: 11, fontWeight: '700' } }}>
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Home color={color} size={size} /> }} />
      <Tabs.Screen name="create" listeners={{ tabPress: (e) => { e.preventDefault(); router.push('/posts/create'); } }} options={{ title: 'Create', tabBarIcon: ({ color, size }) => <PlusCircle color={color} size={size + 4} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <User color={color} size={size} /> }} />
      <Tabs.Screen name="settings" options={{ href: null }} />
    </Tabs>
  );
}
