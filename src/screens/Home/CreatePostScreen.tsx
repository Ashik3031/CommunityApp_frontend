import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CreatePostScreen({ navigation }: any) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const submitPost = async () => {
    const token = await AsyncStorage.getItem("TOKEN");

    await fetch("http://10.0.2.2:5000/api/community/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, content }),
    });

    navigation.goBack();
  };

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>Create Post</Text>

      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
      />

      <TextInput
        placeholder="Content"
        value={content}
        multiline
        onChangeText={setContent}
        style={{
          borderWidth: 1,
          padding: 10,
          height: 120,
          marginBottom: 20,
        }}
      />

      <TouchableOpacity
        onPress={submitPost}
        style={{ backgroundColor: "black", padding: 12, borderRadius: 8 }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Post</Text>
      </TouchableOpacity>
    </View>
  );
}
