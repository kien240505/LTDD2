import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import EventHubLogo from '../components/EventHubLogo';

export default function SplashScreen({ onStart }) {
  return (
    <TouchableOpacity
      activeOpacity={0.95}
      onPress={onStart}
      style={styles.container}
    >
      <LinearGradient
        colors={['#FFFFFF', '#F6F7FF', '#FFFFFF']}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Subtle background ambient circles */}
      <View style={styles.ambientCircleTop} />
      <View style={styles.ambientCircleBottom} />

      <View style={styles.centerContent}>
        <EventHubLogo size="large" layout="row" />
      </View>

      <View style={styles.bottomHint}>
        <Text style={styles.hintText}>Chạm để tiếp tục</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ambientCircleTop: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#E8ECFF',
    opacity: 0.6,
  },
  ambientCircleBottom: {
    position: 'absolute',
    bottom: -100,
    left: -80,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: '#F3EEFF',
    opacity: 0.7,
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomHint: {
    position: 'absolute',
    bottom: 40,
  },
  hintText: {
    color: '#8A8D9F',
    fontSize: 14,
    fontWeight: '500',
  },
});
