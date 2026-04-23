// src/components/chat/ChatBubble.tsx
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import colors from '../../utils/colors';
import { formatDate } from '../../utils/formatDate';
import MessageStatus from './MessageStatus';

interface ChatBubbleProps {
  message: {
    id: string;
    text?: string;
    image?: string;
    audio?: string;
    senderId: string;
    timestamp: string | number | Date;
    status?: 'sent' | 'delivered' | 'read' | 'pending' | 'error';
    type: 'text' | 'image' | 'audio' | 'video';
  };
  isOwnMessage: boolean;
  onImagePress?: (imageUrl: string) => void;
  onAudioPress?: (audioUrl: string) => void;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  isOwnMessage,
  onImagePress,
  onAudioPress,
}) => {
  const renderContent = () => {
    switch (message.type) {
      case 'text':
        return <Text style={styles.text}>{message.text}</Text>;

      case 'image':
        return (
          <TouchableOpacity
            onPress={() => onImagePress?.(message.image!)}
            activeOpacity={0.8}
          >
            <Image
              source={{ uri: message.image }}
              style={styles.image}
              resizeMode="cover"
            />
          </TouchableOpacity>
        );

      case 'audio':
        return (
          <TouchableOpacity
            style={styles.audioContainer}
            onPress={() => onAudioPress?.(message.audio!)}
          >
            <View style={styles.audioWave} />
            <Text style={styles.audioText}>Voice message</Text>
          </TouchableOpacity>
        );

      default:
        return null;
    }
  };

  return (
    <View
      style={[
        styles.container,
        isOwnMessage ? styles.ownMessageContainer : styles.otherMessageContainer,
      ]}
    >
      <View
        style={[
          styles.bubble,
          isOwnMessage ? styles.ownBubble : styles.otherBubble,
          message.type === 'image' && styles.imageBubble,
        ]}
      >
        {renderContent()}

        <View style={styles.metadata}>
          <Text style={styles.time}>
            {formatDate(message.timestamp, 'time')}
          </Text>
          {isOwnMessage && message.status && (
            <MessageStatus status={message.status} />
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
    paddingHorizontal: 12,
  },
  ownMessageContainer: {
    alignItems: 'flex-end',
  },
  otherMessageContainer: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 18,
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  ownBubble: {
    backgroundColor: colors.chatBubbleMe,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: colors.chatBubbleOther,
    borderBottomLeftRadius: 4,
  },
  imageBubble: {
    padding: 4,
  },
  text: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 22,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 12,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  time: {
    fontSize: 11,
    color: colors.gray500,
    marginRight: 4,
  },
  audioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    minWidth: 150,
  },
  audioWave: {
    width: 40,
    height: 20,
    backgroundColor: colors.gray300,
    borderRadius: 10,
    marginRight: 8,
  },
  audioText: {
    fontSize: 14,
    color: colors.text,
  },
});

export default ChatBubble;  