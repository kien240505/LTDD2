import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  Animated,
  Dimensions,
  Platform,
  Modal,
  Switch,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import DrawerMenu from '../components/DrawerMenu';
import InviteIllustration from '../components/InviteIllustration';
import MessageModal from '../components/MessageModal';
import CreateEventModal from '../components/CreateEventModal';
import { CITIES } from '../data/mockData';
import { haversineDistanceKm, formatDistanceKm } from '../utils/locationHelper';
import { useApp } from '../context/AppContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const categories = [
  { id: 'sports', name: 'Sports', color: '#F0635A', iconType: 'ion', iconName: 'basketball' },
  { id: 'music', name: 'Music', color: '#F59762', iconType: 'ion', iconName: 'musical-notes' },
  { id: 'food', name: 'Food', color: '#29D697', iconType: 'ion', iconName: 'restaurant' },
  { id: 'art', name: 'Art', color: '#46CDFB', iconType: 'ion', iconName: 'color-palette' },
];

export default function HomeScreen({
  onSelectEvent,
  onSignOut,
  initialDrawerOpen = false,
  onNavigateToSearch,
  onNavigateToFilter,
  onNavigateToMap,
  onNavigateToEvents,
  onNavigateToBookmarks,
  onNavigateToProfile,
  onNavigateToNotifications,
  onNavigateToInvite,
}) {
  const {
    events,
    bookmarkedIds,
    toggleBookmark,
    setSelectedEventId,
    selectedCity,
    setSelectedCity,
    userLocation,
    isLocating,
    refreshUserLocation,
    notifications,
    user,
    updateUserProfile,
    showToast,
  } = useApp();

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('explore');
  const [isDrawerOpen, setIsDrawerOpen] = useState(initialDrawerOpen);
  const [selectedDrawerItem, setSelectedDrawerItem] = useState('profile');
  const [showCityModal, setShowCityModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [drawerInfoModal, setDrawerInfoModal] = useState(null); // 'contact' | 'settings' | 'faq'

  const upcomingEvents = events
    .filter((e) => {
      if (e.isPast) return false;
      if (activeCategory !== 'all' && e.category !== activeCategory) return false;
      return true;
    })
    .sort((a, b) => {
      const aMatch =
        selectedCity !== 'All Cities' &&
        (a.city === selectedCity || a.location.includes(selectedCity));
      const bMatch =
        selectedCity !== 'All Cities' &&
        (b.city === selectedCity || b.location.includes(selectedCity));
      if (aMatch !== bMatch) return aMatch ? -1 : 1;
      const distA = haversineDistanceKm(userLocation, a.coords) ?? 99999;
      const distB = haversineDistanceKm(userLocation, b.coords) ?? 99999;
      return distA - distB;
    });

  const nearbyEvents = events
    .filter((e) => !e.isPast)
    .map((e) => ({
      ...e,
      distanceKm: haversineDistanceKm(userLocation, e.coords),
    }))
    .sort((a, b) => (a.distanceKm ?? 99999) - (b.distanceKm ?? 99999));

  const hasUnreadNotifs = notifications.some((n) => n.unread);

  // Animation values for 3D Drawer Effect
  const drawerAnim = useRef(new Animated.Value(initialDrawerOpen ? 1 : 0)).current;

  const toggleDrawer = () => {
    if (isDrawerOpen) {
      Animated.timing(drawerAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start(() => setIsDrawerOpen(false));
    } else {
      setIsDrawerOpen(true);
      Animated.timing(drawerAnim, {
        toValue: 1,
        duration: 280,
        useNativeDriver: true,
      }).start();
    }
  };

  const mainScreenTranslateX = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, SCREEN_WIDTH * 0.68],
  });

  const mainScreenScale = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.84],
  });

  const mainScreenBorderRadius = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 32],
  });

  return (
    <View style={styles.container}>
      {/* Drawer Menu in the background */}
      <View style={styles.drawerWrapper}>
        <DrawerMenu
          activeItem={selectedDrawerItem}
          onSelectItem={(itemId) => {
            setSelectedDrawerItem(itemId);
            toggleDrawer();
            if (itemId === 'profile' && onNavigateToProfile) {
              onNavigateToProfile();
            } else if (itemId === 'massage') {
              setShowMessageModal(true);
            } else if (itemId === 'calender' && onNavigateToEvents) {
              onNavigateToEvents();
            } else if (itemId === 'bookmark') {
              if (onNavigateToBookmarks) {
                onNavigateToBookmarks();
              } else if (onNavigateToEvents) {
                onNavigateToEvents();
              }
            } else if (
              itemId === 'contact' ||
              itemId === 'settings' ||
              itemId === 'faq'
            ) {
              setDrawerInfoModal(itemId);
            }
          }}
          onSignOut={onSignOut}
          onUpgradePro={() => {
            toggleDrawer();
            if (!user.isPro) {
              updateUserProfile({ isPro: true });
              showToast('Upgraded to EventHub Pro!', 'success');
            } else {
              showToast('You are already an EventHub Pro member', 'info');
            }
          }}
        />
      </View>

      {/* Main Screen Content with 3D Slide Scale */}
      <Animated.View
        style={[
          styles.mainScreen,
          {
            transform: [
              { translateX: mainScreenTranslateX },
              { scale: mainScreenScale },
            ],
            borderRadius: mainScreenBorderRadius,
          },
        ]}
      >
        {/* If drawer is open, clicking anywhere on the main screen closes drawer */}
        {isDrawerOpen && (
          <TouchableOpacity
            style={styles.drawerOverlay}
            activeOpacity={1}
            onPress={toggleDrawer}
          />
        )}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          bounces={false}
        >
          {/* Royal Blue Curved Header */}
          <View style={styles.header}>
            <SafeAreaView>
              {/* Top Row: Drawer Menu, Location, Bell */}
              <View style={styles.topRow}>
                <TouchableOpacity onPress={toggleDrawer} style={styles.menuIconBtn}>
                  <Feather name="menu" size={24} color="#FFFFFF" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.locationContainer}
                  activeOpacity={0.8}
                  onPress={() => setShowCityModal(true)}
                >
                  <View style={styles.locationDropdownRow}>
                    <Text style={styles.locationLabel}>Current Location</Text>
                    <Feather name="chevron-down" size={14} color="#D2D6FF" />
                  </View>
                  <Text style={styles.locationCity}>{selectedCity}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.bellBtn}
                  activeOpacity={0.8}
                  onPress={onNavigateToNotifications}
                >
                  <Feather name="bell" size={20} color="#FFFFFF" />
                  {hasUnreadNotifs && <View style={styles.bellBadge} />}
                </TouchableOpacity>
              </View>

              {/* Search & Filter Bar */}
              <View style={styles.searchRow}>
                <TouchableOpacity
                  style={styles.searchBar}
                  activeOpacity={0.85}
                  onPress={onNavigateToSearch}
                >
                  <Feather name="search" size={20} color="#FFFFFF" style={styles.searchIcon} />
                  <View style={styles.searchDivider} />
                  <Text style={[styles.searchInput, { color: 'rgba(255, 255, 255, 0.75)', paddingTop: 2 }]}>
                    Search...
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.filterBtn}
                  activeOpacity={0.85}
                  onPress={onNavigateToFilter || onNavigateToSearch}
                >
                  <View style={styles.filterIconCircle}>
                    <Ionicons name="options" size={14} color="#5669FF" />
                  </View>
                  <Text style={styles.filterText}>Filters</Text>
                </TouchableOpacity>
              </View>
            </SafeAreaView>

            {/* Category Chips Overlapping Header Bottom */}
            <View style={styles.categoryOuter}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryScroll}
              >
                {categories.map((cat) => {
                  const isSelected = activeCategory === cat.id;
                  return (
                    <TouchableOpacity
                      key={cat.id}
                      onPress={() =>
                        setActiveCategory(isSelected ? 'all' : cat.id)
                      }
                      activeOpacity={0.8}
                      style={[
                        styles.categoryChip,
                        { backgroundColor: cat.color },
                        isSelected && styles.categoryChipSelected,
                      ]}
                    >
                      <Ionicons name={cat.iconName} size={16} color="#FFFFFF" />
                      <Text style={styles.categoryText}>{cat.name}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          </View>

          {/* Section: Upcoming Events */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {activeCategory === 'all'
                ? 'Upcoming Events'
                : `Upcoming • ${activeCategory.toUpperCase()}`}
            </Text>
            <TouchableOpacity
              style={styles.seeAllBtn}
              activeOpacity={0.7}
              onPress={onNavigateToEvents}
            >
              <Text style={styles.seeAllText}>See All</Text>
              <Feather name="play" size={10} color="#747688" style={{ marginLeft: 3 }} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.eventsScroll}
          >
            {upcomingEvents.length === 0 ? (
              <TouchableOpacity
                style={styles.emptyCategoryCard}
                onPress={() => setActiveCategory('all')}
              >
                <Text style={styles.emptyCatText}>
                  No events in this category yet. Tap to show all!
                </Text>
              </TouchableOpacity>
            ) : (
              upcomingEvents.map((ev) => {
                const isBookmarked = bookmarkedIds.includes(ev.id);
                const heroSource = ev.useLocalHero
                  ? require('../../assets/concert.jpg')
                  : { uri: ev.imageUrl };
                return (
                  <TouchableOpacity
                    key={ev.id}
                    onPress={() => {
                      setSelectedEventId(ev.id);
                      if (onSelectEvent) onSelectEvent(ev);
                    }}
                    activeOpacity={0.9}
                    style={styles.eventCard}
                  >
                    <View style={styles.eventImageWrap}>
                      <Image
                        source={heroSource}
                        style={styles.eventCardImg}
                        resizeMode="cover"
                      />

                      {/* Date Badge */}
                      <View style={styles.dateBadge}>
                        <Text style={styles.dateDay}>{ev.day}</Text>
                        <Text style={styles.dateMonth}>{ev.month}</Text>
                      </View>

                      {/* Bookmark Button */}
                      <TouchableOpacity
                        style={styles.cardBookmark}
                        activeOpacity={0.8}
                        onPress={() => toggleBookmark(ev.id)}
                      >
                        <Ionicons
                          name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                          size={14}
                          color="#EB5757"
                        />
                      </TouchableOpacity>
                    </View>

                    <Text style={styles.cardTitle} numberOfLines={1}>
                      {ev.title}
                    </Text>

                    {/* Attendees Row */}
                    <View style={styles.attendeesRow}>
                      <Image
                        source={require('../../assets/user_avatar.png')}
                        style={[styles.smallAvatar, { zIndex: 3 }]}
                      />
                      <Image
                        source={{
                          uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
                        }}
                        style={[styles.smallAvatar, { marginLeft: -8, zIndex: 2 }]}
                      />
                      <Image
                        source={{
                          uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
                        }}
                        style={[styles.smallAvatar, { marginLeft: -8, zIndex: 1 }]}
                      />
                      <Text style={styles.goingNumber}>+{ev.goingCount} Going</Text>
                    </View>

                    {/* Location */}
                    <View style={styles.cardLocationRow}>
                      <Feather name="map-pin" size={13} color="#747688" />
                      <Text style={styles.cardLocationText} numberOfLines={1}>
                        {ev.location}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })
            )}
          </ScrollView>

          {/* Section: Invite Your Friends Banner */}
          <View style={styles.inviteBanner}>
            <View style={styles.inviteLeft}>
              <Text style={styles.inviteTitle}>Invite your friends</Text>
              <Text style={styles.inviteSubtitle}>Get $20 for ticket</Text>
              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.invitePillBtn}
                onPress={onNavigateToInvite}
              >
                <Text style={styles.invitePillText}>INVITE</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.inviteRight}>
              <InviteIllustration width={115} height={90} />
            </View>
          </View>

          {/* Section: Nearby You */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nearby You</Text>
            <TouchableOpacity
              style={styles.seeAllBtn}
              onPress={onNavigateToMap || onNavigateToEvents}
            >
              <Text style={styles.seeAllText}>See All</Text>
              <Feather name="play" size={10} color="#747688" style={{ marginLeft: 3 }} />
            </TouchableOpacity>
          </View>

          {/* Nearby preview cards sorted by GPS distance */}
          {nearbyEvents.slice(0, 4).map((ev) => (
            <TouchableOpacity
              key={ev.id}
              onPress={() => {
                setSelectedEventId(ev.id);
                if (onSelectEvent) onSelectEvent(ev);
              }}
              activeOpacity={0.9}
              style={styles.nearbyCard}
            >
              <Image
                source={
                  ev.useLocalHero
                    ? require('../../assets/concert.jpg')
                    : { uri: ev.imageUrl }
                }
                style={styles.nearbyImg}
              />
              <View style={styles.nearbyContent}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={styles.nearbyDate}>{ev.shortDate}</Text>
                  {ev.distanceKm != null && (
                    <Text style={styles.distanceTag}>
                      {formatDistanceKm(ev.distanceKm)}
                    </Text>
                  )}
                </View>
                <Text style={styles.nearbyTitle} numberOfLines={1}>
                  {ev.title}
                </Text>
                <View style={styles.cardLocationRow}>
                  <Feather name="map-pin" size={12} color="#747688" />
                  <Text style={styles.cardLocationText} numberOfLines={1}>
                    {ev.location}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Bottom Tab Bar */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            onPress={() => setActiveTab('explore')}
            style={styles.tabBtn}
          >
            <Feather
              name="compass"
              size={22}
              color={activeTab === 'explore' ? '#5669FF' : '#747688'}
            />
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'explore' && styles.tabLabelActive,
              ]}
            >
              Explore
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setActiveTab('events');
              if (onNavigateToEvents) onNavigateToEvents();
            }}
            style={styles.tabBtn}
          >
            <Feather
              name="calendar"
              size={22}
              color={activeTab === 'events' ? '#5669FF' : '#747688'}
            />
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'events' && styles.tabLabelActive,
              ]}
            >
              Events
            </Text>
          </TouchableOpacity>

          {/* Center Floating Plus Button */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.centerPlusBtn}
            onPress={() => setShowCreateModal(true)}
          >
            <Feather name="plus" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setActiveTab('map');
              if (onNavigateToMap) onNavigateToMap();
            }}
            style={styles.tabBtn}
          >
            <Feather
              name="map-pin"
              size={22}
              color={activeTab === 'map' ? '#5669FF' : '#747688'}
            />
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'map' && styles.tabLabelActive,
              ]}
            >
              Map
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setActiveTab('profile');
              if (onNavigateToProfile) onNavigateToProfile();
            }}
            style={styles.tabBtn}
          >
            <Feather
              name="user"
              size={22}
              color={activeTab === 'profile' ? '#5669FF' : '#747688'}
            />
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'profile' && styles.tabLabelActive,
              ]}
            >
              Profile
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* City Picker Modal */}
      <Modal
        visible={showCityModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCityModal(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setShowCityModal(false)}
        >
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <Text style={styles.modalTitle}>Select Location</Text>

            <TouchableOpacity
              style={styles.gpsBtn}
              onPress={async () => {
                const loc = await refreshUserLocation();
                if (loc) setShowCityModal(false);
              }}
              disabled={isLocating}
            >
              <Ionicons name="locate" size={18} color="#FFFFFF" />
              <Text style={styles.gpsBtnText}>
                {isLocating ? 'Đang lấy vị trí GPS...' : 'Dùng vị trí GPS hiện tại của tôi'}
              </Text>
            </TouchableOpacity>

            {CITIES.map((city) => {
              const active = selectedCity === city;
              return (
                <TouchableOpacity
                  key={city}
                  style={[styles.cityOption, active && styles.cityOptionActive]}
                  onPress={() => {
                    setSelectedCity(city);
                    setShowCityModal(false);
                    showToast(`Location set to ${city}`, 'info');
                  }}
                >
                  <Text style={[styles.cityOptionText, active && styles.cityOptionTextActive]}>
                    {city}
                  </Text>
                  {active && <Feather name="check" size={16} color="#5669FF" />}
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Drawer Info / Settings / FAQ Modal */}
      <Modal
        visible={!!drawerInfoModal}
        transparent
        animationType="fade"
        onRequestClose={() => setDrawerInfoModal(null)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setDrawerInfoModal(null)}
        >
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <Text style={styles.modalTitle}>
              {drawerInfoModal === 'contact'
                ? 'Contact Us'
                : drawerInfoModal === 'settings'
                ? 'Settings'
                : 'Helps & FAQs'}
            </Text>

            {drawerInfoModal === 'contact' && (
              <View style={{ gap: 8 }}>
                <Text style={styles.modalBodyText}>Email: support@eventhub.io</Text>
                <Text style={styles.modalBodyText}>Hotline: +1 (800) 555-0199</Text>
                <Text style={styles.modalBodyText}>Office: 36 Guild Street, London, UK</Text>
              </View>
            )}

            {drawerInfoModal === 'settings' && (
              <View style={{ gap: 14 }}>
                <View style={styles.settingRow}>
                  <Text style={styles.modalBodyText}>Push Notifications</Text>
                  <Switch
                    value={user.notificationsEnabled}
                    onValueChange={(val) =>
                      updateUserProfile({ notificationsEnabled: val })
                    }
                    trackColor={{ false: '#E2E8F0', true: '#5669FF' }}
                  />
                </View>
                <Text style={styles.modalBodyText}>
                  Account: {user.email}
                </Text>
              </View>
            )}

            {drawerInfoModal === 'faq' && (
              <View style={{ gap: 10 }}>
                <Text style={styles.faqQ}>How do I book an event ticket?</Text>
                <Text style={styles.modalBodyText}>
                  Open any event card, tap BUY TICKET, choose your tier & quantity, and confirm.
                </Text>
                <Text style={styles.faqQ}>Where are my saved events?</Text>
                <Text style={styles.modalBodyText}>
                  Open the menu and select Bookmark, or filter inside Events.
                </Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setDrawerInfoModal(null)}
            >
              <Text style={styles.modalCloseBtnText}>CLOSE</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Create Event Modal */}
      <CreateEventModal
        visible={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />

      {/* Messages Modal */}
      <MessageModal
        visible={showMessageModal}
        onClose={() => setShowMessageModal(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  drawerWrapper: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  mainScreen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: -8, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 18,
    elevation: 12,
  },
  drawerOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 99,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    paddingBottom: 95,
  },
  header: {
    backgroundColor: '#4A5AE8',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 36 : 10,
    paddingBottom: 22,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  menuIconBtn: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  locationContainer: {
    alignItems: 'center',
  },
  locationDropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationLabel: {
    fontSize: 12,
    color: '#D2D6FF',
  },
  locationCity: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
  bellBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  bellBadge: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00F8FF',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 42,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchDivider: {
    width: 1,
    height: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 6,
  },
  filterIconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  categoryOuter: {
    marginTop: 6,
    marginHorizontal: -20,
  },
  categoryScroll: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  categoryChipSelected: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 22,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#120D26',
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 14,
    color: '#747688',
  },
  eventsScroll: {
    paddingHorizontal: 20,
    gap: 16,
  },
  eventCard: {
    width: 235,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F0F2F6',
  },
  eventImageWrap: {
    width: '100%',
    height: 130,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 12,
  },
  eventCardImg: {
    width: '100%',
    height: '100%',
  },
  dateBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
  },
  dateDay: {
    color: '#EB5757',
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 18,
  },
  dateMonth: {
    color: '#EB5757',
    fontSize: 9,
    fontWeight: '700',
  },
  cardBookmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderRadius: 7,
    padding: 5,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 8,
  },
  attendeesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  smallAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  goingNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5669FF',
    marginLeft: 6,
  },
  cardLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardLocationText: {
    fontSize: 12,
    color: '#747688',
    flex: 1,
  },
  inviteBanner: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: '#D7FAFD',
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    overflow: 'hidden',
  },
  inviteLeft: {
    flex: 1,
  },
  inviteTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 4,
  },
  inviteSubtitle: {
    fontSize: 13,
    color: '#484D70',
    marginBottom: 10,
  },
  invitePillBtn: {
    backgroundColor: '#00F8FF',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  invitePillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  inviteRight: {
    width: 115,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nearbyCard: {
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F2F6',
    marginBottom: 16,
  },
  nearbyImg: {
    width: 72,
    height: 72,
    borderRadius: 12,
  },
  nearbyContent: {
    flex: 1,
  },
  nearbyDate: {
    fontSize: 12,
    color: '#5669FF',
    fontWeight: '600',
    marginBottom: 4,
  },
  nearbyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 6,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 70,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingBottom: Platform.OS === 'ios' ? 14 : 0,
    paddingHorizontal: 6,
  },
  tabBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabLabel: {
    fontSize: 11,
    color: '#747688',
    marginTop: 3,
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#5669FF',
    fontWeight: '700',
  },
  centerPlusBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -24,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  emptyCategoryCard: {
    width: 260,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E6E9F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyCatText: {
    fontSize: 13,
    color: '#747688',
    textAlign: 'center',
    lineHeight: 20,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 14,
  },
  cityOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  cityOptionActive: {
    backgroundColor: '#EEF0FF',
  },
  cityOptionText: {
    fontSize: 14,
    color: '#3C3E56',
    fontWeight: '500',
  },
  cityOptionTextActive: {
    color: '#5669FF',
    fontWeight: '700',
  },
  modalBodyText: {
    fontSize: 14,
    color: '#4A4D65',
    lineHeight: 20,
  },
  faqQ: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
    marginTop: 4,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalCloseBtn: {
    marginTop: 18,
    backgroundColor: '#5669FF',
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  gpsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#5669FF',
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  gpsBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  distanceTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#29D697',
    backgroundColor: '#E9FBF4',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
  },
});
