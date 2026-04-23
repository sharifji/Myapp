import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// Import auth screens
import WelcomeScreen from "../features/auth/screens/WelcomeScreen";
import LoginScreen from "../features/auth/screens/LoginScreen";
import SignupOptionScreen from "../features/auth/screens/SignupOptionScreen";
import CountrySelectScreen from "../features/auth/screens/CountrySelectScreen";
import LanguageSelectScreen from "../features/auth/screens/LanguageSelectScreen";
import LanguageLevelScreen from "../features/auth/screens/LanguageLevelScreen";
import ProfileSetupScreen from "../features/auth/screens/ProfileSetupScreen";

// Import profile screens
import MyPageScreen from "../features/profile/MyPageScreen";
import EditProfileScreen from "../features/profile/EditProfileScreen";
import UserProfileScreen from "../features/profile/UserProfileScreen";

// Import tab screens
import HomeScreen from "../features/home/HomeScreen";
import FindFriendsScreen from "../features/friends/FindFriendsScreen";
import StoryScreen from "../features/stories/StoryScreen";
import ChattingScreen from "../features/chat/screens/ChattingScreen";
import SettingsScreen from "../features/settings/SettingsScreen";

// Import navigators
import ChatStackNavigator from "./ChatStackNavigator";

// Import custom tab bar
import BottomTabBar from "../components/BottomTabBar";

export type RootStackParamList = {
  MainTabs: undefined;
  ChatStack: undefined;
  Welcome: undefined;
  Login: undefined;
  SignupOption: undefined;
  CountrySelect: { user: any } | undefined;
  LanguageSelect: undefined;
  LanguageLevel: undefined;
  ProfileSetup: undefined;
  MyPage: undefined;
  EditProfile: undefined;
  UserProfile: undefined;
  Settings: undefined;
  Story: undefined;
  FindFriends: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  FindFriends: undefined;
  Story: undefined;
  Chatting: undefined;
  MyPage: undefined;
  // Settings is removed from tabs - it will be in the stack navigator
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="FindFriends" component={FindFriendsScreen} />
      <Tab.Screen name="Story" component={StoryScreen} />
      <Tab.Screen name="Chatting" component={ChattingScreen} />
      <Tab.Screen name="MyPage" component={MyPageScreen} />
      {/* Settings screen removed from tabs - it will be accessible from MyPage or other screens */}
    </Tab.Navigator>
  );
};

const AppNavigator: React.FC = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="ChatStack" component={ChatStackNavigator} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignupOption" component={SignupOptionScreen} />
      <Stack.Screen name="CountrySelect" component={CountrySelectScreen} />
      <Stack.Screen name="LanguageSelect" component={LanguageSelectScreen} />
      <Stack.Screen name="LanguageLevel" component={LanguageLevelScreen} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="UserProfile" component={UserProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Story" component={StoryScreen} />
      <Stack.Screen name="FindFriends" component={FindFriendsScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;