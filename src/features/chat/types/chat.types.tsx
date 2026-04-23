export interface Chat {
    id: string;
name?: string;
isGroup: boolean;

participants: ChatParticipant[];

lastMessage?: LastMessage;

createdAt: number;
updatedAt?: number;
}

export interface ChatParticipant {
userId: string;
username: string;
avatar?: string;
}

export interface LastMessage {
id: string;
text?: string;
senderId: string;
createdAt: number;
type: "text" | "image" | "voice";
}

export interface ChatState {
chats: Chat[];
activeChat?: Chat;
loading: boolean;
}