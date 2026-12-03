import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Share,
} from 'react-native';
import { Feather, FontAwesome5, Ionicons } from '@expo/vector-icons';
import Svg, { Path, Circle, Rect, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useApp } from '../context/AppContext';

const shareApps = [
  { id: 'copylink', name: 'Copy Link', type: 'copylink' },
  { id: 'whatsapp', name: 'WhatsApp', type: 'whatsapp' },
  { id: 'facebook', name: 'Facebook', type: 'facebook' },
  { id: 'messenger', name: 'Messenger', type: 'messenger' },
  { id: 'twitter', name: 'Twitter', type: 'twitter' },
  { id: 'instagram', name: 'Instagram', type: 'instagram' },
  { id: 'skype', name: 'Skype', type: 'skype' },
  { id: 'message', name: 'Message', type: 'message' },
];

export default function ShareModal({ onCancel, onShareApp }) {
  const { selectedEvent, showToast } = useApp();

  const handlePressApp = async (app) => {
    const shareUrl = `https://eventhub.io/events/${selectedEvent.id}`;
    const shareMsg = `Check out "${selectedEvent.title}" on ${selectedEvent.shortDate} at ${selectedEvent.location} — ${shareUrl}`;

    if (app.id === 'copylink') {
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(shareUrl);
        }
      } catch (_) {
        // Fallback silently to toast confirmation
      }
      showToast('Event link copied to clipboard!', 'success');
    } else {
      try {
        await Share.share({ message: shareMsg, url: shareUrl });
      } catch (_) {
        // Web or cancelled share falls back to toast
      }
      showToast(`Shared "${selectedEvent.title}" via ${app.name}`, 'success');
    }
    if (onShareApp) onShareApp(app);
  };

  const renderAppIcon = (type) => {
    switch (type) {
      case 'copylink':
        return (
          <View style={[styles.iconBox, { backgroundColor: '#F0F2F6' }]}>
            <Feather name="copy" size={22} color="#747688" />
          </View>
        );
      case 'whatsapp':
        return (
          <View style={[styles.iconBox, { backgroundColor: '#25D366' }]}>
            <FontAwesome5 name="whatsapp" size={24} color="#FFFFFF" />
          </View>
        );
      case 'facebook':
        return (
          <View style={[styles.iconBox, { backgroundColor: '#1877F2' }]}>
            <FontAwesome5 name="facebook-f" size={22} color="#FFFFFF" />
          </View>
        );
      case 'messenger':
        return (
          <View style={styles.iconBox}>
            <Svg width={48} height={48} viewBox="0 0 48 48">
              <Defs>
                <LinearGradient id="msgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <Stop offset="0%" stopColor="#00B2FE" />
                  <Stop offset="50%" stopColor="#006AFF" />
                  <Stop offset="100%" stopColor="#9E14FE" />
                </LinearGradient>
              </Defs>
              <Circle cx="24" cy="24" r="24" fill="url(#msgGrad)" />
              <Path
                d="M 24 12 C 16.8 12, 11 17.2, 11 23.6 C 11 27.2, 12.8 30.4, 15.6 32.4 L 14.8 36.4 L 18.8 34.4 C 20.4 34.9, 22.2 35.2, 24 35.2 C 31.2 35.2, 37 30, 37 23.6 C 37 17.2, 31.2 12, 24 12 Z"
                fill="#FFFFFF"
              />
              <Path
                d="M 21 21 L 17 27 L 23 23 L 27 27 L 31 21 L 25 25 Z"
                fill="url(#msgGrad)"
              />
            </Svg>
          </View>
        );
      case 'twitter':
        return (
          <View style={[styles.iconBox, { backgroundColor: '#1DA1F2' }]}>
            <FontAwesome5 name="twitter" size={22} color="#FFFFFF" />
          </View>
        );
      case 'instagram':
        return (
          <View style={styles.iconBox}>
            <Svg width={48} height={48} viewBox="0 0 48 48">
              <Defs>
                <LinearGradient id="instaGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <Stop offset="0%" stopColor="#FA7E1E" />
                  <Stop offset="50%" stopColor="#D62976" />
                  <Stop offset="100%" stopColor="#962FBF" />
                </LinearGradient>
              </Defs>
              <Circle cx="24" cy="24" r="24" fill="url(#instaGrad)" />
              <Rect x="15" y="15" width="18" height="18" rx="5" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />
              <Circle cx="24" cy="24" r="4.5" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />
              <Circle cx="29" cy="19" r="1.2" fill="#FFFFFF" />
            </Svg>
          </View>
        );
      case 'skype':
        return (
          <View style={[styles.iconBox, { backgroundColor: '#00AFF0' }]}>
            <FontAwesome5 name="skype" size={24} color="#FFFFFF" />
          </View>
        );
      case 'message':
        return (
          <View style={[styles.iconBox, { backgroundColor: '#34C759' }]}>
            <Ionicons name="chatbubble" size={24} color="#FFFFFF" />
          </View>
        );
      default:
        return (
          <View style={[styles.iconBox, { backgroundColor: '#5669FF' }]}>
            <Feather name="share-2" size={22} color="#FFFFFF" />
          </View>
        );
    }
  };

  return (
    <View style={styles.modalCard}>
      {/* Top Handle Bar */}
      <View style={styles.handleWrap}>
        <View style={styles.handleBar} />
      </View>

      {/* Title */}
      <Text style={styles.title}>Share with friends</Text>

      {/* Grid of 8 Share Options */}
      <View style={styles.grid}>
        {shareApps.map((app) => (
          <TouchableOpacity
            key={app.id}
            style={styles.gridItem}
            activeOpacity={0.8}
            onPress={() => handlePressApp(app)}
          >
            {renderAppIcon(app.type)}
            <Text style={styles.appName} numberOfLines={1}>
              {app.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Cancel Button */}
      <TouchableOpacity
        style={styles.cancelBtn}
        activeOpacity={0.85}
        onPress={onCancel}
      >
        <Text style={styles.cancelText}>CANCEL</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
  },
  handleWrap: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  handleBar: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E2E8F0',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#120D26',
    marginTop: 8,
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
    marginBottom: 28,
  },
  gridItem: {
    width: '23%',
    alignItems: 'center',
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 3,
  },
  appName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#747688',
    marginTop: 8,
    textAlign: 'center',
  },
  cancelBtn: {
    backgroundColor: '#F2F4F7',
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#120D26',
    letterSpacing: 0.8,
  },
});
