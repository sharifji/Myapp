import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function LanguageLevelScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const [level, setLevel] = useState("");

  const handleNext = () => {
    navigation.navigate("ProfileSetup", {
      country: route.params.country,
      language: route.params.language,
      level,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Language Level</Text>

      <TextInput
        placeholder="Beginner / Intermediate / Expert"
        style={styles.input}
        value={level}
        onChangeText={setLevel}
      />

      <Button title="Next" onPress={handleNext} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, marginBottom: 20 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 20,
    borderRadius: 8,
  },
});
