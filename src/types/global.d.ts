// Global Type Declarations

export {};

declare global {

// Navigation Params
type RootStackParamList = {
Welcome: undefined;
Login: undefined;
Signup: undefined;
Home: undefined;
Chat: { userId: string };
Profile: { userId: string };
};

// Generic API Response
interface ApiResponse<T> {
success: boolean;
data?: T;
message?: string;
}

// User Type
interface User {
id: string;
name: string;
email?: string;
avatar?: string;
status?: string;
}

// Message Type
interface Message {
id: string;
text: string;
senderId: string;
receiverId: string;
createdAt: string;
status?: "sent" | "delivered" | "seen";
image?: string;
voice?: string;
}

}