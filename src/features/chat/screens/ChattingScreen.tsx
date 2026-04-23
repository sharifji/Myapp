import React from "react";
import { View, StyleSheet } from "react-native";
import Header from "../../../components/common/Header";
import ChatScreen from "./ChatScreen";

const ChattingScreen = () => {
  return (
    <View style={styles.container}>
      <Header title="Chat" />
      <ChatScreen />
    </View>
  );
};

export default ChattingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});