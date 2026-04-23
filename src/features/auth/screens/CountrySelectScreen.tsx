import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import CountrySelect from "react-native-country-select";
import type { ICountry } from "react-native-country-select";
import { useNavigation } from "@react-navigation/native";

export default function CountrySelectScreen() {
  const navigation = useNavigation<any>();
  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(null);
  const [visible, setVisible] = useState(false);

  const handleNext = () => {
    if (selectedCountry) {
      navigation.navigate("LanguageSelect", {
        country: selectedCountry.name?.common || selectedCountry.name?.official || "Unknown",
        countryCode: selectedCountry.cca2, // use cca2 instead of code
      });
    } else {
      Alert.alert("Please select a country"); // React Native alert
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Please tell me your nationality</Text>
      <Text style={styles.subtitle}>Nationality cannot be changed.</Text>

      <TouchableOpacity
        style={styles.selectButton}
        onPress={() => setVisible(true)}
      >
        {selectedCountry ? (
          <Text style={styles.selectedText}>
            {selectedCountry.flag} {selectedCountry.name?.common || selectedCountry.name?.official || "Unknown"}
          </Text>
        ) : (
          <Text style={styles.placeholderText}>Select your country</Text>
        )}
      </TouchableOpacity>

      <CountrySelect
        visible={visible}
        onClose={() => setVisible(false)}
        onSelect={(country: ICountry) => {
          setSelectedCountry(country);
          setVisible(false);
        }}
      />

      <TouchableOpacity
        style={[
          styles.nextButton,
          !selectedCountry && styles.nextButtonDisabled,
        ]}
        onPress={handleNext}
        disabled={!selectedCountry}
      >
        <Text style={styles.nextButtonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 24,
  },
  selectButton: {
    padding: 16,
    backgroundColor: "#f0f8ff",
    borderRadius: 12,
    marginBottom: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  placeholderText: {
    fontSize: 18,
    color: "#888",
  },
  selectedText: {
    fontSize: 18,
    fontWeight: "600",
  },
  nextButton: {
    backgroundColor: "#0066ff",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: "auto",
  },
  nextButtonDisabled: {
    backgroundColor: "#ccc",
  },
  nextButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});