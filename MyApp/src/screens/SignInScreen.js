import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import EventHubLogo from '../components/EventHubLogo';
import CustomInput from '../components/CustomInput';
import PrimaryButton from '../components/PrimaryButton';
import SocialButton from '../components/SocialButton';
import { useApp } from '../context/AppContext';

export default function SignInScreen({
  onNavigateToSignUp,
  onSignInSuccess,
  onNavigateToForgotPassword,
}) {
  const { accounts, authenticateUser, signInUser, showToast } = useApp();
  const [email, setEmail] = useState('nvk24052005@gmail.com');
  const [password, setPassword] = useState('123456');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const handleSignIn = () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    const res = authenticateUser({ email: trimmedEmail, password });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setError('');
    if (onSignInSuccess) {
      onSignInSuccess();
    }
  };

  const handleSocialSignIn = (provider) => {
    signInUser({
      email: `user@${provider}.com`,
      name: 'Nguyễn Văn Kiên',
    });
    showToast(`Signed in with ${provider === 'google' ? 'Google' : 'Facebook'}`, 'success');
    if (onSignInSuccess) {
      onSignInSuccess();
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
          {/* Logo Header */}
          <View style={styles.logoContainer}>
            <EventHubLogo size="medium" layout="column" />
          </View>

          {/* Title */}
          <Text style={styles.title}>Sign in</Text>

          {/* Input Fields */}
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

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {/* Quick Account Switcher Pills */}
          <View style={styles.quickAccountsWrap}>
            <Text style={styles.quickAccountsLabel}>Saved accounts:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              {accounts.map((acc) => {
                const selected = email.trim().toLowerCase() === acc.email.toLowerCase();
                return (
                  <TouchableOpacity
                    key={acc.id}
                    style={[styles.accPill, selected && styles.accPillActive]}
                    onPress={() => {
                      setEmail(acc.email);
                      setPassword(acc.password);
                      if (error) setError('');
                    }}
                  >
                    <Text style={[styles.accPillText, selected && styles.accPillTextActive]}>
                      {acc.email}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Remember Me & Forgot Password */}
          <View style={styles.optionsRow}>
            <View style={styles.rememberContainer}>
              <Switch
                value={rememberMe}
                onValueChange={setRememberMe}
                trackColor={{ false: '#E0E0E0', true: '#5669FF' }}
                thumbColor="#FFFFFF"
                style={styles.switch}
              />
              <Text style={styles.rememberText}>Remember Me</Text>
            </View>

            <TouchableOpacity
              onPress={onNavigateToForgotPassword}
              activeOpacity={0.7}
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <PrimaryButton
            title="SIGN IN"
            onPress={handleSignIn}
            style={styles.signInButton}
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
            onPress={() => handleSocialSignIn('google')}
            style={styles.socialBtn}
          />
          <SocialButton
            type="facebook"
            onPress={() => handleSocialSignIn('facebook')}
            style={styles.socialBtn}
          />

          {/* Footer */}
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don’t have an account? </Text>
            <TouchableOpacity onPress={onNavigateToSignUp} activeOpacity={0.7}>
              <Text style={styles.footerLink}>Sign up</Text>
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
    paddingTop: 24,
    paddingBottom: 36,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 28,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 16,
    textAlign: 'left',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switch: {
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
    marginRight: 6,
  },
  rememberText: {
    fontSize: 14,
    color: '#120D26',
    fontWeight: '400',
  },
  forgotText: {
    fontSize: 14,
    color: '#120D26',
    fontWeight: '400',
  },
  signInButton: {
    marginTop: 18,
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
  quickAccountsWrap: {
    marginTop: 6,
    marginBottom: 4,
  },
  quickAccountsLabel: {
    fontSize: 12,
    color: '#747688',
    fontWeight: '600',
    marginBottom: 6,
  },
  accPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F3F4F8',
    borderWidth: 1,
    borderColor: '#E6E9F0',
  },
  accPillActive: {
    backgroundColor: '#EEF0FF',
    borderColor: '#5669FF',
  },
  accPillText: {
    fontSize: 12,
    color: '#4A4D65',
    fontWeight: '600',
  },
  accPillTextActive: {
    color: '#5669FF',
  },
});
