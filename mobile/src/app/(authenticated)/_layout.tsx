import { Stack } from "expo-router";

export default function DefaultLayout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: '#FFFFFF' }, headerTintColor: '#7F1D1D', headerTitleStyle: { fontWeight: '800' }, headerShadowVisible: false }}>
      <Stack.Screen name="(tabs)" options={{
        headerShown: false
      }} />
      <Stack.Screen name="posts/create" options={{
        headerShown: false
      }} />
      <Stack.Screen name="posts/[id]" options={{
        headerTitle: "Post Details"
      }} />
      <Stack.Screen name="posts/edit/[id]" options={{
        headerTitle: "Edit Post"
      }} />
    </Stack>
  )
}
