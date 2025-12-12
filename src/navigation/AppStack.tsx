// src/navigation/AppStack.tsx
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabs from "./AppNavigator";
import TasksScreen from "../screens/Task/TasksScreen";

import HomeScreen from "../screens/Home/HomeScreen";
import DashboardScreen from "../screens/Home/DashboardScreen";
import CommunityScreen from "../screens/Home/CommunityScreen";
import CreatePostScreen from "../screens/Home/CreatePostScreen";
import PostDetailsScreen from "../screens/Home/PostDetailsScreen";

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={BottomTabs} />
      <Stack.Screen name="Tasks" component={TasksScreen} />

      <Stack.Screen name="HomeDetail" component={HomeScreen} />
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Community" component={CommunityScreen} />

     
      <Stack.Screen
        name="CreatePost"
        component={CreatePostScreen}
        options={{ title: "Create Post" }}
      />
      <Stack.Screen
        name="PostDetails"
        component={PostDetailsScreen}
        options={{ title: "Post Details" }}
      />
    </Stack.Navigator>
  );
}
