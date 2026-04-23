import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Alert,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../navigation/AppNavigator";

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "MainTabs"
>;

type Friend = {
  id: string;
  name: string;
  country: string;
  languages: string[];
  image?: string;
};

const recommendedFriends: Friend[] = [
  {
    id: "1",
    name: "NeoDas",
    country: "🇰🇷",
    languages: ["KO", "EN", "JA"],
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: "2",
    name: "AnnaLisa",
    country: "🇯🇵",
    languages: ["JA", "EN"],
  },
  {
    id: "3",
    name: "MarkZ",
    country: "🇺🇸",
    languages: ["EN"],
    image: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    id: "4",
    name: "SaraK",
    country: "🇰🇷",
    languages: ["KO", "EN"],
  },
  {
    id: "5",
    name: "Yuki",
    country: "🇯🇵",
    languages: ["JA", "EN", "KO"],
    image: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    id: "6",
    name: "Maria",
    country: "🇪🇸",
    languages: ["ES", "EN"],
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
];

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const handleNotificationPress = () => {
    Alert.alert("Notifications", "Notifications coming soon!");
  };

  const handleFollowPress = (friendName: string) => {
    Alert.alert("Follow", `You followed ${friendName}`);
  };

  const handleWavePress = (friendName: string) => {
    Alert.alert("Wave 👋", `You waved at ${friendName}`);
  };

  const handleFriendPress = (friend: Friend) => {
    Alert.alert(friend.name, "Profile screen coming soon");
  };

  const handleFindFriendsPress = () => {
    Alert.alert("Find Friends", "Feature coming soon");
  };

  const renderFriendCard = ({ item }: { item: Friend }) => {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => handleFriendPress(item)}
        activeOpacity={0.7}
      >
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.profileImage} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>👤</Text>
          </View>
        )}

        <View style={styles.nameRow}>
          <Text style={styles.username}>{item.name}</Text>
          <Text style={styles.countryFlag}>{item.country}</Text>
        </View>

        <Text style={styles.languages}>{item.languages.join(", ")}</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.followButton}
            onPress={() => handleFollowPress(item.name)}
          >
            <Text style={styles.followButtonText}>Follow</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.handButton}
            onPress={() => handleWavePress(item.name)}
          >
            <Text style={styles.handButtonText}>👋</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Deepline</Text>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.findFriendsButton}
            onPress={handleFindFriendsPress}
          >
            <Text style={styles.findFriendsText}>Find Friends</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.bellContainer}
            onPress={handleNotificationPress}
          >
            <Text style={styles.bellIcon}>🔔</Text>
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Recommended Friends 😎</Text>

      <FlatList
        data={recommendedFriends}
        keyExtractor={(item) => item.id}
        renderItem={renderFriendCard}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 12,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 0.5,
    borderBottomColor: "#e0e0e0",
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#3498db",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  findFriendsButton: {
    backgroundColor: "#f0f8ff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#3498db",
  },
  findFriendsText: {
    color: "#3498db",
    fontSize: 12,
    fontWeight: "600",
  },
  bellContainer: {
    position: "relative",
    padding: 4,
  },
  bellIcon: {
    fontSize: 24,
  },
  notificationDot: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ff4d6d",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 12,
    color: "#333",
    paddingHorizontal: 4,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    margin: 6,
    padding: 12,
    elevation: 4,
  },
  profileImage: {
    width: "100%",
    height: 130,
    borderRadius: 12,
    marginBottom: 8,
  },
  placeholderImage: {
    width: "100%",
    height: 130,
    borderRadius: 12,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  placeholderText: {
    fontSize: 40,
    color: "#b0b0b0",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  username: {
    fontWeight: "700",
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  countryFlag: {
    fontSize: 16,
    marginLeft: 4,
  },
  languages: {
    fontSize: 12,
    color: "#666",
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 6,
  },
  followButton: {
    flex: 1,
    backgroundColor: "#3498db",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  followButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },
  handButton: {
    width: 40,
    backgroundColor: "#f8f9fa",
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
  },
  handButtonText: {
    fontSize: 16,
  },
  columnWrapper: {
    justifyContent: "space-between",
  },
  listContent: {
    paddingBottom: 20,
  },
});