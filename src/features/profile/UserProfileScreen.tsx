import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal
} from "react-native";

type User = {
  id: string;
  name: string;
  age: number;
  bio: string;
  image: string;
};

type UserProfileProps = {
  navigation: any;
  route: { params: { user: User } };
};

const UserProfileScreen: React.FC<UserProfileProps> = ({ navigation, route }) => {
  const { user } = route.params;

  const [imageVisible, setImageVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* User Image */}
      <TouchableOpacity onPress={() => setImageVisible(true)}>
        <Image source={{ uri: user.image }} style={styles.avatar} />
      </TouchableOpacity>

      {/* User Info */}
      <Text style={styles.name}>
        {user.name}, {user.age}
      </Text>
      <Text style={styles.bio}>{user.bio}</Text>

      {/* Action Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.btnText}>Add Friend</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.msgBtn}
          onPress={() => navigation.navigate("ChatList")}
        >
          <Text style={styles.btnText}>Message</Text>
        </TouchableOpacity>
      </View>

      {/* Full Screen Image Modal */}
      <Modal visible={imageVisible} transparent={true}>
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.closeArea}
            onPress={() => setImageVisible(false)}
          >
            <Image
              source={{ uri: user.image }}
              style={styles.fullImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default UserProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff"
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8
  },
  bio: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
    textAlign: "center"
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%"
  },
  addBtn: {
    flex: 1,
    backgroundColor: "#ff4d6d",
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
    alignItems: "center"
  },
  msgBtn: {
    flex: 1,
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 8,
    marginLeft: 10,
    alignItems: "center"
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center"
  },
  fullImage: {
    width: "100%",
    height: "100%"
  },
  closeArea: {
    flex: 1,
    width: "100%"
  }
});
