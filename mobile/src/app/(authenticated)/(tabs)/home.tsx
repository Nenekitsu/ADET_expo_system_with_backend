import axios from "@/api/axios";
import { useAuth } from "@/contexts/auth-context";
import { useTheme } from "@/contexts/theme-context";
import Card from "@/src/components/card";
import ScreenBackground from "@/src/components/screen-background";
import GradientText from "@/src/components/gradient-text";
import { confirmAction, isEdited, notify, Post, storageUrl } from "@/src/lib/utils";
import { router, useFocusEffect } from "expo-router";
import { Pencil, Trash2 } from "lucide-react-native";
import { useCallback, useState } from "react";
import { FlatList, Pressable, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const { width } = useWindowDimensions();
  const cardWidth = Math.min(width - 24, 680);
  const muted = isDark ? '#a1a1aa' : '#71717a';

  const getPosts = async () => {
    setLoading(true);
    try { const { data } = await axios.get("/post"); setPosts(data?.posts ?? []); }
    catch (error) { console.log(error); }
    finally { setLoading(false); }
  };
  useFocusEffect(useCallback(() => { getPosts(); }, []));

  const removePost = (id: number) => confirmAction("Delete post", "Are you sure you want to delete this post?", async () => {
    try { await axios.delete(`/post/${id}`); setPosts(prev => prev.filter(p => p.id !== id)); }
    catch (e: any) { notify("Error", e.response?.data?.message ?? "Could not delete the post."); }
  });

  return <ScreenBackground><SafeAreaView style={{ flex: 1, backgroundColor: 'transparent' }} edges={["top"]}>
    <View style={{ width: cardWidth, alignSelf: 'center', paddingHorizontal: 12, paddingTop: 8, paddingBottom: 10, gap: 12 }}>
      <GradientText text="Home" />
    </View>
    <FlatList data={posts} keyExtractor={post => String(post.id)} refreshing={loading} onRefresh={getPosts}
      contentContainerStyle={{ paddingHorizontal: 12, paddingTop: 8, paddingBottom: 28, alignItems: 'center', gap: 14, flexGrow: 1 }}
      ListEmptyComponent={<Text style={{ marginTop: 50, textAlign: 'center', color: muted }}>{loading ? "Loading posts..." : "No posts yet. Create the first post!"}</Text>}
      renderItem={({ item }) => {
        const mine = item.user_id === user?.id;
        return <View style={{ width: cardWidth, maxWidth: 680, overflow: 'hidden', borderRadius: 18, backgroundColor: isDark ? 'rgba(35,32,60,0.88)' : 'rgba(255,255,255,0.78)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.78)', shadowColor: '#6554B5', shadowOpacity: 0.14, shadowRadius: 16, shadowOffset: { width: 0, height: 7 }, elevation: 4 }}>
          <Pressable onPress={() => router.push({ pathname: "/posts/[id]", params: { id: item.id } })}>
            <Card title={item.title} description={item.description} image={storageUrl(item.image)} author={item.user?.name} edited={isEdited(item)}
              actions={mine ? <View className="flex-row items-center gap-4"><TouchableOpacity accessibilityLabel="Edit post" onPress={() => router.push({ pathname: "/posts/edit/[id]", params: { id: item.id } })}><Pencil size={19} color={muted}/></TouchableOpacity><TouchableOpacity accessibilityLabel="Delete post" onPress={() => removePost(item.id)}><Trash2 size={19} color="#7657E8"/></TouchableOpacity></View> : undefined} />
          </Pressable>
        </View>;
      }}
    />
  </SafeAreaView></ScreenBackground>;
}
