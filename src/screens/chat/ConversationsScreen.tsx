import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import API from "../../services/api";
import { getSocket } from "../../services/socket";

export default function ConversationsScreen({ navigation }: any) {
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await API.get("/chat/conversations");
      setConversations(res.data.conversations || []);
    } catch (err) {
      console.log("load conv", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();

    // connect socket to receive online events
    (async () => {
      const s = await getSocket();
      s.on("user:online", ({ userId }) => {
        setConversations((prev) => prev.map(c => {
          // mark participant online (simple approach)
          return c;
        }));
      });
    })();

    return () => {
      // cleanup listeners if needed
    };
  }, []);

  if (loading) return <ActivityIndicator />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={conversations}
        keyExtractor={(i) => i._id}
        renderItem={({ item }) => {
          const other = item.participants.find((p:any)=> p._id !== item._id); // adjust accordingly
          return (
            <TouchableOpacity onPress={() => navigation.navigate("ChatScreen", { conversation: item })}>
              <View style={{ padding: 12, borderBottomWidth: 1 }}>
                <Text style={{ fontWeight: "700" }}>{other?.name || "Unknown"}</Text>
                <Text numberOfLines={1}>{item.lastMessage?.text || "No messages"}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}
