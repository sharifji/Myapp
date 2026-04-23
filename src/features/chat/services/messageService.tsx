import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../../../lib/firebase";

export const sendMessage = async (
chatId: string,
senderId: string,
text: string
) => {
try {
await addDoc(collection(db, "chats", chatId, "messages"), {
      senderId,
      text,
      createdAt: new Date(),
    });
  } catch (error) {
    console.log("Send message error:", error);
    throw error;
  }
};

export const getMessages = async (chatId: string) => {
  try {
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt", "asc")
    );

    const snapshot = await getDocs(q);

    const messages: any[] = [];

    snapshot.forEach((doc) => {
      messages.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return messages;
  } catch (error) {
    console.log("Get messages error:", error);
    throw error;
  }
};