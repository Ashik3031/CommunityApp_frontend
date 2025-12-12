// ChatScreen.tsx (React Native)
import React, { useEffect, useRef, useState } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import API from "../../services/api";
import { getSocket } from "../../services/socket";

export default function ChatScreen({ route, navigation }: any) {
  const { conversation, me } = route.params; // pass me (user) from parent
  const meId = me._id;
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState("");
  const [typingFrom, setTypingFrom] = useState(null);
  const flatRef = useRef<FlatList>(null);
  const socketRef = useRef<any>(null);

  const loadMessages = async (page = 1) => {
    try {
      const res = await API.get(`/chat/conversations/${conversation._id}/messages?page=${page}`);
      setMessages(res.data.messages || []);
      // scroll after load
      setTimeout(() => flatRef.current?.scrollToEnd?.({ animated: true }), 50);
    } catch (err) {
      console.log("load messages", err);
    }
  };

  useEffect(() => {
    loadMessages();

    (async () => {
      const s = await getSocket();
      socketRef.current = s;

      // join the convo room (server side join: conversation)
      s.emit("join:conversation", { conversationId: conversation._id });

      s.on("message:receive", ({ message }) => {
        // ensure message belongs to this conversation
        if (message.conversation.toString() === conversation._id.toString()) {
          setMessages((p) => {
            const exists = p.find(m => m._id === message._id);
            if (exists) return p;
            return [...p, message];
          });
          setTimeout(() => flatRef.current?.scrollToEnd?.({ animated: true }), 50);
        }
      });

      s.on("message:status", ({ messageId, status }) => {
        setMessages((prev) => prev.map(m => m._id === messageId ? { ...m, status } : m));
      });

      s.on("typing", ({ from }) => {
        if (from === meId) return;
        setTypingFrom(from);
        // hide after 2s
        setTimeout(() => setTypingFrom(null), 2000);
      });
    })();

    return () => {
      const s = socketRef.current;
      if (s) {
        s.off("message:receive");
        s.off("message:status");
        s.off("typing");
        // optionally leave room
        s.emit("leave:conversation", { conversationId: conversation._id });
      }
    };
  }, []);

  const sendMessage = async () => {
    if (!text.trim()) return;
    const s = await getSocket();

    // optimistic
    const tmpId = `tmp-${Date.now()}`;
    const tempMsg = {
      _id: tmpId,
      text,
      from: { _id: meId, name: me.name },
      status: "sending",
      createdAt: new Date().toISOString(),
      conversation: conversation._id,
    };
    setMessages((p) => [...p, tempMsg]);
    setText("");
    setTimeout(() => flatRef.current?.scrollToEnd?.({ animated: true }), 50);

    const other = conversation.participants.find((p:any) => p._id !== meId);
    s.emit("message:send", { to: other._id, text, conversationId: conversation._id }, (ack:any) => {
      if (ack?.success) {
        // replace tmp with real message (preserve ordering)
        setMessages((prev) => prev.map(m => m._id === tmpId ? ack.message : m));
      } else {
        // mark as failed
        setMessages(prev => prev.map(m => m._id === tmpId ? { ...m, status: "failed" } : m));
      }
    });
  };

  // send typing indicator
  const onChangeText = async (val) => {
    setText(val);
    const s = await getSocket();
    const other = conversation.participants.find((p:any) => p._id !== meId);
    s.emit("typing", { to: other._id, conversationId: conversation._id });
  };

  return (
    <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==="ios"?"padding":"height"}>
      <FlatList
        data={messages}
        ref={flatRef}
        keyExtractor={(i:any)=>i._id}
        renderItem={({ item }) => (
          <View style={{
            alignSelf: item.from._id === meId ? "flex-end" : "flex-start",
            backgroundColor: item.from._id === meId ? "#000" : "#eee",
            padding:8, margin:6, borderRadius:8, maxWidth: "80%"
          }}>
            <Text style={{ color: item.from._id === meId ? "#fff" : "#000" }}>{item.text}</Text>
            <Text style={{ fontSize: 10, color: "#666" }}>{item.status}</Text>
          </View>
        )}
      />
      {typingFrom && <Text style={{ paddingLeft: 12 }}>{typingFrom === meId ? null : "Typing..."}</Text>}
      <View style={{ flexDirection: "row", padding: 8 }}>
        <TextInput value={text} onChangeText={onChangeText} placeholder="Type a message" style={{ flex:1, borderWidth:1, borderRadius: 20, padding:8 }} />
        <TouchableOpacity onPress={sendMessage} style={{ backgroundColor: "black", padding:12, borderRadius:20, marginLeft:8 }}>
          <Text style={{ color: "white" }}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
