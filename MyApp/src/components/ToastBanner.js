import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

export default function ToastBanner() {
  const { toast, dismissToast } = useApp();

  if (!toast) return null;

  const isSuccess = toast.type === 'success';
  const isError = toast.type === 'error';

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={dismissToast}
        style={[
          styles.banner,
          isSuccess && styles.bannerSuccess,
          isError && styles.bannerError,
        ]}
      >
        <Feather
          name={isSuccess ? 'check-circle' : isError ? 'alert-circle' : 'info'}
          size={18}
          color="#FFFFFF"
          style={{ marginRight: 10 }}
        />
        <Text style={styles.text} numberOfLines={2}>
          {toast.message}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 28,
    left: 20,
    right: 20,
    zIndex: 10000,
    alignItems: 'center',
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#120D26',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 8,
    maxWidth: 420,
    width: '100%',
  },
  bannerSuccess: {
    backgroundColor: '#16A34A',
  },
  bannerError: {
    backgroundColor: '#DC2626',
  },
  text: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});
