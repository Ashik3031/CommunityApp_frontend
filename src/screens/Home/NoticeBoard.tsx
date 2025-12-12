import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";

export default function NoticeBoard() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotices = async () => {
    try {
      const res = await fetch("http://10.0.2.2:5000/api/home/notices");
      const data = await res.json();
      setNotices(data.notices || []);
    } catch (err) {
      console.log("Notice fetch error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  if (loading) return <ActivityIndicator />;

  return (
    <View>
      {notices.map((item: any, i: number) => (
        <View key={i} style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.body}>{item.description}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f4f4f4",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  title: { fontWeight: "700", fontSize: 16 },
  body: { marginTop: 5, color: "#555" },
});
