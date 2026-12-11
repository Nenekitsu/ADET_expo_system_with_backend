import axios from "@/api/axios";
import { useAuth } from "@/contexts/auth-context";
import Card from "@/src/components/card";
import ScreenBackground from "@/src/components/screen-background";
import { confirmAction, isEdited, notify, Post, storageUrl } from "@/src/lib/utils";
import { router, useFocusEffect } from "expo-router";
import { LayoutGrid, List, Pencil, Trash2 } from "lucide-react-native";
import { useCallback, useMemo, useState } from "react";
import { FlatList, Pressable, Text, TextInput, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search } from "lucide-react-native";

export default function Home() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [myPostsOnly, setMyPostsOnly] = useState(false);
  const { width } = useWindowDimensions();
  const cardWidth = Math.min(width - 24, 680);
  const gap = 10;
  const gridWidth = (cardWidth - gap) / 2;
  const muted = '#FFFFFF';

  const visiblePosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = posts.filter(post => {
      const matchesOwner = !myPostsOnly || post.user_id === user?.id;
      const matchesSearch = !normalizedQuery || `${post.title} ${post.description} ${post.user?.name ?? ''}`.toLowerCase().includes(normalizedQuery);
      return matchesOwner && matchesSearch;
    });
    return showAll ? filtered : filtered.slice(0, 4);
  }, [myPostsOnly, posts, query, showAll, user?.id]);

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
      <Text style={{ color: '#FFFFFF', fontSize: 34, fontWeight: '900', letterSpacing: -0.8 }}>Home</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)', backgroundColor: 'rgba(255,255,255,0.16)', paddingHorizontal: 16 }}>
        <Search color={muted} size={19} />
        <TextInput value={query} onChangeText={setQuery} placeholder="Search posts..." placeholderTextColor="rgba(255,255,255,0.72)" style={{ flex: 1, minHeight: 52, color: '#FFFFFF', fontSize: 16 }} />
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <TouchableOpacity onPress={() => { setMyPostsOnly(true); setShowAll(false); }} style={{ flex: 1, minHeight: 54, borderRadius: 28, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, backgroundColor: myPostsOnly ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.28)' }}>
          <LayoutGrid color="#FFFFFF" size={21} />
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 16 }}>My Post</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setMyPostsOnly(false); setShowAll(true); }} style={{ flex: 1, minHeight: 54, borderRadius: 28, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, backgroundColor: !myPostsOnly && showAll ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.28)' }}>
          <List color="#FFFFFF" size={22} />
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 16 }}>See All</Text>
        </TouchableOpacity>
      </View>
    </View>
    <FlatList data={visiblePosts} key={showAll ? 'gallery' : 'list'} keyExtractor={post => String(post.id)} numColumns={showAll ? 2 : 1} refreshing={loading} onRefresh={getPosts}
      contentContainerStyle={{ paddingHorizontal: 12, paddingTop: 8, paddingBottom: 28, gap, flexGrow: 1 }}
      columnWrapperStyle={showAll ? { gap } : undefined}
      ListEmptyComponent={<Text style={{ width: cardWidth, marginTop: 50, textAlign: 'center', color: muted }}>{loading ? "Loading posts..." : "No posts found."}</Text>}
      renderItem={({ item }) => {
        const mine = item.user_id === user?.id;
        return <View style={{ width: showAll ? gridWidth : cardWidth, overflow: 'hidden', borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)', shadowColor: '#31090D', shadowOpacity: 0.22, shadowRadius: 16, shadowOffset: { width: 0, height: 7 }, elevation: 4 }}>
          <Pressable onPress={() => router.push({ pathname: "/posts/[id]", params: { id: item.id } })}>
            <Card title={item.title} description={item.description} image={storageUrl(item.image)} author={item.user?.name} edited={isEdited(item)} surface="glass"
              compact={showAll}
              actions={mine ? <View className="flex-row items-center gap-2"><TouchableOpacity accessibilityLabel="Edit post" onPress={() => router.push({ pathname: "/posts/edit/[id]", params: { id: item.id } })}><Pencil size={15} color={muted}/></TouchableOpacity><TouchableOpacity accessibilityLabel="Delete post" onPress={() => removePost(item.id)}><Trash2 size={15} color="#EF4444"/></TouchableOpacity></View> : undefined} />
          </Pressable>
        </View>;
      }}
    />
  </SafeAreaView></ScreenBackground>;
}
