import storage from "@react-native-firebase/storage";

export const uploadImage = async (uri: string, fileName: string) => {
try {
const reference = storage().ref(`chatImages/${fileName}`);

await reference.putFile(uri);

    const url = await reference.getDownloadURL();

    return url;
  } catch (error) {
    console.log("Image upload error:", error);
    throw error;
  }
};