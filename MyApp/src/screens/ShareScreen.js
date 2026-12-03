import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import EventDetailsScreen from './EventDetailsScreen';
import ShareModal from '../components/ShareModal';

export default function ShareScreen({ onBack }) {
  return (
    <View style={styles.container}>
      {/* Event Details Background (slightly dimmed) */}
      <View style={styles.bgContent}>
        <EventDetailsScreen onBack={onBack} onBuyTicket={() => {}} />
      </View>

      {/* Dark Backdrop Overlay */}
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onBack}
      />

      {/* Floating Bottom Sheet */}
      <View style={styles.modalWrap}>
        <ShareModal onCancel={onBack} onShareApp={() => onBack && onBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#000000',
  },
  bgContent: {
    ...StyleSheet.absoluteFillObject,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  modalWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
