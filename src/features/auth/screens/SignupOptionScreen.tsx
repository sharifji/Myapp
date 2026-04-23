import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function SignupOptionScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <Button
        title="Signup with Email"
        onPress={() => navigation.navigate("Signup")} // Change to Signup screen
      />

      <View style={{ height: 20 }} />

      <Button
        title="Signup with Google"
        onPress={() => navigation.navigate("CountrySelect")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 22, marginBottom: 20, textAlign: "center" },
});