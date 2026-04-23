import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ChatScreen from "../features/chat/screens/ChatScreen";
import ChattingScreen from "../features/chat/screens/ChattingScreen";

const Stack = createNativeStackNavigator();

const ChatStackNavigator = () => {
  return (
    <Stack.Navigator>

      <Stack.Screen
        name="Chats"
        component={ChatScreen}
        options={{ title: "Chats" }}
      />

      <Stack.Screen
        name="Chatting"
        component={ChattingScreen}
        options={{ title: "Chat" }}
      />

    </Stack.Navigator>
  );
};

export default ChatStackNavigator;