import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/AppNavigator";

import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import FontAwesome from "react-native-vector-icons/FontAwesome";

/* ✅ FIXED TYPE */
type ProfileScreenNavigationProp =
  NativeStackNavigationProp<RootStackParamList, "MyPage">;

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<ProfileScreenNavigationProp>();

  const user = {
    name: "Sharif Ashraf",
    language: "English",
    bio: "Passionate about coding, software development & problem-solving.",
    gender: "male",
    countryFlag: "https://flagcdn.com/w80/us.png",
    avatar: "https://i.pravatar.cc/150?img=12",
    following: 12,
    followers: 150,
    visitors: 35,
    stories: 5,
    dob: "2003.07.01",
    age: "23",
    location: "United States · Mountain View",
    keywords: ["beer", "SNS", "netflix"],
    personality: [
      "Introverted",
      "Laughs a lot",
      "Prefer planning things beforehand",
    ],
  };

  const handleSettingsPress = () => {
    navigation.navigate("Settings");
  };

  const handleEditProfile = () => {
    navigation.navigate("EditProfile");
  };

  const handleShopPress = () => {
    Alert.alert("Store", "Store screen not added yet");
  };

  const handlePremiumPress = () => {
    Alert.alert("Premium", "Manage your premium subscription");
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleSettingsPress}
            style={styles.settingsButton}
          >
            <Ionicons name="settings-outline" size={24} color="#555" />
          </TouchableOpacity>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />

            <Image
              source={{ uri: user.countryFlag }}
              style={styles.avatarFlag}
            />
          </View>

          <View style={styles.nameRow}>
            <Text style={styles.name}>{user.name}</Text>

            <Ionicons
              name={user.gender === "male" ? "male" : "female"}
              size={18}
              color="#2F80ED"
            />
          </View>

          <Text style={styles.language}>{user.language}</Text>
          <Text style={styles.bio}>{user.bio}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          {[
            { label: "Following", value: user.following },
            { label: "Followers", value: user.followers },
            { label: "Visitors", value: user.visitors },
            { label: "Story", value: user.stories },
          ].map((item, index) => (
            <View key={index} style={styles.statItem}>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.btn} onPress={handleShopPress}>
            <FontAwesome name="star-o" size={16} color="#000" />
            <Text style={styles.btnText}> Shop</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn} onPress={handlePremiumPress}>
            <Text style={styles.btnText}>My premium</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn} onPress={handleEditProfile}>
            <Text style={styles.btnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <TouchableOpacity style={styles.banner}>
          <Text style={styles.bannerText}>
            Free coins - Fill out a detail
          </Text>
        </TouchableOpacity>

        {/* Info */}
        <View style={styles.infoRow}>
          <View>
            <Text style={styles.infoLabel}>Date of Birth</Text>
            <Text style={styles.infoValue}>
              {user.dob}, {user.age}
            </Text>
          </View>

          <View>
            <Text style={styles.infoLabel}>Current location</Text>

            <View style={styles.locationRow}>
              <MaterialIcons name="location-on" size={16} color="#555" />
              <Text style={styles.infoValue}>{user.location}</Text>
            </View>
          </View>
        </View>

        {/* Keywords */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Keywords</Text>

          <View style={styles.tags}>
            {user.keywords.map((item, i) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Personality */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personality</Text>

          <View style={styles.tags}>
            {user.personality.map((item, i) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6" },
  scrollContent: { paddingBottom: 20 },

  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: 16,
    backgroundColor: "#fff",
  },

  settingsButton: { padding: 4 },

  avatarSection: {
    padding: 16,
    backgroundColor: "#fff",
    alignItems: "center",
  },

  avatarWrapper: { position: "relative", width: 90, height: 90 },

  avatar: { width: 90, height: 90, borderRadius: 45 },

  avatarFlag: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#fff",
  },

  nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },

  name: { fontSize: 18, fontWeight: "600" },

  language: { marginTop: 4, fontSize: 13, color: "#777" },

  bio: { marginTop: 8, color: "#555", textAlign: "center" },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 16,
  },

  statItem: { alignItems: "center" },

  statValue: { fontWeight: "700", fontSize: 16 },

  statLabel: { fontSize: 12, color: "#777" },

  buttonRow: { flexDirection: "row", gap: 8, padding: 16, backgroundColor: "#fff" },

  btn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },

  btnText: { fontSize: 13 },

  banner: {
    marginHorizontal: 16,
    backgroundColor: "#E9D5FF",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
  },

  bannerText: { color: "#6B21A8", textAlign: "center" },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#fff",
    marginTop: 12,
  },

  infoLabel: { fontSize: 12, color: "#777" },

  infoValue: { fontWeight: "600", marginTop: 4 },

  locationRow: { flexDirection: "row", alignItems: "center", gap: 4 },

  section: { backgroundColor: "#fff", marginTop: 12, padding: 16 },

  sectionTitle: { color: "#777", marginBottom: 8 },

  tags: { flexDirection: "row", flexWrap: "wrap", gap: 8 },

  tag: {
    backgroundColor: "#eee",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  tagText: { fontSize: 13, color: "#333" },
});