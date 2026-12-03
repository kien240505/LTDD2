import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import CustomInput from '../components/CustomInput';
import PrimaryButton from '../components/PrimaryButton';
import SocialButton from '../components/SocialButton';
import { useApp } from '../context/AppContext';

export default function SignUpScreen({ onNavigateToSignIn, onSignUpSuccess }) {
  const { updateUserProfile, setVerificationTarget, signInUser, showToast } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignUp = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    updateUserProfile({ name: trimmedName, email: trimmedEmail });
    setVerificationTarget(trimmedEmail);
    showToast('Account created! Please enter the verification code.', 'success');
    if (onSignUpSuccess) {
      onSignUpSuccess();
    }
  };

  const handleSocialSignUp = (provider) => {
    signInUser({ email: `user@${provider}.com`, name: 'Ashfak Sayem' });
    showToast(`Signed up with ${provider === 'google' ? 'Google' : 'Facebook'}`, 'success');
    if (onSignUpSuccess) {
      onSignUpSuccess();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Back Button */}
          <TouchableOpacity
            onPress={onNavigateToSignIn}
            activeOpacity={0.7}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color="#120D26" />
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.title}>Sign up</Text>

          {/* Input Fields */}
          <CustomInput
            icon="user"
            placeholder="Full name"
            value={fullName}
            onChangeText={(t) => {
              setFullName(t);
              if (error) setError('');
            }}
            autoCapitalize="words"
          />

          <CustomInput
            icon="mail"
            placeholder="abc@email.com"
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              if (error) setError('');
            }}
            keyboardType="email-address"
          />

          <CustomInput
            icon="lock"
            placeholder="Your password"
            value={password}
            onChangeText={(t) => {
              setPassword(t);
              if (error) setError('');
            }}
            secureTextEntry
          />

          <CustomInput
            icon="lock"
            placeholder="Confirm password"
            value={confirmPassword}
            onChangeText={(t) => {
              setConfirmPassword(t);
              if (error) setError('');
            }}
            secureTextEntry
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {/* Sign Up Button */}
          <PrimaryButton
            title="SIGN UP"
            onPress={handleSignUp}
            style={styles.signUpButton}
          />

          {/* OR Divider */}
          <View style={styles.orDivider}>
            <View style={styles.dividerLine} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Logins */}
          <SocialButton
            type="google"
            onPress={() => handleSocialSignUp('google')}
            style={styles.socialBtn}
          />
          <SocialButton
            type="facebook"
            onPress={() => handleSocialSignUp('facebook')}
            style={styles.socialBtn}
          />

          {/* Footer */}
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={onNavigateToSignIn} activeOpacity={0.7}>
              <Text style={styles.footerLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 28,
    paddingTop: 16,
    paddingBottom: 36,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 20,
    textAlign: 'left',
  },
  signUpButton: {
    marginTop: 16,
  },
  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EDEDED',
  },
  orText: {
    marginHorizontal: 14,
    color: '#9D9898',
    fontSize: 14,
    fontWeight: '500',
  },
  socialBtn: {
    marginVertical: 6,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  footerText: {
    fontSize: 15,
    color: '#120D26',
  },
  footerLink: {
    fontSize: 15,
    color: '#5669FF',
    fontWeight: '600',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '500',
    marginTop: 4,
    marginBottom: 4,
  },
});
