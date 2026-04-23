import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";

/* ---------------- TYPES ---------------- */

type User = {
  id: string;
  name: string;
  languages: string[];
  extraLanguages: number;
  message: string;
  avatar: string;
  online: boolean;
  lastActive: string;
  countryFlag: string;
};

/* ---------------- DATA ---------------- */

const users: User[] = [
  {
    id: "1",
    name: "NeoDas",
    languages: ["EN", "HI", "JA"],
    extraLanguages: 2,
    message: "",
    avatar: "https://i.pravatar.cc/150?img=1",
    online: true,
    lastActive: "Just now",
    countryFlag: "🇮🇳",
  },
  {
    id: "2",
    name: "Yuki",
    languages: ["JA", "EN", "KO"],
    extraLanguages: 1,
    message: "こんにちは",
    avatar: "https://i.pravatar.cc/150?img=5",
    online: false,
    lastActive: "2h ago",
    countryFlag: "🇯🇵",
  },
];

const filters: string[] = ["Country", "Language", "Age", "Location"];
const tabs: string[] = ["All", "Possible Matches", "My surroundings"];

export default function FindFriendsScreen() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (filter: string) => {
    if (activeFilters.includes(filter)) {
      setActiveFilters(activeFilters.filter((f) => f !== filter));
    } else {
      setActiveFilters([...activeFilters, filter]);
    }
  };

  const renderUser = ({ item }: { item: User }) => (
    <TouchableOpacity style={styles.userCard} activeOpacity={0.7}>
      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />

        {/* Flag */}
        <View style={styles.flagBadge}>
          <Text style={styles.flagText}>{item.countryFlag}</Text>
        </View>
      </View>

      {/* User Info */}
      <View style={styles.userInfo}>
        <Text style={styles.name}>{item.name}</Text>

        <View style={styles.languagesContainer}>
          {item.languages.map((lang: string, index: number) => (
            <View key={index} style={styles.languageBadge}>
              <Text style={styles.languageText}>{lang}</Text>
            </View>
          ))}
        </View>

        {item.message ? (
          <Text style={styles.message} numberOfLines={1}>
            {item.message}
          </Text>
        ) : null}
      </View>

      {/* Right Section */}
      <View style={styles.rightSection}>
        {item.online ? (
          <View style={styles.onlineDot} />
        ) : (
          <Text style={styles.lastActiveText}>{item.lastActive}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f7f7" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Find Friends</Text>

        <TouchableOpacity style={styles.notificationWrapper}>
          <Text style={styles.notificationIcon}>🔔</Text>
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab: string) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={styles.tabWrapper}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>

            {activeTab === tab && <View style={styles.activeTabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        {filters.map((filter: string) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterButton,
              activeFilters.includes(filter) && styles.activeFilterButton,
            ]}
            onPress={() => toggleFilter(filter)}
          >
            <Text
              style={[
                styles.filterText,
                activeFilters.includes(filter) && styles.activeFilterText,
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Users List */}
      <FlatList
        data={users}
        keyExtractor={(item: User) => item.id}
        renderItem={renderUser}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  backIcon: {
    fontSize: 24,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
  },

  notificationWrapper: {
    position: "relative",
  },

  notificationIcon: {
    fontSize: 22,
  },

  notificationBadge: {
    position: "absolute",
    top: 0,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "red",
  },

  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  tabWrapper: {
    marginRight: 24,
  },

  tabText: {
    fontSize: 15,
    color: "#888",
  },

  activeTabText: {
    color: "#333",
    fontWeight: "600",
  },

  activeTabIndicator: {
    height: 3,
    backgroundColor: "#3b82f6",
    borderRadius: 3,
    marginTop: 4,
  },

  filtersContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  filterButton: {
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },

  activeFilterButton: {
    backgroundColor: "#3b82f6",
  },

  filterText: {
    fontSize: 12,
    color: "#666",
  },

  activeFilterText: {
    color: "#fff",
  },

  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },

  userCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
    elevation: 3,
  },

  avatarContainer: {
    position: "relative",
    marginRight: 12,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },

  flagBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },

  flagText: {
    fontSize: 10,
  },

  userInfo: {
    flex: 1,
  },

  name: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },

  languagesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 4,
  },

  languageBadge: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 4,
    marginBottom: 2,
  },

  languageText: {
    fontSize: 11,
    color: "#666",
  },

  message: {
    fontSize: 13,
    color: "#666",
  },

  rightSection: {
    alignItems: "flex-end",
    justifyContent: "center",
  },

  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#3b82f6",
  },

  lastActiveText: {
    fontSize: 10,
    color: "#999",
  },
});