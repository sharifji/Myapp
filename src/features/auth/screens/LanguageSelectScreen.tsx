import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useNavigation, useRoute } from "@react-navigation/native";
import ISO6391 from "iso-639-1";

export default function LanguageSelectScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");

  // Load all languages dynamically
  const allLanguages = ISO6391.getAllNames().map((name) => ({
    label: name,
    value: name,
  }));

  // Language level options
  const LEVEL_OPTIONS = [
    { label: "Beginner", value: "Beginner" },
    { label: "Intermediate", value: "Intermediate" },
    { label: "Advanced", value: "Advanced" },
    { label: "Expert", value: "Expert" },
  ];

  const handleNext = () => {
    if (!selectedLanguage) {
      Alert.alert("Select language", "Please choose a language first.");
      return;
    }

    if (!selectedLevel) {
      Alert.alert("Select level", "Please choose your language level.");
      return;
    }

    navigation.navigate("ProfileSetup", {
      country: route.params?.country,
      language: selectedLanguage,
      level: selectedLevel,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Language & Level</Text>

      {/* LANGUAGE DROPDOWN */}
      <Text style={styles.label}>Select Language</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedLanguage}
          onValueChange={(itemValue) => setSelectedLanguage(itemValue)}
        >
          <Picker.Item label="Select a language..." value="" />
          {allLanguages.map((lang) => (
            <Picker.Item key={lang.value} label={lang.label} value={lang.value} />
          ))}
        </Picker>
      </View>

      {/* LEVEL DROPDOWN */}
      <Text style={styles.label}>Select Level</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedLevel}
          onValueChange={(itemValue) => setSelectedLevel(itemValue)}
        >
          <Picker.Item label="Select level..." value="" />
          {LEVEL_OPTIONS.map((lvl) => (
            <Picker.Item key={lvl.value} label={lvl.label} value={lvl.value} />
          ))}
        </Picker>
      </View>

      <TouchableOpacity
        style={[
          styles.button,
          (!selectedLanguage || !selectedLevel) && styles.buttonDisabled,
        ]}
        onPress={handleNext}
        disabled={!selectedLanguage || !selectedLevel}
      >
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 25,
    fontWeight: "bold",
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    fontWeight: "600",
  },
  pickerContainer: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#ccc",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#0066cc",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonDisabled: {
    backgroundColor: "#aaa",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
