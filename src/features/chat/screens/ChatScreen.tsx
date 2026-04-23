import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import ChatInput from "./ChatInput";

interface Message {
  id: string;
  text: string;
}

const ChatScreen = () => {
  const [messages, setMessages] = React.useState<Message[]>([]);

  const handleSend = (text: string) => {
    const newMessage = {
      id: Date.now().toString(),
      text
    };

    setMessages(prev => [newMessage, ...prev]);
  };

  return (
    <View style={styles.container}>

      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        inverted
        renderItem={({ item }) => (
          <View style={styles.message}>
            <Text>{item.text}</Text>
          </View>
        )}
      />

      <ChatInput onSend={handleSend} />

    </View>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  message: {
    backgroundColor: "#e5e5ea",
    margin: 10,
    padding: 10,
    borderRadius: 10,
    alignSelf: "flex-start"
  }
});