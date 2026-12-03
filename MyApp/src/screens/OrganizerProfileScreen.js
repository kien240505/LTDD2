import React, { useState } from 'react';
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
import { Feather, FontAwesome } from '@expo/vector-icons';
import { EventThumbnail } from '../components/EventThumbnails';
import MessageModal from '../components/MessageModal';
import { useApp } from '../context/AppContext';

export default function OrganizerProfileScreen({
  onBack,
  onSelectEvent,
  initialTab = 'about',
}) {
  const {
    selectedOrganizer,
    events,
    followingOrgIds,
    toggleFollowOrganizer,
    setSelectedEventId,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState(initialTab);
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);

  const organizer = selectedOrganizer;
  const isFollowing = followingOrgIds.includes(organizer.id);
  const organizerEvents = events.filter(
    (e) => e.organizerId === organizer.id && !e.isPast
  );
  const organizerReviews = organizer.reviews || [];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} activeOpacity={0.7} style={styles.backBtn}>
            <Feather name="arrow-left" size={24} color="#120D26" />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.moreBtn}
            onPress={() => showToast(`Organizer profile: ${organizer.name}`, 'info')}
          >
            <Feather name="more-vertical" size={22} color="#120D26" />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Organizer Avatar & Stats */}
          <View style={styles.profileHeader}>
            <View style={styles.avatarWrap}>
              <Image
                source={require('../../assets/user_avatar.png')}
                style={styles.avatarImg}
                resizeMode="cover"
              />
            </View>

            <Text style={styles.userName}>{organizer.name}</Text>

            {/* Stats Row */}
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{organizer.following}</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{organizer.followers}</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
            </View>

            {/* Action Buttons: Follow & Messages */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={[styles.followBtn, isFollowing && styles.followingBtn]}
                activeOpacity={0.85}
                onPress={() => toggleFollowOrganizer(organizer.id)}
              >
                <Feather
                  name={isFollowing ? 'check' : 'user-plus'}
                  size={16}
                  color="#FFFFFF"
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.followBtnText}>
                  {isFollowing ? 'Following' : 'Follow'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.messageBtn}
                activeOpacity={0.85}
                onPress={() => setShowChatModal(true)}
              >
                <Feather
                  name="message-square"
                  size={16}
                  color="#5669FF"
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.messageBtnText}>Messages</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 3 Tabs: ABOUT | EVENT | REVIEWS */}
          <View style={styles.tabsBar}>
            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => setActiveTab('about')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabLabel,
                  activeTab === 'about' && styles.tabLabelActive,
                ]}
              >
                ABOUT
              </Text>
              {activeTab === 'about' && <View style={styles.activeTabIndicator} />}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => setActiveTab('event')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabLabel,
                  activeTab === 'event' && styles.tabLabelActive,
                ]}
              >
                EVENT
              </Text>
              {activeTab === 'event' && <View style={styles.activeTabIndicator} />}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => setActiveTab('reviews')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabLabel,
                  activeTab === 'reviews' && styles.tabLabelActive,
                ]}
              >
                REVIEWS
              </Text>
              {activeTab === 'reviews' && <View style={styles.activeTabIndicator} />}
            </TouchableOpacity>
          </View>

          {/* Tab Content Section */}
          <View style={styles.tabContentArea}>
            {activeTab === 'about' && (
              /* Tab 1: About */
              <View style={styles.aboutContainer}>
                <Text
                  style={styles.aboutText}
                  numberOfLines={isAboutExpanded ? undefined : 4}
                >
                  {organizer.about}
                </Text>
                <TouchableOpacity
                  onPress={() => setIsAboutExpanded(!isAboutExpanded)}
                >
                  <Text style={styles.readMoreText}>
                    {isAboutExpanded ? 'Read Less' : 'Read More'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {activeTab === 'event' && (
              /* Tab 2: Events List */
              <View style={styles.eventsContainer}>
                {organizerEvents.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.eventCard}
                    activeOpacity={0.85}
                    onPress={() => {
                      setSelectedEventId(item.id);
                      if (onSelectEvent) onSelectEvent(item);
                    }}
                  >
                    <View style={styles.thumbWrap}>
                      <EventThumbnail type={item.thumbType} size={74} />
                    </View>
                    <View style={styles.cardInfo}>
                      <Text style={styles.cardDate}>{item.shortDate}</Text>
                      <Text style={styles.cardTitle} numberOfLines={2}>
                        {item.title}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {activeTab === 'reviews' && (
              /* Tab 3: Reviews List */
              <View style={styles.reviewsContainer}>
                {organizerReviews.map((rev) => (
                  <View key={rev.id} style={styles.reviewItem}>
                    {/* Reviewer Header Row */}
                    <View style={styles.reviewHeaderRow}>
                      <Image
                        source={{ uri: rev.avatar }}
                        style={styles.reviewerAvatar}
                      />
                      <View style={styles.reviewerInfo}>
                        <View style={styles.reviewerNameRow}>
                          <Text style={styles.reviewerName}>{rev.name}</Text>
                          <Text style={styles.reviewDate}>{rev.date}</Text>
                        </View>
                        {/* 5 Yellow Stars */}
                        <View style={styles.starsRow}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <FontAwesome
                              key={star}
                              name="star"
                              size={13}
                              color="#FFC107"
                              style={{ marginRight: 3 }}
                            />
                          ))}
                        </View>
                      </View>
                    </View>

                    {/* Review Comment */}
                    <Text style={styles.reviewComment}>{rev.comment}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </ScrollView>
      </View>

      <MessageModal
        visible={showChatModal}
        onClose={() => setShowChatModal(false)}
        organizer={organizer}
      />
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
    backgroundColor: '#FAFBFD',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  backBtn: {
    padding: 4,
  },
  moreBtn: {
    padding: 4,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  avatarWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#120D26',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    backgroundColor: '#F3F4F6',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    marginTop: 14,
    letterSpacing: -0.2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    gap: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#120D26',
  },
  statLabel: {
    fontSize: 14,
    color: '#747688',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E2E6EF',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 20,
    width: '100%',
  },
  followBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#5669FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  followingBtn: {
    backgroundColor: '#29D697',
  },
  followBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  messageBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#5669FF',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#5669FF',
  },
  tabsBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
    paddingHorizontal: 20,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    position: 'relative',
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#747688',
    letterSpacing: 0.5,
  },
  tabLabelActive: {
    color: '#5669FF',
  },
  activeTabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: '25%',
    right: '25%',
    height: 3,
    backgroundColor: '#5669FF',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  tabContentArea: {
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  aboutContainer: {
    paddingVertical: 6,
  },
  aboutText: {
    fontSize: 15,
    color: '#747688',
    lineHeight: 24,
  },
  readMoreText: {
    color: '#5669FF',
    fontWeight: '600',
  },
  eventsContainer: {
    gap: 12,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    shadowColor: '#394168',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F2F8',
  },
  thumbWrap: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 14,
    paddingRight: 6,
    justifyContent: 'center',
  },
  cardDate: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5669FF',
    marginBottom: 5,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#120D26',
    lineHeight: 21,
  },
  reviewsContainer: {
    gap: 18,
  },
  reviewItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#394168',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F0F2F8',
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E5E7EB',
  },
  reviewerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  reviewerNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
  },
  reviewDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewComment: {
    fontSize: 14,
    color: '#747688',
    lineHeight: 20,
  },
});
