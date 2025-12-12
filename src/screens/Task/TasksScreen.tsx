import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { tasks } from "../../Data/task";
import { TaskCard } from "../../components/Task/TaskCard";

const TasksScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Tasks</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            title={item.title}
            description={item.description}
            status={item.status as "pending" | "completed" | "overdue"}
            date={item.date}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default TasksScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F8F8F8",
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
});