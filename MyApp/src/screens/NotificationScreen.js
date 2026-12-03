import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import NotificationEmptyIllustration from '../components/NotificationEmptyIllustration';
import { INITIAL_NOTIFICATIONS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export default function NotificationScreen({
  onBack,
  forceEmptyState = false,
}) {
  const {
    notifications,
    setNotifications,
    acceptInviteNotification,
    rejectInviteNotification,
    showToast,
  } = useApp();

  const toggleEmptyState = () => {
    if (notifications.length === 0) {
      setNotifications(INITIAL_NOTIFICATIONS);
      showToast('Restored sample notifications', 'info');
    } else {
      setNotifications([]);
      showToast('Cleared all notifications', 'info');
    }
  };

  const isEmpty = notifications.length === 0 || forceEmptyState;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={onBack} activeOpacity={0.7} style={styles.backBtn}>
              <Feather name="arrow-left" size={24} color="#120D26" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Notification</Text>
          </View>

          <TouchableOpacity
            style={styles.moreBtn}
            activeOpacity={0.7}
            onPress={toggleEmptyState}
          >
            <Feather name="more-vertical" size={22} color="#120D26" />
          </TouchableOpacity>
        </View>

        {isEmpty ? (
          /* Empty Notifications State */
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIllustrationWrap}>
              <NotificationEmptyIllustration size={210} />
            </View>

            <Text style={styles.emptyTitle}>No Notifications!</Text>
            <Text style={styles.emptySubtitle}>
              You are all caught up. Invites, likes, and follower updates will appear here.
            </Text>

            <TouchableOpacity
              style={styles.reloadBtn}
              activeOpacity={0.8}
              onPress={() => setNotifications(INITIAL_NOTIFICATIONS)}
            >
              <Text style={styles.reloadBtnText}>Reload Sample Notifications</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Notifications List State */
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          >
            {notifications.map((item) => (
              <View key={item.id} style={styles.notifItem}>
                {/* Avatar */}
                <Image
                  source={{ uri: item.avatar }}
                  style={styles.avatarImg}
                />

                {/* Content */}
                <View style={styles.notifContent}>
                  <View style={styles.notifTextRow}>
                    <Text style={styles.notifText}>
                      <Text style={styles.notifName}>{item.name}</Text>{' '}
                      <Text style={styles.notifAction}>{item.action}</Text>
                    </Text>
                    <Text style={styles.notifTime}>{item.time}</Text>
                  </View>

                  {/* Accept / Reject Buttons */}
                  {item.hasActions && (
                    <View style={styles.actionRow}>
                      <TouchableOpacity
                        style={styles.rejectBtn}
                        activeOpacity={0.8}
                        onPress={() => rejectInviteNotification(item)}
                      >
                        <Text style={styles.rejectText}>Reject</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.acceptBtn}
                        activeOpacity={0.85}
                        onPress={() => acceptInviteNotification(item)}
                      >
                        <Text style={styles.acceptText}>Accept</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F5F6F8',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    marginRight: 14,
    padding: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    letterSpacing: -0.3,
  },
  moreBtn: {
    padding: 4,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
  },
  notifItem: {
    flexDirection: 'row',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F5F7',
    alignItems: 'flex-start',
  },
  avatarImg: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#E5E7EB',
  },
  notifContent: {
    flex: 1,
    marginLeft: 14,
  },
  notifTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  notifText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#747688',
    paddingRight: 8,
  },
  notifName: {
    fontWeight: '700',
    color: '#120D26',
  },
  notifAction: {
    color: '#747688',
    fontWeight: '400',
  },
  notifTime: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },
  rejectBtn: {
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  rejectText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#747688',
  },
  acceptBtn: {
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#5669FF',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  acceptText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
    paddingBottom: 60,
  },
  emptyIllustrationWrap: {
    marginBottom: 28,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#747688',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
  },
  reloadBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#F0F2FA',
  },
  reloadBtnText: {
    color: '#5669FF',
    fontSize: 14,
    fontWeight: '600',
  },
});
