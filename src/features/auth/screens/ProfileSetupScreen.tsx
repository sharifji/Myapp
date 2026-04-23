import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  Dimensions,
  Platform,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { supabase } from "../../../lib/supabase"; // ✅ fix: import your supabase client correctly
import { launchImageLibrary } from "react-native-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";

const { width } = Dimensions.get("window");

export default function ProfileSetupScreen() {
  const route = useRoute<any>();

  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [dob, setDob] = useState<Date | null>(null);
  const [gender, setGender] = useState<"Male" | "Female" | "">("");
  const [image, setImage] = useState<string | null>(null); // local uri
  const [showDate, setShowDate] = useState(false);

  // IMAGE PICKER
  const pickImage = () => {
    launchImageLibrary(
      {
        mediaType: "photo",
        quality: 0.7,
        includeBase64: false,
        selectionLimit: 1,
      },
      (response) => {
        if (response.didCancel) {
          console.log("User cancelled image picker");
        } else if (response.errorCode) {
          Alert.alert("Error", response.errorMessage || "Something went wrong");
        } else if (response.assets && response.assets.length > 0) {
          const asset = response.assets[0];
          if (asset.uri) {
            setImage(asset.uri);
          }
        }
      }
    );
  };

  // DATE PICKER
  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDate(false);
    if (selectedDate) setDob(selectedDate);
  };

  // SUBMIT
  const handleSubmit = async () => {
    if (!username || !bio || !dob || !gender) {
      Alert.alert("Missing info", "Sab fields fill karo");
      return;
    }

    const { country, language, level } = route.params || {};

    const { error } = await supabase.from("users").insert([
      {
        username: username.trim(),
        bio,
        dob: dob.toISOString(),
        gender,
        country,
        language,
        level,
        profile_image: image, // Note: this is still local URI; upload to supabase storage for production
      },
    ]);

    if (error) {
      Alert.alert("Error", "User save nahi ho raha");
      console.log(error);
    } else {
      Alert.alert("Success", "Profile created successfully");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Complete Your Profile</Text>

      {/* PROFILE IMAGE */}
      <TouchableOpacity style={styles.profilePicContainer} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.profileImage} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={{ fontSize: 40 }}>📸</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* USERNAME */}
      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter username"
        value={username}
        onChangeText={setUsername}
      />

      {/* BIO */}
      <Text style={styles.label}>Bio</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Write something about yourself"
        value={bio}
        onChangeText={setBio}
        multiline
      />

      {/* DOB */}
      <Text style={styles.label}>Date of Birth</Text>
      <TouchableOpacity
        style={styles.selectButton}
        onPress={() => setShowDate(Platform.OS === "ios" ? true : !showDate)}
      >
        <Text style={dob ? styles.selectedText : styles.placeholderText}>
          {dob ? dob.toDateString() : "Select Date"}
        </Text>
      </TouchableOpacity>

      {showDate && (
        <DateTimePicker
          value={dob || new Date(2000, 0, 1)}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={onChangeDate}
        />
      )}

      {/* GENDER */}
      <Text style={styles.label}>Gender</Text>
      <View style={styles.genderContainer}>
        <TouchableOpacity
          style={[
            styles.genderButton,
            gender === "Male" && styles.genderButtonSelected,
          ]}
          onPress={() => setGender("Male")}
        >
          <Text style={styles.genderText}>Male ♂</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.genderButton,
            gender === "Female" && styles.genderButtonSelected,
          ]}
          onPress={() => setGender("Female")}
        >
          <Text style={styles.genderText}>Female ♀</Text>
        </TouchableOpacity>
      </View>

      {/* SUBMIT */}
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Complete Signup</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 24 },
  headerText: {
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 30,
    marginTop: 20,
  },
  profilePicContainer: {
    alignItems: "center",
    marginBottom: 25,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  placeholderImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  label: { fontSize: 16, marginBottom: 6, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    backgroundColor: "#fafafa",
  },
  selectButton: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 16,
    backgroundColor: "#fafafa",
    marginBottom: 20,
  },
  placeholderText: { color: "#999" },
  selectedText: { color: "#333" },
  genderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  genderButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    marginHorizontal: 6,
  },
  genderButtonSelected: {
    borderColor: "#0066ff",
    backgroundColor: "#e6f0ff",
  },
  genderText: { fontSize: 16 },
  submitButton: {
    backgroundColor: "#0066ff",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});