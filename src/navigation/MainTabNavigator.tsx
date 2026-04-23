import React from "react";
                                import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

                                import HomeScreen from "../features/home/HomeScreen";
                                import FindFriendsScreen from "../features/friends/FindFriendsScreen";
                                import StoryScreen from "../features/stories/StoryScreen";
                                import MyPageScreen from "../features/profile/MyPageScreen";
                                import SettingsScreen from "../features/settings/SettingsScreen";

                                const Tab = createBottomTabNavigator();

                                const MainTabNavigator = () => {
                                  return (
                                    <Tab.Navigator screenOptions={{ headerShown: false }}>

                                      <Tab.Screen
                                        name="Home"
                                        component={HomeScreen}
                                      />

                                      <Tab.Screen
                                        name="Friends"
                                        component={FindFriendsScreen}
                                      />

                                      <Tab.Screen
                                        name="Stories"
                                        component={StoryScreen}
                                      />

                                      <Tab.Screen
                                        name="Profile"
                                        component={MyPageScreen}
                                      />

                                      <Tab.Screen
                                        name="Settings"
                                        component={SettingsScreen}
                                      />

                                    </Tab.Navigator>
                                  );
                                };

                                export default MainTabNavigator;