import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Message {
id: string;
text: string;
senderId: string;
receiverId: string;
createdAt: string;
status?: 'sent' | 'delivered' | 'seen';
}

interface ChatState {
messages: Message[];
typingUsers: string[];
loading: boolean;
}

const initialState: ChatState = {
messages: [],
typingUsers: [],
loading: false,
};

const chatSlice = createSlice({
name: 'chat',
initialState,
reducers: {

setMessages: (state, action: PayloadAction<Message[]>) => {
      state.messages = action.payload;
    },

    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
    },

    updateMessageStatus: (
      state,
      action: PayloadAction<{ id: string; status: 'sent' | 'delivered' | 'seen' }>
    ) => {
      const message = state.messages.find(m => m.id === action.payload.id);
      if (message) {
        message.status = action.payload.status;
      }
    },

    setTyping: (state, action: PayloadAction<string>) => {
      if (!state.typingUsers.includes(action.payload)) {
        state.typingUsers.push(action.payload);
      }
    },

    removeTyping: (state, action: PayloadAction<string>) => {
      state.typingUsers = state.typingUsers.filter(
        user => user !== action.payload
      );
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    clearChat: (state) => {
      state.messages = [];
    },
  },
});

export const {
  setMessages,
  addMessage,
  updateMessageStatus,
  setTyping,
  removeTyping,
  setLoading,
  clearChat,
} = chatSlice.actions;

export default chatSlice.reducer;