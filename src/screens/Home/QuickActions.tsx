import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

const items = [
  { label: "Dashboard" },
  { label: "Community" },
  { label: "Tasks" },
  { label: "Events" },
];

export default function QuickActions() {
  return (
    <View style={styles.container}>
      {items.map((item, i) => (
        <TouchableOpacity key={i} style={styles.actionBox}>
          <Text style={styles.actionText}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  actionBox: {
    width: "48%",
    backgroundColor: "#000",
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
  },
  actionText: {
    color: "white",
    fontWeight: "600",
    textAlign: "center",
  },
});
