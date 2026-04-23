import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../../../navigation/AppNavigator';

import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';

import {
  LoginManager,
  AccessToken,
  Profile,
} from 'react-native-fbsdk-next';

type WelcomeScreenNavigationProp =
  NativeStackNavigationProp<RootStackParamList, 'Welcome'>;

// ✅ Correct image path
const FRIENDS_ILLUSTRATION = require('../../../assets/images/bd7fcc73-6fb8-4375-a3cc-d776c6730110.jpg');

export default function WelcomeScreen() {
  const navigation = useNavigation<WelcomeScreenNavigationProp>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
      offlineAccess: true,
      forceCodeForRefreshToken: true,
    });
  }, []);

  const handleGoogleSignup = async () => {
    try {
      setLoading(true);

      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();

      console.log('Google User =>', userInfo);

      navigation.navigate('CountrySelect', {
        user: userInfo,
      });

    } catch (error: any) {

      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        Alert.alert('Cancelled', 'User cancelled Google login');

      } else if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert('Wait', 'Signin already in progress');

      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('Error', 'Play services not available');

      } else {
        Alert.alert('Error', 'Google Signin failed');
      }

    } finally {
      setLoading(false);
    }
  };

  const handleFacebookSignup = async () => {

    try {
      setLoading(true);

      const result = await LoginManager.logInWithPermissions([
        'public_profile',
        'email',
      ]);

      if (result.isCancelled) {
        Alert.alert('Cancelled', 'User cancelled Facebook login');
        return;
      }

      const data = await AccessToken.getCurrentAccessToken();

      if (!data) {
        Alert.alert('Error', 'Facebook access token not found');
        return;
      }

      const profile = await Profile.getCurrentProfile();

      const fbUser = {
        accessToken: data.accessToken,
        name: profile?.name,
        id: profile?.userID,
      };

      console.log('Facebook User =>', fbUser);

      navigation.navigate('CountrySelect', {
        user: fbUser,
      });

    } catch (error) {

      console.log('Facebook Login Error:', error);
      Alert.alert('Error', 'Facebook login failed');

    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignup = () => {
    navigation.navigate('SignupOption');
  };

  return (
    <View style={styles.container}>

      <Image
        source={FRIENDS_ILLUSTRATION}
        style={styles.illustration}
        resizeMode="contain"
      />

      <Text style={styles.appName}>Kfriends</Text>

      <Text style={styles.title}>
        Friends who love Korea
      </Text>

      <Text style={styles.subtitle}>
        Easy sign up with SNS account
      </Text>

      <View style={styles.socialButtonsContainer}>

        <TouchableOpacity
          style={[styles.circleButton, styles.facebookCircle]}
          onPress={handleFacebookSignup}
          disabled={loading}
        >
          <Text style={styles.circleIcon}>f</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.circleButton, styles.googleCircle]}
          onPress={handleGoogleSignup}
          disabled={loading}
        >
          <Text style={styles.circleIcon}>G</Text>
        </TouchableOpacity>

      </View>

      <View style={styles.dividerContainer}>

        <View style={styles.dividerLine} />

        <Text style={styles.orText}>
          or
        </Text>

        <View style={styles.dividerLine} />

      </View>

      <TouchableOpacity
        style={styles.emailButton}
        onPress={handleEmailSignup}
      >

        <Text style={styles.emailButtonText}>
          Sign up by email
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.loginContainer}
        onPress={() => navigation.navigate('Login')}
      >

        <Text style={styles.loginText}>
          Do you already have an account?
          <Text style={styles.loginLink}> Login</Text>
        </Text>

      </TouchableOpacity>

    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },

  illustration: {
    width: width * 0.8,
    height: width * 0.8 * 0.7,
    marginBottom: 30,
  },

  appName: {
    fontSize: 42,
    fontWeight: '800',
    color: '#0066ff',
    marginBottom: 8,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0066ff',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
  },

  socialButtonsContainer: {
    flexDirection: 'row',
    gap: 40,
    marginBottom: 30,
  },

  circleButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: 'center',
    alignItems: 'center',
  },

  facebookCircle: {
    backgroundColor: '#1877F2',
  },

  googleCircle: {
    backgroundColor: '#4285F4',
  },

  circleIcon: {
    color: '#fff',
    fontSize: 34,
    fontWeight: 'bold',
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
    marginVertical: 20,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#ddd',
  },

  orText: {
    paddingHorizontal: 20,
    color: '#888',
  },

  emailButton: {
    width: '80%',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#0066ff',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 40,
  },

  emailButtonText: {
    color: '#0066ff',
    fontSize: 17,
    fontWeight: '700',
  },

  loginContainer: {
    marginTop: 10,
  },

  loginText: {
    fontSize: 15,
    color: '#555',
  },

  loginLink: {
    color: '#0066ff',
    fontWeight: 'bold',
  },

});