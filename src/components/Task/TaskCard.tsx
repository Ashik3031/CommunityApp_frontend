import React from "react";
import { View, Text, StyleSheet } from "react-native";

type TaskCardProps = {
  title: string;
  description: string;
  status: "pending" | "completed" | "overdue";
  date: string;
};

const statusColors = {
  pending: "#FFA500",
  completed: "#4CAF50",
  overdue: "#FF3B30",
};

export const TaskCard = ({ title, description, status, date }: TaskCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{title}</Text>
        <Text style={[styles.status, { backgroundColor: statusColors[status] }]}>
          {status.toUpperCase()}
        </Text>
      </View>

      <Text style={styles.description}>{description}</Text>

      <Text style={styles.date}>📅 {date}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
  },
  status: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    color: "#fff",
    fontSize: 12,
  },
  description: {
    marginBottom: 8,
    color: "#555",
  },
  date: {
    color: "#333",
    fontWeight: "600",
  },
});
