import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../features/home/HomeScreen";
import ChatScreen from "../features/chat/screens/ChatScreen";
import MyPageScreen from "../features/profile/MyPageScreen";
import SettingsScreen from "../features/settings/SettingsScreen";

const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Chat"
        component={ChatScreen}
      />

      <Tab.Screen
        name="Profile"
        component={MyPageScreen}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
      />

    </Tab.Navigator>
  );
};

export default MainTabNavigator;