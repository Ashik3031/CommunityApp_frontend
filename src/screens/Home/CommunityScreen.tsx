import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Image,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CommunityScreen({ navigation }: any) {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 📌 Load posts from backend
 const loadPosts = async () => {
  try {
    const token = await AsyncStorage.getItem("TOKEN");

    const res = await fetch("http://10.0.2.2:5000/api/community/posts", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setPosts(data.posts || []);
  } catch (err) {
    console.log("Error loading posts:", err);
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
};


  // 📌 Pull to refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadPosts();
  }, []);

  useEffect(() => {
    loadPosts();
  }, []);

  // 📌 Like post
  const likePost = async (postId: string) => {
    const token = await AsyncStorage.getItem("TOKEN");
    await fetch(`http://10.0.2.2:5000/api/community/${postId}/like`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    // Update UI without reloading entire list
    setPosts((prev) =>
      prev.map((p) =>
        p._id === postId
          ? { ...p, likes: [...(p.likes || []), "temp"] } // fake add like for instant UI update
          : p
      )
    );
  };

  const renderPost = ({ item }: any) => (
    <View
      style={{
        padding: 16,
        borderWidth: 1,
        borderRadius: 10,
        marginBottom: 16,
        borderColor: "#ddd",
        backgroundColor: "#fff",
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>{item.title}</Text>
      <Text style={{ marginTop: 6, color: "#444" }}>{item.content}</Text>

      {item.image ? (
        <Image
          source={{ uri: item.image }}
          style={{
            height: 180,
            marginTop: 10,
            borderRadius: 10,
            backgroundColor: "#eee",
          }}
        />
      ) : null}

      <Text style={{ marginTop: 10, color: "#777" }}>
        Posted by: {item.user?.name || "Unknown"}
      </Text>

      {/* Like Button */}
      <TouchableOpacity
        onPress={() => likePost(item._id)}
        style={{
          marginTop: 12,
          paddingVertical: 8,
          paddingHorizontal: 12,
          backgroundColor: "black",
          borderRadius: 8,
          alignSelf: "flex-start",
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>
          ❤️ {item.likes?.length || 0} Likes
        </Text>
      </TouchableOpacity>

      {/* View Comments */}
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("PostDetails", { postId: item._id })
        }
        style={{ marginTop: 8 }}
      >
        <Text style={{ color: "blue", fontSize: 15 }}>View Comments →</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#f8f8f8" }}>
      {/* Create Post */}
      <TouchableOpacity
        onPress={() => navigation.navigate("CreatePost")}
        style={{
          backgroundColor: "black",
          padding: 14,
          borderRadius: 10,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: "white", textAlign: "center", fontSize: 16 }}>
          + Create New Post
        </Text>
      </TouchableOpacity>

      {/* Loading */}
      {loading ? (
        <ActivityIndicator size="large" />
      ) : posts.length === 0 ? (
        <View style={{ marginTop: 50, alignItems: "center" }}>
          <Text style={{ fontSize: 18, color: "#777" }}>
            No posts yet. Create one!
          </Text>
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item: any) => item._id}
          renderItem={renderPost}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
}
