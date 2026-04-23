import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../../lib/firebase";

export const useSendMessage = (chatId: string, userId: string) => {

const sendMessage = async (text: string) => {
if (!text.trim()) return;

    try {
      await addDoc(collection(db, "chats", chatId, "messages"), {
        text,
        senderId: userId,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Send message error:", error);
    }
  };

  return { sendMessage };
};