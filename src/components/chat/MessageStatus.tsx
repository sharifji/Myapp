// src/components/chat/MessageStatus.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import colors from '../../utils/colors'; // ✅ Correct default import

interface MessageStatusProps {
  status: 'sent' | 'delivered' | 'read' | 'pending' | 'error';
  size?: number;
}

const MessageStatus: React.FC<MessageStatusProps> = ({ status, size = 16 }) => {
  const getStatusIcon = () => {
    switch (status) {
      case 'sent':
        return <Icon name="check" size={size} color={colors.gray500} />;

      case 'delivered':
        return (
          <View style={styles.doubleCheck}>
            <Icon name="check" size={size} color={colors.gray500} />
            <Icon name="check" size={size} color={colors.gray500} style={styles.secondCheck} />
          </View>
        );

      case 'read':
        return (
          <View style={styles.doubleCheck}>
            <Icon name="check" size={size} color={colors.primary} />
            <Icon name="check" size={size} color={colors.primary} style={styles.secondCheck} />
          </View>
        );

      case 'pending':
        return <Icon name="access-time" size={size} color={colors.gray500} />;

      case 'error':
        return <Icon name="error-outline" size={size} color={colors.danger} />;

      default:
        return null;
    }
  };

  return <View style={styles.container}>{getStatusIcon()}</View>;
};

const styles = StyleSheet.create({
  container: {
    marginLeft: 4,
  },
  doubleCheck: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  secondCheck: {
    marginLeft: -8,
  },
});

export default MessageStatus;