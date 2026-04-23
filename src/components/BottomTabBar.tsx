// src/components/BottomTabBar.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type TabBarProps = {
  state: any;
  descriptors: any;
  navigation: any;
};

const BottomTabBar: React.FC<TabBarProps> = ({ state, descriptors, navigation }) => {
  const route = useRoute();

  // Define your tabs based on the header menu items
  const tabs = [
    { name: 'Home', icon: 'home-outline', activeIcon: 'home', label: 'Home' },
    { name: 'FindFriends', icon: 'people-outline', activeIcon: 'people', label: 'Find' },
    { name: 'Story', icon: 'book-outline', activeIcon: 'book', label: 'Story' },
    { name: 'Chatting', icon: 'chatbubble-outline', activeIcon: 'chatbubble', label: 'Chat' },
    { name: 'MyPage', icon: 'person-outline', activeIcon: 'person', label: 'Profile' },
  ];

  return (
    <View style={styles.tabBarContainer}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel !== undefined
          ? options.tabBarLabel
          : options.title !== undefined
          ? options.title
          : route.name;

        const isFocused = state.index === index;
        const tabConfig = tabs.find(tab => tab.name === route.name) || tabs[0];

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={index}
            style={styles.tabItem}
            onPress={onPress}
            activeOpacity={0.7}
          >
            <Icon
              name={isFocused ? tabConfig.activeIcon : tabConfig.icon}
              size={24}
              color={isFocused ? '#3498db' : '#8e8e93'}
            />
            <Text style={[
              styles.tabLabel,
              { color: isFocused ? '#3498db' : '#8e8e93' }
            ]}>
              {tabConfig.label}
            </Text>

            {/* Notification badge for Chat tab */}
            {route.name === 'Chatting' && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    height: 60,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 2,
    fontWeight: '500',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 20,
    backgroundColor: '#ff4d6d',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: '#ffffff',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default BottomTabBar;