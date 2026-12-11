import axios from "@/api/axios";
import { useAuth } from "@/contexts/auth-context";
import Card from "@/src/components/card";
import { confirmAction, isEdited, notify, Post, storageUrl } from "@/src/lib/utils";
import { router, useFocusEffect } from "expo-router";
import { Pencil, Trash2 } from "lucide-react-native";
import { useCallback, useState } from "react";
import { FlatList, Pressable, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  const getPosts = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/post");
      setPosts(data?.posts ?? []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Reload every time this screen comes into view (also after create, edit or delete)
  useFocusEffect(useCallback(() => { getPosts(); }, []));

  const removePost = (id: number) =>
    confirmAction("Delete post", "Are you sure you want to delete this post?", async () => {
      try {
        await axios.delete(`/post/${id}`);
        setPosts((prev) => prev.filter((p) => p.id !== id));
      } catch (e: any) {
        notify("Error", e.response?.data?.message ?? "Could not delete the post.");
      }
    });

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <Text className="p-4 text-2xl font-bold">Home</Text>

      <FlatList
        data={posts}
        keyExtractor={(post) => String(post.id)}
        refreshing={loading}
        onRefresh={getPosts}
        contentContainerStyle={{ padding: 12, gap: 12, paddingBottom: 24 }}
        ListEmptyComponent={
          <Text className="mt-10 text-center text-gray-500">
            {loading ? "Loading posts..." : "No posts yet. Tap Create to add one!"}
          </Text>
        }
        renderItem={({ item }) => {
          const mine = item.user_id === user?.id; // edit and delete only on your own posts

          return (
            <Pressable onPress={() => router.push({ pathname: "/posts/[id]", params: { id: item.id } })}>
              <Card
                title={item.title}
                description={item.description}
                image={storageUrl(item.image)}
                author={item.user?.name}
                edited={isEdited(item)}
                actions={
                  mine ? (
                    <View className="flex-row gap-4">
                      <TouchableOpacity onPress={() => router.push({ pathname: "/posts/edit/[id]", params: { id: item.id } })}>
                        <Pencil size={20} color="#111" />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => removePost(item.id)}>
                        <Trash2 size={20} color="#e60023" />
                      </TouchableOpacity>
                    </View>
                  ) : undefined
                }
              />
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}
