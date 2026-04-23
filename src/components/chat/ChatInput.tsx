// src/components/chat/ChatInput.tsx
import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import colors from '../../utils/colors'; // ✅ Fixed import

interface ChatInputProps {
  onSendText: (text: string) => void;
  onSendImage?: () => void;
  onStartVoice?: () => void;
  onTyping?: (isTyping: boolean) => void;
  disabled?: boolean;
  placeholder?: string;
}

const ChatInput: React.FC<ChatInputProps> = ({
  onSendText,
  onSendImage,
  onStartVoice,
  onTyping,
  disabled = false,
  placeholder = 'Type a message...',
}) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleTextChange = (text: string) => {
    setMessage(text);

    // Typing indicator logic
    if (text.length > 0 && !isTyping) {
      setIsTyping(true);
      onTyping?.(true);
    } else if (text.length === 0 && isTyping) {
      setIsTyping(false);
      onTyping?.(false);
    }
  };

  const handleSend = () => {
    if (message.trim().length > 0) {
      onSendText(message.trim());
      setMessage('');

      if (isTyping) {
        setIsTyping(false);
        onTyping?.(false);
      }
    }
  };

  const handleVoicePress = () => {
    onStartVoice?.();
  };

  const handleImagePress = () => {
    onSendImage?.();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.attachButton}
        onPress={handleImagePress}
        disabled={disabled}
      >
        <Icon name="add" size={24} color={colors.primary} />
      </TouchableOpacity>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={handleTextChange}
          placeholder={placeholder}
          placeholderTextColor={colors.gray400 || '#B0B0B0'} // fallback color
          multiline
          maxLength={1000}
          editable={!disabled}
          onBlur={() => Keyboard.dismiss()}
        />
      </View>

      {message.trim().length > 0 ? (
        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSend}
          disabled={disabled}
        >
          <Icon name="send" size={24} color={colors.white} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.voiceButton}
          onPress={handleVoicePress}
          disabled={disabled}
        >
          <Icon name="mic" size={24} color={colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray200 || '#E5E5E5', // fallback
  },
  attachButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray100 || '#F0F0F0', // fallback
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  inputContainer: {
    flex: 1,
    minHeight: 40,
    maxHeight: 120,
    borderRadius: 20,
    backgroundColor: colors.gray100 || '#F0F0F0',
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 10 : 8,
    marginRight: 8,
  },
  input: {
    fontSize: 16,
    color: colors.text,
    padding: 0,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  voiceButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray100 || '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatInput;