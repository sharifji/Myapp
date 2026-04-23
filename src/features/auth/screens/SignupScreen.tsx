import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
//import { supabase } from '../lib/supabase';
import { supabase } from "../../../lib/supabase"; // ✅ fix: import your supabase client correctly
import { Picker } from '@react-native-picker/picker';

export default function SignupScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('');
  const [dob, setDob] = useState('');
  const [bio, setBio] = useState('');
  const [interests, setInterests] = useState('');
  const [country, setCountry] = useState(''); // NEW
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password || !country) {
      Alert.alert('Error', 'Name, email, password aur country required hai');
      return;
    }

    setLoading(true);

    // 1️⃣ Supabase Auth Signup
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) {
      setLoading(false);
      Alert.alert('Signup Failed', authError.message);
      return;
    }

    // 2️⃣ Save extra info in "profiles" table
    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .insert([
        {
          id: authData.user?.id,
          name,
          email,
          gender,
          dob,
          bio,
          interests,
          country, // NEW
        },
      ]);

    setLoading(false);

    if (profileError) {
      Alert.alert('Profile save failed', profileError.message);
    } else {
      Alert.alert('Success', 'Account create ho gaya 🎉');
      navigation.navigate('Login');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>K Friend Signup</Text>

      <TextInput
        style={styles.input}
        placeholder="Name / Username"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TextInput
        style={styles.input}
        placeholder="Gender (Male / Female)"
        value={gender}
        onChangeText={setGender}
      />

      <TextInput
        style={styles.input}
        placeholder="Date of Birth (DD/MM/YYYY)"
        value={dob}
        onChangeText={setDob}
      />

      <TextInput
        style={styles.input}
        placeholder="Interests (Music, Sports)"
        value={interests}
        onChangeText={setInterests}
      />

      {/* Country Picker */}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={country}
          onValueChange={(itemValue) => setCountry(itemValue)}
        >
          <Picker.Item label="Select Country" value="" />
          <Picker.Item label="Pakistan" value="Pakistan" />
          <Picker.Item label="India" value="India" />
          <Picker.Item label="USA" value="USA" />
          <Picker.Item label="UK" value="UK" />
          <Picker.Item label="Canada" value="Canada" />
        </Picker>
      </View>

      <TextInput
        style={[styles.input, styles.bio]}
        placeholder="Short Bio"
        value={bio}
        onChangeText={setBio}
        multiline
      />

      <TouchableOpacity style={styles.photoBox}>
        <Text>Add Profile Photo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>
          {loading ? 'Creating...' : 'Signup'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already account hai? Login karo</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#ff4d6d',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  bio: {
    height: 80,
    textAlignVertical: 'top',
  },
  photoBox: {
    width: '100%',
    height: 100,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#ff4d6d',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#ff4d6d',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  link: {
    color: '#555',
    textAlign: 'center',
  },
  pickerContainer: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 15,
  },
});
