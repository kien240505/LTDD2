import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import Svg, { Path, Rect, Text as SvgText } from 'react-native-svg';
import { EventThumbnail } from '../components/EventThumbnails';
import { useApp } from '../context/AppContext';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const categories = [
  { id: 'all', name: 'All', color: '#120D26', icon: 'apps' },
  { id: 'sports', name: 'Sports', color: '#F0635A', icon: 'basketball' },
  { id: 'music', name: 'Music', color: '#5669FF', icon: 'musical-notes' },
  { id: 'food', name: 'Food', color: '#29D697', icon: 'restaurant' },
  { id: 'art', name: 'Art', color: '#46CDFB', icon: 'color-palette' },
];

export default function MapViewScreen({ onBack, onSelectEvent }) {
  const { events, bookmarkedIds, toggleBookmark, setSelectedEventId, showToast } =
    useApp();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPinId, setSelectedPinId] = useState('2');
  const [searchQuery, setSearchQuery] = useState('');

  const mapPins = events.filter((e) => !e.isPast);

  const visiblePins = mapPins.filter((pin) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      pin.title.toLowerCase().includes(q) ||
      pin.location.toLowerCase().includes(q) ||
      pin.category.toLowerCase().includes(q);
    const matchesCategory =
      activeCategory === 'all' || pin.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedEvent =
    visiblePins.find((pin) => pin.id === selectedPinId) ||
    visiblePins[0] ||
    mapPins[0];

  const isBookmarked = selectedEvent
    ? bookmarkedIds.includes(selectedEvent.id)
    : false;

  const handleRecenter = () => {
    const firstPin = visiblePins[0] || mapPins[0];
    if (firstPin) {
      setSelectedPinId(firstPin.id);
    }
    showToast('Centered on nearby events in your area', 'info');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Realistic Stylized Map Canvas Background */}
      <View style={styles.mapCanvas}>
        <Svg width={SCREEN_WIDTH} height={SCREEN_HEIGHT} viewBox={`0 0 ${SCREEN_WIDTH} ${SCREEN_HEIGHT}`}>
          {/* Base Map Land */}
          <Rect x="0" y="0" width={SCREEN_WIDTH} height={SCREEN_HEIGHT} fill="#F3F4F6" />

          {/* Park Green Areas */}
          <Path
            d={`M -20 180 Q 80 120 160 210 T 60 360 Z`}
            fill="#E5F3EC"
          />
          <Path
            d={`M ${SCREEN_WIDTH - 120} 280 Q ${SCREEN_WIDTH - 20} 220 ${SCREEN_WIDTH + 40} 340 L ${SCREEN_WIDTH + 40} 460 L ${SCREEN_WIDTH - 100} 440 Z`}
            fill="#E5F3EC"
          />

          {/* Major Streets (White Roads with Grey Borders) */}
          {/* Northup Way */}
          <Path
            d={`M -20 220 L ${SCREEN_WIDTH + 20} 220`}
            stroke="#FFFFFF"
            strokeWidth="22"
          />
          <Path
            d={`M -20 220 L ${SCREEN_WIDTH + 20} 220`}
            stroke="#E2E5EB"
            strokeWidth="2"
          />

          {/* 164th Ave NE */}
          <Path
            d={`M 140 -20 L 140 ${SCREEN_HEIGHT + 20}`}
            stroke="#FFFFFF"
            strokeWidth="24"
          />
          <Path
            d={`M 140 -20 L 140 ${SCREEN_HEIGHT + 20}`}
            stroke="#E2E5EB"
            strokeWidth="2"
          />

          {/* NE 8th St */}
          <Path
            d={`M -20 380 L ${SCREEN_WIDTH + 20} 380`}
            stroke="#FFFFFF"
            strokeWidth="20"
          />
          <Path
            d={`M -20 380 L ${SCREEN_WIDTH + 20} 380`}
            stroke="#E2E5EB"
            strokeWidth="2"
          />

          {/* Secondary diagonal street */}
          <Path
            d={`M -20 140 L ${SCREEN_WIDTH + 20} 480`}
            stroke="#FFFFFF"
            strokeWidth="16"
          />

          {/* Street Labels */}
          <SvgText
            x="146"
            y="130"
            fill="#9CA3AF"
            fontSize="9"
            fontWeight="600"
            letterSpacing="1"
            transform="rotate(90 146 130)"
          >
            164th Ave NE
          </SvgText>

          <SvgText
            x="240"
            y="215"
            fill="#9CA3AF"
            fontSize="9"
            fontWeight="600"
            letterSpacing="0.8"
          >
            Northup Way
          </SvgText>

          <SvgText
            x="230"
            y="170"
            fill="#6B7280"
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.2"
          >
            NORTHEAST
          </SvgText>
          <SvgText
            x="230"
            y="184"
            fill="#6B7280"
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.2"
          >
            BELLEVUE
          </SvgText>

          <SvgText
            x="180"
            y="375"
            fill="#9CA3AF"
            fontSize="9"
            fontWeight="600"
            letterSpacing="0.8"
          >
            NE 8th St
          </SvgText>
        </Svg>

        {/* Map Pins (Interactive) */}
        {visiblePins.map((pin) => {
          const isSelected = selectedEvent && pin.id === selectedEvent.id;
          const iconName =
            pin.category === 'food'
              ? 'restaurant'
              : pin.category === 'sports'
              ? 'basketball'
              : pin.category === 'art'
              ? 'color-palette'
              : 'musical-notes';
          return (
            <TouchableOpacity
              key={pin.id}
              activeOpacity={0.8}
              onPress={() => setSelectedPinId(pin.id)}
              style={[
                styles.mapPinContainer,
                { left: pin.mapCoords?.x || 150, top: pin.mapCoords?.y || 220 },
                isSelected && styles.mapPinContainerSelected,
              ]}
            >
              <View style={[styles.mapPinBox, { backgroundColor: pin.pinColor || '#5669FF' }]}>
                <Ionicons name={iconName} size={17} color="#FFFFFF" />
              </View>
              {isSelected && <View style={styles.pinPointer} />}
            </TouchableOpacity>
          );
        })}

        {/* User Location Pulse Target Pin */}
        <View style={[styles.userPulsePin, { left: 280, top: 380 }]}>
          <View style={styles.userPulseOuter}>
            <View style={styles.userPulseInner}>
              <Ionicons name="navigate" size={12} color="#FFFFFF" />
            </View>
          </View>
        </View>
      </View>

      {/* Floating Top Header Section */}
      <SafeAreaView style={styles.topSafeArea}>
        {/* Top Search Bar & Crosshair Target */}
        <View style={styles.searchHeaderRow}>
          <TouchableOpacity onPress={onBack} style={styles.headerBackBtn}>
            <Feather name="arrow-left" size={22} color="#120D26" />
          </TouchableOpacity>

          <View style={styles.searchInputBox}>
            <TextInput
              placeholder="Find for food or restaurant..."
              placeholderTextColor="#9CA3AF"
              style={styles.mapSearchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <TouchableOpacity
            style={styles.locateBtn}
            activeOpacity={0.8}
            onPress={handleRecenter}
          >
            <Ionicons name="locate" size={20} color="#5669FF" />
          </TouchableOpacity>
        </View>

        {/* Horizontal Category Chips */}
        <View style={styles.categoryChipsWrap}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryChip,
                    active && { backgroundColor: cat.color },
                  ]}
                  onPress={() =>
                    setActiveCategory(active && cat.id !== 'all' ? 'all' : cat.id)
                  }
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={cat.icon}
                    size={16}
                    color={active ? '#FFFFFF' : cat.color}
                    style={{ marginRight: 6 }}
                  />
                  <Text
                    style={[
                      styles.categoryChipText,
                      active && styles.categoryChipTextActive,
                    ]}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </SafeAreaView>

      {/* Floating Compass / Recenter FAB */}
      <TouchableOpacity
        style={styles.compassFab}
        activeOpacity={0.85}
        onPress={handleRecenter}
      >
        <Ionicons name="compass-outline" size={24} color="#5669FF" />
      </TouchableOpacity>

      {/* Bottom Floating Event Card */}
      {selectedEvent && (
        <View style={styles.bottomCardWrapper}>
          <TouchableOpacity
            style={styles.floatingCard}
            activeOpacity={0.9}
            onPress={() => {
              setSelectedEventId(selectedEvent.id);
              if (onSelectEvent) onSelectEvent(selectedEvent);
            }}
          >
            {/* Left Thumbnail */}
            <View style={styles.cardThumb}>
              <EventThumbnail type={selectedEvent.thumbType} size={74} />
            </View>

            {/* Right Content */}
            <View style={styles.cardBody}>
              {/* Date & Bookmark */}
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardDateText}>{selectedEvent.shortDate}</Text>
                <TouchableOpacity
                  onPress={() => toggleBookmark(selectedEvent.id)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons
                    name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={18}
                    color="#EB5757"
                  />
                </TouchableOpacity>
              </View>

            {/* Title */}
            <Text style={styles.cardTitleText} numberOfLines={2}>
              {selectedEvent.title}
            </Text>

            {/* Location */}
            <View style={styles.cardLocRow}>
              <Feather name="map-pin" size={13} color="#747688" style={{ marginRight: 4 }} />
              <Text style={styles.cardLocText} numberOfLines={1}>
                {selectedEvent.location}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  mapCanvas: {
    ...StyleSheet.absoluteFillObject,
  },
  topSafeArea: {
    position: 'absolute',
    top: Platform.OS === 'android' ? (StatusBar.currentHeight || 20) : 10,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  searchHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 12,
  },
  headerBackBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  searchInputBox: {
    flex: 1,
    height: 46,
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    paddingHorizontal: 16,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  mapSearchInput: {
    fontSize: 14,
    color: '#120D26',
    fontWeight: '500',
    paddingVertical: 0,
  },
  locateBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  categoryChipsWrap: {
    paddingLeft: 16,
  },
  categoryScroll: {
    gap: 10,
    paddingRight: 20,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3C3E56',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  mapPinContainer: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 5,
  },
  mapPinContainerSelected: {
    transform: [{ scale: 1.15 }],
    zIndex: 8,
  },
  mapPinBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  pinPointer: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#29D697',
  },
  userPulsePin: {
    position: 'absolute',
    zIndex: 4,
  },
  userPulseOuter: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(86, 105, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userPulseInner: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  compassFab: {
    position: 'absolute',
    right: 20,
    bottom: 150,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 10,
  },
  bottomCardWrapper: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    zIndex: 10,
  },
  floatingCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    shadowColor: '#120D26',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  cardThumb: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  cardBody: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardDateText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5669FF',
  },
  cardTitleText: {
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
});
