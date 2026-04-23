import { useEffect, useState } from "react";
import { doc, setDoc, onSnapshot } from "firebase/firestore";
import { db } from "../../../lib/firebase";

export const useTypingStatus = (chatId: string, userId: string) => {
const [isTyping, setIsTyping] = useState(false);

const updateTyping = async (typing: boolean) => {
await setDoc(
      doc(db, "chats", chatId, "typing", userId),
      { typing },
      { merge: true }
    );
  };

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "chats", chatId, "typing", userId),
      snapshot => {
        if (snapshot.exists()) {
          setIsTyping(snapshot.data().typing);
        }
      }
    );

    return () => unsubscribe();
  }, [chatId, userId]);

  return { isTyping, updateTyping };
};