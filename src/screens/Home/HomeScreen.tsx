import React, { useState, useEffect } from "react";
import {
  ScrollView,
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import QuickActions from "./QuickActions";
import NoticeBoard from "./NoticeBoard";
import EventsList from "./EventsList";
import spacing from "../../theme/spacing";
import { useAuth } from "../../context/AuthContext";

export default function HomeScreen() {
  const { logout } = useAuth();

  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Fetch user details
  const fetchProfile = async () => {
    try {
      const token = await AsyncStorage.getItem("TOKEN");
      const res = await fetch("http://10.0.2.2:5000/api/auth/me", {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      return data.user;
    } catch (err) {
      console.log("Profile fetch error:", err);
      return null;
    }
  };

  useEffect(() => {
    (async () => {
      const user = await fetchProfile();
      setProfile(user);
      setLoading(false);
    })();
  }, []);

  return (
    <ScrollView style={{ padding: spacing.md }}>
      <View style={styles.container}>
        {loading ? (
          <ActivityIndicator size="large" />
        ) : (
          <>
            <Text style={styles.title}>
              Welcome {profile?.name ? profile.name : ""}
            </Text>
            <Text style={styles.sub}>Email: {profile?.email}</Text>

            <TouchableOpacity onPress={logout} style={styles.btn}>
              <Text style={{ color: "white" }}>Logout</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <Text style={styles.section}>Quick Actions</Text>
      <QuickActions />

      <Text style={styles.section}>Community Notices</Text>
      <NoticeBoard />

      <Text style={styles.section}>Upcoming Events</Text>
      <EventsList />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 26, fontWeight: "700" },
  sub: { marginTop: 6, color: "#555" },
  btn: {
    marginTop: 20,
    backgroundColor: "black",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  section: {
    fontSize: 20,
    fontWeight: "700",
    marginVertical: spacing.md,
  },
});
