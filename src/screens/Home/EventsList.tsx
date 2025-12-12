import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const res = await fetch("http://10.0.2.2:5000/api/home/events");
      const data = await res.json();
      setEvents(data.events || []);
    } catch (err) {
      console.log("Event fetch error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (loading) return <ActivityIndicator />;

  return (
    <View>
      {events.map((event: any, idx: number) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.date}>Date: {event.date}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#eee",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  title: { fontWeight: "700", fontSize: 16 },
  date: { marginTop: 5, color: "#333" },
});
