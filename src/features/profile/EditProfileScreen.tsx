import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";

type EditProfileProps = {
  navigation: any;
};

const EditProfileScreen: React.FC<EditProfileProps> = ({ navigation }) => {
  const [name, setName] = useState("Sharif");
  const [email, setEmail] = useState("sharif@email.com");
  const [avatar, setAvatar] = useState("https://i.pravatar.cc/200?img=12");

  const handleSave = () => {
    // For now, just show alert
    Alert.alert("Profile Updated", `Name: ${name}\nEmail: ${email}`);
    navigation.goBack(); // Back to ProfileScreen
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Edit Profile</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter name"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Enter email"
        keyboardType="email-address"
      />

      <Text style={styles.label}>Avatar URL</Text>
      <TextInput
        style={styles.input}
        value={avatar}
        onChangeText={setAvatar}
        placeholder="Enter avatar URL"
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center"
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    marginTop: 12
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12
  },
  saveBtn: {
    marginTop: 24,
    backgroundColor: "#ff4d6d",
    padding: 16,
    borderRadius: 8,
    alignItems: "center"
  },
  saveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold"
  }
});
