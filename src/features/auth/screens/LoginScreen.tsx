import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    // Test mode: Accept any non-empty email and password
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    setLoading(true);

    // Simulate API call delay
    setTimeout(async () => {
      setLoading(false);

      // Store user info in AsyncStorage (optional)
      await AsyncStorage.setItem('userEmail', email);
      await AsyncStorage.setItem('isLoggedIn', 'true');

      Alert.alert(
        'Success',
        `✅ Login successful!\nWelcome ${email.split('@')[0] || 'User'}`
      );

      // Navigate to Home screen
      navigation.replace('Home');
    }, 1000);
  };

  // Quick test login buttons
  const quickLogin = (testEmail: string) => {
    setEmail(testEmail);
    setPassword('anypassword');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>Test Mode - Any email/password works</Text>

      <TextInput
        style={styles.input}
        placeholder="Email (anything@example.com)"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password (anything works)"
        placeholderTextColor="#999"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Logging in...' : 'Login'}
        </Text>
      </TouchableOpacity>

      {/* Quick Test Buttons */}
      <View style={styles.testContainer}>
        <Text style={styles.testLabel}>Quick Test Logins:</Text>
        <View style={styles.testButtonsRow}>
          <TouchableOpacity
            style={styles.testButton}
            onPress={() => quickLogin('user1@test.com')}
          >
            <Text style={styles.testButtonText}>User 1</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.testButton}
            onPress={() => quickLogin('john@example.com')}
          >
            <Text style={styles.testButtonText}>John</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.testButton}
            onPress={() => quickLogin('sarah@test.com')}
          >
            <Text style={styles.testButtonText}>Sarah</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.link}>Don't have an account? Sign up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 12,
    textAlign: 'center',
    color: '#ff4d6d',
    marginBottom: 30,
    backgroundColor: '#ffe4e8',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#ff4d6d',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    backgroundColor: '#ff8aa5',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  testContainer: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  testLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  testButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 10,
  },
  testButton: {
    flex: 1,
    backgroundColor: '#e9ecef',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  testButtonText: {
    color: '#495057',
    fontSize: 12,
    fontWeight: '500',
  },
  link: {
    textAlign: 'center',
    marginTop: 20,
    color: '#ff4d6d',
    fontSize: 14,
  },
});