import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
  Image,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import EmptyEventsIllustration from '../components/EmptyEventsIllustration';
import { EventThumbnail } from '../components/EventThumbnails';
import { useApp } from '../context/AppContext';

export default function EventsScreen({
  onBack,
  onSelectEvent,
  onNavigateToSearch,
  initialTab = 'upcoming',
  initialFilter = 'all',
  forceEmptyState = false,
}) {
  const {
    events,
    bookmarkedIds,
    toggleBookmark,
    bookedTickets,
    setSelectedEventId,
    showToast,
  } = useApp();
  const [activeTab, setActiveTab] = useState(
    forceEmptyState ? 'past' : initialTab
  );
  const [filterMode, setFilterMode] = useState(initialFilter);

  const cycleFilterMode = () => {
    const order = ['all', 'bookmarked', 'tickets'];
    const next = order[(order.indexOf(filterMode) + 1) % order.length];
    setFilterMode(next);
    const labelMap = {
      all: 'Showing all events',
      bookmarked: 'Showing bookmarked events',
      tickets: 'Showing my booked tickets',
    };
    showToast(labelMap[next], 'info');
  };

  const displayedEvents = events.filter((e) => {
    const tabMatch = activeTab === 'past' ? e.isPast : !e.isPast;
    if (!tabMatch) return false;
    if (filterMode === 'bookmarked') return bookmarkedIds.includes(e.id);
    if (filterMode === 'tickets') {
      return bookedTickets.some((t) => t.eventId === e.id);
    }
    return true;
  });

  const isShowingEmpty = forceEmptyState || displayedEvents.length === 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={onBack} activeOpacity={0.7} style={styles.backBtn}>
              <Feather name="arrow-left" size={24} color="#120D26" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>
              {filterMode === 'bookmarked'
                ? 'Bookmarks'
                : filterMode === 'tickets'
                ? 'My Tickets'
                : 'Events'}
            </Text>
          </View>

          <View style={styles.headerRight}>
            {!isShowingEmpty && onNavigateToSearch && (
              <TouchableOpacity
                onPress={onNavigateToSearch}
                activeOpacity={0.7}
                style={styles.headerIconBtn}
              >
                <Feather name="search" size={21} color="#120D26" />
              </TouchableOpacity>
            )}
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.headerIconBtn}
              onPress={cycleFilterMode}
            >
              <Feather name="more-vertical" size={21} color="#120D26" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Segmented Pill Tabs: UPCOMING / PAST EVENTS */}
        <View style={styles.tabBarWrapper}>
          <View style={styles.segmentedCapsule}>
            <TouchableOpacity
              style={[
                styles.segmentBtn,
                activeTab === 'upcoming' && styles.segmentBtnActive,
              ]}
              onPress={() => setActiveTab('upcoming')}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.segmentText,
                  activeTab === 'upcoming' && styles.segmentTextActive,
                ]}
              >
                UPCOMING
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.segmentBtn,
                activeTab === 'past' && styles.segmentBtnActive,
              ]}
              onPress={() => setActiveTab('past')}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.segmentText,
                  activeTab === 'past' && styles.segmentTextActive,
                ]}
              >
                PAST EVENTS
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Section */}
        {isShowingEmpty ? (
          /* Empty Events State */
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIllustrationWrap}>
              <EmptyEventsIllustration size={220} />
            </View>

            <Text style={styles.emptyTitle}>
              {filterMode === 'bookmarked'
                ? 'No Bookmarked Events'
                : filterMode === 'tickets'
                ? 'No Tickets Yet'
                : activeTab === 'past'
                ? 'No Past Events'
                : 'No Upcoming Event'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {filterMode === 'tickets'
                ? 'Book an event ticket from Event Details to see your passes here.'
                : 'Explore upcoming concerts, workshops, and festivals near you.'}
            </Text>

            <TouchableOpacity
              style={styles.exploreBtn}
              activeOpacity={0.85}
              onPress={() => {
                setFilterMode('all');
                setActiveTab('upcoming');
              }}
            >
              <Text style={styles.exploreBtnText}>EXPLORE EVENTS</Text>
              <View style={styles.exploreArrowCircle}>
                <Feather name="arrow-right" size={16} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          /* See All Events List State */
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          >
            {displayedEvents.map((item) => {
              const isBookmarked = bookmarkedIds.includes(item.id);
              const ticketCount = bookedTickets
                .filter((t) => t.eventId === item.id)
                .reduce((sum, t) => sum + t.quantity, 0);

              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.eventCard}
                  activeOpacity={0.85}
                  onPress={() => {
                    setSelectedEventId(item.id);
                    if (onSelectEvent) onSelectEvent(item);
                  }}
                >
                  {/* Left Thumbnail */}
                  <View style={styles.thumbWrap}>
                    {item.customImage && item.imageUrl ? (
                      <Image
                        source={{ uri: item.imageUrl }}
                        style={{ width: 76, height: 76 }}
                        resizeMode="cover"
                      />
                    ) : (
                      <EventThumbnail type={item.thumbType} size={76} />
                    )}
                  </View>

                  {/* Right Event Info */}
                  <View style={styles.cardInfo}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text style={styles.cardDate}>{item.shortDate}</Text>
                      <TouchableOpacity
                        onPress={() => toggleBookmark(item.id)}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <Ionicons
                          name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                          size={16}
                          color="#EB5757"
                        />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.cardTitle} numberOfLines={2}>
                      {item.title}
                    </Text>
                    <View style={styles.cardLocRow}>
                      <Feather name="map-pin" size={12} color="#747688" style={{ marginRight: 4 }} />
                      <Text style={styles.cardLocText} numberOfLines={1}>
                        {item.location}
                      </Text>
                      {ticketCount > 0 && (
                        <View style={styles.ticketPill}>
                          <Text style={styles.ticketPillText}>{ticketCount}x Ticket</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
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
    backgroundColor: '#FAFBFD',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIconBtn: {
    padding: 6,
  },
  tabBarWrapper: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 28,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
  },
  segmentedCapsule: {
    flexDirection: 'row',
    backgroundColor: '#F2F4F7',
    borderRadius: 28,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#120D26',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#747688',
    letterSpacing: 0.5,
  },
  segmentTextActive: {
    color: '#5669FF',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    marginBottom: 14,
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
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
    lineHeight: 19,
    marginBottom: 6,
  },
  cardLocRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardLocText: {
    fontSize: 12,
    color: '#747688',
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 60,
  },
  emptyIllustrationWrap: {
    marginBottom: 28,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#747688',
    textAlign: 'center',
    marginBottom: 36,
    lineHeight: 20,
  },
  exploreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5669FF',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 28,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  exploreBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.8,
    marginRight: 12,
  },
  exploreArrowCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ticketPill: {
    backgroundColor: '#EEF0FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 6,
  },
  ticketPillText: {
    color: '#5669FF',
    fontSize: 10,
    fontWeight: '700',
  },
});
