// src/components/chat/DateSeparator.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../../utils/colors'; // ✅ Fixed import
import { formatDate } from '../../utils/formatDate';

interface DateSeparatorProps {
  date: Date | string | number;
}

const DateSeparator: React.FC<DateSeparatorProps> = ({ date }) => {
  // Use 'date' type (simple date string)
  const formattedDate = formatDate(date, 'date');

  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <Text style={styles.text}>{formattedDate}</Text>
      <View style={styles.line} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.gray300,
  },
  text: {
    marginHorizontal: 12,
    fontSize: 12,
    color: colors.gray600,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
});

export default DateSeparator;