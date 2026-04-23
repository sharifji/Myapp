import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator'; // ✅ fixed path

import Ionicons from 'react-native-vector-icons/Ionicons';

type SettingsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Settings'>;

interface SettingsItemProps {
  icon: React.ReactNode;
  label: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
}

const SettingsItem: React.FC<SettingsItemProps> = ({ icon, label, onPress, rightElement }) => (
  <TouchableOpacity style={styles.settingsItem} onPress={onPress} disabled={!onPress}>
    <View style={styles.settingsItemLeft}>
      {icon}
      <Text style={styles.settingsItemLabel}>{label}</Text>
    </View>
    {rightElement || <Ionicons name="chevron-forward" size={20} color="#999" />}
  </TouchableOpacity>
);

interface SectionHeaderProps {
  title: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionHeaderText}>{title}</Text>
  </View>
);

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const [showLanguageNotice, setShowLanguageNotice] = useState(true);
  const [appSettingsEnabled, setAppSettingsEnabled] = useState(true);
  const [premiumEnabled, setPremiumEnabled] = useState(true);

  const handleLanguageChange = () => {
    Alert.alert(
      'Change Language',
      'Change to device setting language?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'OK', onPress: () => console.log('Language changed to device setting') },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Log Out', style: 'destructive', onPress: () => navigation.navigate('Welcome') },
      ]
    );
  };

  const handleNoticePress = () => Alert.alert('Notice', 'No new notices');
  const handleInquiriesPress = () => Alert.alert('Inquiries', 'Contact support at support@example.com');
  const handleAccountManagement = () => Alert.alert('Account Management', 'Manage your account settings');
  const handleLanguageSettings = () => Alert.alert('Language Settings', 'Select your preferred language');
  const handleBlockedUsers = () => Alert.alert('Blocked Users', 'No blocked users');
  const handleLocation = () => Alert.alert('My Location', 'Share your location settings');
  const handleMyActivities = () => Alert.alert('My Activities', 'View your recent activities');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Language Notice */}
        {showLanguageNotice && (
          <View style={styles.noticeContainer}>
            <View style={styles.noticeContent}>
              <Text style={styles.noticeText}>
                [Notice] Please let us know if there is an incorrect translation or awkward grammar in the text in the app!
              </Text>
              <TouchableOpacity style={styles.languageChangeButton} onPress={handleLanguageChange}>
                <Ionicons name="globe-outline" size={16} color="#0066CC" />
                <Text style={styles.languageChangeText}>Change to device setting language</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => setShowLanguageNotice(false)} style={styles.noticeClose}>
              <Ionicons name="close" size={20} color="#0066CC" />
            </TouchableOpacity>
          </View>
        )}

        {/* Account Settings */}
        <SectionHeader title="Account Settings" />
        <View style={styles.section}>
          <SettingsItem
            icon={<Ionicons name="person-outline" size={22} color="#666" />}
            label="Account Management"
            onPress={handleAccountManagement}
          />
        </View>

        {/* User Configuration */}
        <SectionHeader title="User Configuration" />
        <View style={styles.section}>
          <View style={styles.settingsItem}>
            <View style={styles.settingsItemLeft}>
              <Ionicons name="settings-outline" size={22} color="#666" />
              <Text style={styles.settingsItemLabel}>App settings</Text>
            </View>
            <Switch
              value={appSettingsEnabled}
              onValueChange={setAppSettingsEnabled}
              trackColor={{ false: '#ddd', true: '#34C759' }}
            />
          </View>

          <SettingsItem
            icon={<Ionicons name="language-outline" size={22} color="#666" />}
            label="Language Settings"
            onPress={handleLanguageSettings}
          />

          <SettingsItem
            icon={<Ionicons name="people-outline" size={22} color="#666" />}
            label="Blocked Users"
            onPress={handleBlockedUsers}
          />

          <SettingsItem
            icon={<Ionicons name="location-outline" size={22} color="#666" />}
            label="My Location"
            onPress={handleLocation}
          />

          <View style={styles.settingsItem}>
            <View style={styles.settingsItemLeft}>
              <Ionicons name="star-outline" size={22} color="#666" />
              <Text style={styles.settingsItemLabel}>Manage my premium</Text>
            </View>
            <Switch
              value={premiumEnabled}
              onValueChange={setPremiumEnabled}
              trackColor={{ false: '#ddd', true: '#34C759' }}
            />
          </View>

          <SettingsItem
            icon={<Ionicons name="analytics-outline" size={22} color="#666" />}
            label="My Activities"
            onPress={handleMyActivities}
          />
        </View>

        {/* Service */}
        <SectionHeader title="Service" />
        <View style={styles.section}>
          <SettingsItem
            icon={<Ionicons name="notifications-outline" size={22} color="#666" />}
            label="Notice"
            onPress={handleNoticePress}
          />
          <SettingsItem
            icon={<Ionicons name="help-circle-outline" size={22} color="#666" />}
            label="Inquiries"
            onPress={handleInquiriesPress}
          />
        </View>

        {/* Terms of Use */}
        <SectionHeader title="Terms of Use" />
        <View style={styles.section}>
          <View style={styles.settingsItem}>
            <View style={styles.settingsItemLeft}>
              <Ionicons name="document-text-outline" size={22} color="#666" />
              <Text style={styles.settingsItemLabel}>Current Version</Text>
            </View>
            <Text style={styles.versionText}>1.0.49</Text>
          </View>
        </View>

        {/* Log Out */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color="#FF3B30" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#333' },
  headerRight: { width: 32 },
  scrollView: { flex: 1 },
  noticeContainer: {
    backgroundColor: '#E8F0FE',
    margin: 16,
    marginBottom: 8,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  noticeContent: { flex: 1 },
  noticeText: { fontSize: 13, color: '#1C3A5F', lineHeight: 18 },
  languageChangeButton: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 6 },
  languageChangeText: { fontSize: 13, color: '#0066CC', fontWeight: '500' },
  noticeClose: { marginLeft: 8, padding: 2 },
  sectionHeader: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 6 },
  sectionHeaderText: { fontSize: 12, fontWeight: '600', color: '#666', textTransform: 'uppercase' },
  section: { backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 12, overflow: 'hidden' },
  settingsItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  settingsItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingsItemLabel: { fontSize: 15, color: '#333' },
  versionText: { fontSize: 14, color: '#999' },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', marginHorizontal: 16, marginTop: 24, paddingVertical: 16, borderRadius: 12, gap: 8, borderWidth: 1, borderColor: '#FFE5E5' },
  logoutText: { fontSize: 16, fontWeight: '500', color: '#FF3B30' },
  bottomPadding: { height: 40 },
});

export default SettingsScreen;