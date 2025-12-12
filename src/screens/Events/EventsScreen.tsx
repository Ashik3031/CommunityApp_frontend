import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { events } from "../../data/events";
import { EventCard } from "../../components/events/eventsCard";

const EventsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Upcoming Events</Text>

      <FlatList
        data={events}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EventCard
            title={item.title}
            date={item.date}
            location={item.location}
            image={item.image}
            tag={item.tag}
          />
        )}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default EventsScreen;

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
