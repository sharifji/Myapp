import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import  colors  from '../../utils/colors';

interface TypingIndicatorProps {
  isTyping?: boolean;
  usernames?: string[];
}

const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  isTyping = true,
  usernames = []
}) => {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isTyping) {
      const animation = (dot: Animated.Value, delay: number) => {
        return Animated.loop(
          Animated.sequence([
            Animated.timing(dot, {
              toValue: 1,
              duration: 400,
              delay,
              useNativeDriver: true,
            }),
            Animated.timing(dot, {
              toValue: 0,
              duration: 400,
              useNativeDriver: true,
            }),
          ])
        );
      };

      Animated.parallel([
        animation(dot1, 0),
        animation(dot2, 200),
        animation(dot3, 400),
      ]).start();
    }
  }, [isTyping]);

  if (!isTyping) return null;

  const getTypingText = () => {
    if (usernames.length === 0) return 'Someone is typing';
    if (usernames.length === 1) return `${usernames[0]} is typing`;
    if (usernames.length === 2) return `${usernames[0]} and ${usernames[1]} are typing`;
    return `${usernames[0]} and ${usernames.length - 1} others are typing`;
  };

  const dotStyle = (dot: Animated.Value) => ({
    transform: [{
      translateY: dot.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0, -5, 0],
      }),
    }],
  });

  return (
    <View style={styles.container}>
      <View style={styles.bubble}>
        <View style={styles.dotsContainer}>
          <Animated.View style={[styles.dot, dotStyle(dot1)]} />
          <Animated.View style={[styles.dot, dotStyle(dot2)]} />
          <Animated.View style={[styles.dot, dotStyle(dot3)]} />
        </View>
      </View>
      <Text style={styles.text}>{getTypingText()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  bubble: {
    backgroundColor: colors.gray200,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 8,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.gray600,
    marginHorizontal: 2,
  },
  text: {
    fontSize: 12,
    color: colors.gray600,
    fontStyle: 'italic',
  },
});

export default TypingIndicator;