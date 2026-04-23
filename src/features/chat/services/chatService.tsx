import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../lib/firebase";

export const createChat = async (userId1: string, userId2: string) => {
try {
const chatRef = await addDoc(collection(db, "chats"), {
users: [userId1, userId2],
createdAt: new Date(),
    });

    return chatRef.id;
  } catch (error) {
    console.log("Create chat error:", error);
    throw error;
  }
};

export const getUserChats = async (userId: string) => {
  try {
    const q = query(collection(db, "chats"), where("users", "array-contains", userId));
    const querySnapshot = await getDocs(q);

    const chats: any[] = [];

    querySnapshot.forEach((doc) => {
      chats.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return chats;
  } catch (error) {
    console.log("Get chats error:", error);
    throw error;
  }
};