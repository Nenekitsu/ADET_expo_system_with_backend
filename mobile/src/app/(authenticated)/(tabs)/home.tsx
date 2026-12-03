import axios from "@/api/axios";
import Button from "@/src/components/button";
import Card from "@/src/components/card";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, View } from 'react-native';

type PostProps = {
  id: number;
  title: string;
  description: string;
  image: string;
}

export default function Home() {
  const [posts, setPosts] = useState<PostProps[]>()
  const [loading, setLoading] = useState(false)

  const getPost = async () => {
    setLoading(true)
    try {
      const { data } = await axios.get('/post')

      setPosts(data?.posts)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useFocusEffect(useCallback(() => {
    getPost()
  }, []))

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-6">
      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <View className="flex-1 gap-4">
          <Button label="Add Post" onPress={() => router.push('/posts/create')} />
          {posts?.map((post) => (
            <Pressable key={post.id} onPress={() => router.push({
              pathname: '/posts/[id]',
              params: { id: post.id }
            })}>
              <Card title={post.title} description={post.description} image={`${process.env.EXPO_PUBLIC_API_URL}/storage/${post.image}`} />
            </Pressable>
          ))}
        </View>
      )}
    </ScrollView>
  )
}