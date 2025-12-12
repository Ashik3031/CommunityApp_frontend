import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PostDetailsScreen({ route }: any) {
  const { postId } = route.params;
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");

  const loadPost = async () => {
    const res = await fetch("http://10.0.2.2:5000/api/community/posts");
    const data = await res.json();
    const found = data.posts.find((p: any) => p._id === postId);
    setPost(found || null);
  };

  const addComment = async () => {
    const token = await AsyncStorage.getItem("TOKEN");

    await fetch(`http://10.0.2.2:5000/api/community/posts/${postId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text: comment }),
    });

    setComment("");
    loadPost();
  };

  useEffect(() => {
    loadPost();
  }, []);

  if (!post) return <Text>Loading...</Text>;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>{post.title}</Text>
      <Text style={{ marginTop: 6 }}>{post.content}</Text>

      <Text style={{ marginTop: 20, fontSize: 18, fontWeight: "bold" }}>
        Comments
      </Text>

      <FlatList
        style={{ marginTop: 10 }}
        data={post.comments}
        keyExtractor={(item: any) => item._id}
        renderItem={({ item }: any) => (
          <View style={{ padding: 10, borderBottomWidth: 1 }}>
            <Text style={{ fontWeight: "bold" }}>{item.user?.name}</Text>
            <Text>{item.text}</Text>
          </View>
        )}
      />

      <TextInput
        placeholder="Write a comment..."
        value={comment}
        onChangeText={setComment}
        style={{
          borderWidth: 1,
          padding: 10,
          marginTop: 10,
          marginBottom: 10,
        }}
      />

      <TouchableOpacity
        onPress={addComment}
        style={{
          backgroundColor: "black",
          padding: 12,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Comment</Text>
      </TouchableOpacity>
    </View>
  );
}
