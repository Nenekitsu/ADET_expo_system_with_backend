import axios from "@/api/axios";
import Card from "@/src/components/card";
import { Post, storageUrl } from "@/src/lib/utils";
import { router, useFocusEffect } from "expo-router";
import { Plus } from "lucide-react-native";
import { useCallback, useState } from "react";
import { FlatList, Pressable, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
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

  // Reload every time this screen comes into view (also after delete or edit)
  useFocusEffect(useCallback(() => { getPosts(); }, []));

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <Text className="p-4 text-2xl font-bold">Home</Text>

      <FlatList
        data={posts}
        keyExtractor={(post) => String(post.id)}
        refreshing={loading}
        onRefresh={getPosts}
        contentContainerStyle={{ padding: 12, gap: 12, paddingBottom: 100 }}
        ListEmptyComponent={
          <Text className="mt-10 text-center text-gray-500">
            {loading ? "Loading posts..." : "No posts yet. Tap + to create one!"}
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push({ pathname: "/posts/[id]", params: { id: item.id } })}>
            <Card
              title={item.title}
              description={item.description}
              image={storageUrl(item.image)}
            />
          </Pressable>
        )}
      />

      <TouchableOpacity
        className="absolute bottom-6 right-6 h-14 w-14 items-center justify-center rounded-full bg-[#e60023]"
        onPress={() => router.push("/posts/create")}
      >
        <Plus color="#fff" size={28} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
