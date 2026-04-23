export type MessageType =
| "text"
| "image"
| "voice"
| "system";

export interface Message {
id: string;

chatId: string;

senderId: string;

text?: string;

mediaUrl?: string;

type: MessageType;

createdAt: number;

seenBy?: string[];

status?: MessageStatus;
}

export type MessageStatus =
| "sending"
| "sent"
| "delivered"
| "seen";

export interface SendMessagePayload {
chatId: string;
senderId: string;
text?: string;
mediaUrl?: string;
type: MessageType;
}