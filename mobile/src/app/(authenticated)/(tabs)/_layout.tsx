import { router, Tabs } from "expo-router";
import { Home, PlusCircle, User } from 'lucide-react-native';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#e60023' }}>
      <Tabs.Screen name="home" options={{
        title: 'Home',
        tabBarIcon: ({ color, size }) => <Home color={color} size={size} />
      }} />
      {/* The Create tab does not open its own screen. It opens the Create Post screen. */}
      <Tabs.Screen
        name="create"
        listeners={{
          tabPress: (e) => {
            e.preventDefault()
            router.push('/posts/create')
          },
        }}
        options={{
          title: 'Create',
          tabBarIcon: ({ color, size }) => <PlusCircle color={color} size={size + 4} />
        }}
      />
      <Tabs.Screen name="profile" options={{
        title: 'Profile',
        tabBarIcon: ({ color, size }) => <User color={color} size={size} />
      }} />
    </Tabs>
  )
}
