import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

type EventCardProps = {
  title: string;
  date: string;
  location: string;
  tag: String | "free" | "paid" | "members";
  image: any;
};

const tagColors = {
  free: "#4CAF50",
  paid: "#FF9800",
  members: "#3F51B5",
};

export const EventCard = ({ title, date, location, tag, image }: EventCardProps) => {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.title}>{title}</Text>
          <Text style={[styles.tag, { backgroundColor: tagColors[tag] }]}>
            {tag.toUpperCase()}
          </Text>
        </View>

        <Text style={styles.detail}>📅 {date}</Text>
        <Text style={styles.detail}>📍 {location}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 240,
    marginRight: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 120,
  },
  content: {
    padding: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    flex: 1,
    marginRight: 4,
  },
  tag: {
    color: "#fff",
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  detail: {
    marginTop: 4,
    color: "#555",
  },
});
