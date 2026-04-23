import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

/* ---------------------- TYPES ---------------------- */

type Story = {
  id: string;
  name: string;
  avatar?: string;
  isMine?: boolean;
};

type Post = {
  id: string;
  author: string;
  flags: string;
  content: string;
  commentCount: number;
  likeCount: number;
};

/* ---------------------- STORY DATA ---------------------- */

const stories: Story[] = [
  { id: "0", name: "Your Story", isMine: true },
  { id: "1", name: "Definis" },
  { id: "2", name: "JINIYA" },
  { id: "3", name: "Rawan" },
  { id: "4", name: "Alex" },
];

/* ---------------------- POSTS DATA ---------------------- */

const posts: Post[] = [
  {
    id: "1",
    author: "Definis",
    flags: "🇳🇱 🇯🇵",
    content:
      "those reels of gorilla in amazement after witnessing magic ~lol",
    commentCount: 0,
    likeCount: 0,
  },
  {
    id: "2",
    author: "JINIYA",
    flags: "🇳🇱 🇯🇵",
    content: "kiss e'o ass✨",
    commentCount: 0,
    likeCount: 0,
  },
  {
    id: "3",
    author: "@Rawan",
    flags: "🇳🇱 🇯🇵",
    content: "رحت توأتي وجبت اهي مخبيني هواي",
    commentCount: 3,
    likeCount: 0,
  },
];

/* ---------------------- MAIN SCREEN ---------------------- */

export default function FeedScreen() {
  /* -------- STORY ITEM -------- */
  const renderStory = ({ item }: { item: Story }) => (
    <TouchableOpacity style={styles.storyItem}>
      <View style={styles.storyAvatar}>
        {item.isMine && (
          <View style={styles.addIcon}>
            <Text style={{ color: "#fff", fontSize: 12 }}>+</Text>
          </View>
        )}
      </View>
      <Text style={styles.storyName}>{item.name}</Text>
    </TouchableOpacity>
  );

  /* -------- POST ITEM -------- */
  const renderPost = ({ item }: { item: Post }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.authorRow}>
          <View style={styles.avatarPlaceholder} />
          <View>
            <Text style={styles.authorName}>{item.author}</Text>
            <Text style={styles.flags}>{item.flags}</Text>
          </View>
        </View>
        <Text style={styles.menuIcon}>⋯</Text>
      </View>

      <Text style={styles.content}>{item.content}</Text>

      <View style={styles.cardFooter}>
        <View style={styles.footerItem}>
          <Text style={styles.footerIcon}>💬</Text>
          <Text style={styles.footerCount}>{item.commentCount}</Text>
        </View>

        <View style={styles.footerItem}>
          <Text style={styles.footerIcon}>❤️</Text>
          <Text style={styles.footerCount}>{item.likeCount}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* STORY SECTION */}
      <View style={styles.storyContainer}>
        <Text style={styles.storyTitle}>Story</Text>

        <FlatList
          data={stories}
          renderItem={renderStory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {/* ALL / FOLLOW */}
      <View style={styles.topBar}>
        <Text style={styles.topBarButton}>All</Text>
        <Text style={styles.topBarButton}>Follow</Text>
      </View>

      {/* POSTS FEED */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPost}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

/* ---------------------- STYLES ---------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  /* STORY */

  storyContainer: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  storyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  storyItem: {
    alignItems: "center",
    marginHorizontal: 10,
  },

  storyAvatar: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },

  addIcon: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "#ff4d6d",
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  storyName: {
    marginTop: 6,
    fontSize: 12,
  },

  /* TOP BAR */

  topBar: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  topBarButton: {
    fontSize: 18,
    fontWeight: "600",
    marginRight: 20,
  },

  /* POSTS */

  card: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  authorRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ccc",
    marginRight: 12,
  },

  authorName: {
    fontWeight: "600",
  },

  flags: {
    fontSize: 13,
    color: "#555",
  },

  menuIcon: {
    fontSize: 18,
    color: "#888",
  },

  content: {
    marginTop: 10,
    fontSize: 15,
    color: "#1e1e1e",
  },

  cardFooter: {
    flexDirection: "row",
    marginTop: 12,
  },

  footerItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },

  footerIcon: {
    marginRight: 6,
  },

  footerCount: {
    color: "#666",
  },
});
