import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image,
  Linking,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { EventThumbnail } from '../components/EventThumbnails';
import GoogleMapCanvas from '../components/GoogleMapCanvas';
import { haversineDistanceKm, formatDistanceKm } from '../utils/locationHelper';
import { useApp } from '../context/AppContext';

const categories = [
  { id: 'all', name: 'All', color: '#120D26', icon: 'apps' },
  { id: 'sports', name: 'Sports', color: '#F0635A', icon: 'basketball' },
  { id: 'music', name: 'Music', color: '#5669FF', icon: 'musical-notes' },
  { id: 'food', name: 'Food', color: '#29D697', icon: 'restaurant' },
  { id: 'art', name: 'Art', color: '#46CDFB', icon: 'color-palette' },
];

export default function MapViewScreen({ onBack, onSelectEvent }) {
  const insets = useSafeAreaInsets();
  const mapRef = useRef(null);
  const {
    events,
    bookmarkedIds,
    toggleBookmark,
    setSelectedEventId,
    userLocation,
    isLocating,
    refreshUserLocation,
    showToast,
  } = useApp();

  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPinId, setSelectedPinId] = useState('vn-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapMode, setMapMode] = useState('google'); // 'google' | 'native'
  const [mapType, setMapType] = useState('standard'); // 'standard' | 'satellite'
  const [zoomLevel, setZoomLevel] = useState(14);

  const mapPins = events.filter((e) => !e.isPast);

  const visiblePins = mapPins
    .filter((pin) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        pin.title.toLowerCase().includes(q) ||
        pin.location.toLowerCase().includes(q) ||
        pin.category.toLowerCase().includes(q);
      const matchesCategory =
        activeCategory === 'all' || pin.category === activeCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      const distA = haversineDistanceKm(userLocation, a.coords) ?? 99999;
      const distB = haversineDistanceKm(userLocation, b.coords) ?? 99999;
      return distA - distB;
    });

  const selectedEvent =
    visiblePins.find((pin) => pin.id === selectedPinId) ||
    visiblePins[0] ||
    null;

  const selectedDistance = selectedEvent
    ? formatDistanceKm(haversineDistanceKm(userLocation, selectedEvent.coords))
    : '';

  const isBookmarked = selectedEvent
    ? bookmarkedIds.includes(selectedEvent.id)
    : false;

  const handleSelectPin = (pin) => {
    setSelectedPinId(pin.id);
    if (pin.coords && mapRef.current) {
      mapRef.current.recenter(pin.coords.latitude, pin.coords.longitude, zoomLevel);
    }
  };

  const handleZoom = (delta) => {
    if (mapRef.current) {
      mapRef.current.zoomBy(delta);
    } else {
      setZoomLevel((z) => Math.max(10, Math.min(19, z + delta)));
    }
  };

  const handleLocateMe = async () => {
    const loc = await refreshUserLocation();
    const targetLoc = loc || userLocation;
    if (targetLoc && mapRef.current) {
      mapRef.current.recenter(targetLoc.latitude, targetLoc.longitude, 14);
    }
    if (loc) {
      const sorted = [...visiblePins].sort((a, b) => {
        const dA = haversineDistanceKm(loc, a.coords) ?? 99999;
        const dB = haversineDistanceKm(loc, b.coords) ?? 99999;
        return dA - dB;
      });
      if (sorted[0]) {
        setSelectedPinId(sorted[0].id);
      }
    }
    setZoomLevel(14);
  };

  const handleRecenter = () => {
    const target = selectedEvent || visiblePins[0] || mapPins[0];
    if (target) {
      setSelectedPinId(target.id);
      if (target.coords && mapRef.current) {
        mapRef.current.recenter(target.coords.latitude, target.coords.longitude, 14);
      }
    }
    setZoomLevel(14);
    showToast('Centered on event location', 'info');
  };

  const handleOpenInGoogleMaps = async () => {
    if (!selectedEvent) return;
    const lat = selectedEvent.coords?.latitude ?? 10.7769;
    const lng = selectedEvent.coords?.longitude ?? 106.7009;
    const url = userLocation?.isRealGps
      ? `https://www.google.com/maps/dir/?api=1&origin=${userLocation.latitude},${userLocation.longitude}&destination=${lat},${lng}`
      : `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    try {
      await Linking.openURL(url);
    } catch (_) {
      showToast('Could not open Google Maps app', 'error');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Google Maps / Native Map Canvas */}
      <GoogleMapCanvas
        ref={mapRef}
        pins={visiblePins}
        selectedEvent={selectedEvent}
        userLocation={userLocation}
        mapMode={mapMode}
        mapType={mapType}
        zoomLevel={zoomLevel}
        onSelectPin={handleSelectPin}
        onZoomChange={setZoomLevel}
        onFallbackToNative={() => {
          if (mapMode !== 'native') {
            setMapMode('native');
            showToast('Switched to offline Native Map', 'info');
          }
        }}
      />

      {/* Floating Top Header Section (SafeArea Aware) */}
      <View
        style={[
          styles.topSafeArea,
          { top: Math.max(insets.top + 8, 18) },
        ]}
        pointerEvents="box-none"
      >
        {/* Top Search Bar & Locate Target */}
        <View style={styles.searchHeaderRow}>
          <TouchableOpacity onPress={onBack} style={styles.headerBackBtn}>
            <Feather name="arrow-left" size={22} color="#120D26" />
          </TouchableOpacity>

          <View style={styles.searchInputBox}>
            <TextInput
              placeholder="Search events, venues, food..."
              placeholderTextColor="#9CA3AF"
              style={styles.mapSearchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                style={{ padding: 4 }}
              >
                <Feather name="x" size={16} color="#9CA3AF" />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            style={styles.locateBtn}
            activeOpacity={0.8}
            onPress={handleLocateMe}
            disabled={isLocating}
          >
            <Ionicons
              name={isLocating ? 'hourglass-outline' : 'locate'}
              size={20}
              color="#5669FF"
            />
          </TouchableOpacity>
        </View>

        {/* Horizontal Category Chips */}
        <View style={styles.categoryChipsWrap}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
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

        {/* Map Layer Controls: Google Maps / Native Map & Satellite */}
        <View style={styles.layerBar}>
          {Platform.OS !== 'web' && (
            <TouchableOpacity
              style={[
                styles.layerChip,
                mapMode === 'google' && styles.layerChipActive,
              ]}
              onPress={() =>
                setMapMode(mapMode === 'google' ? 'native' : 'google')
              }
            >
              <Ionicons
                name="logo-google"
                size={13}
                color={mapMode === 'google' ? '#FFFFFF' : '#5669FF'}
              />
              <Text
                style={[
                  styles.layerChipText,
                  mapMode === 'google' && styles.layerChipTextActive,
                ]}
              >
                {mapMode === 'google' ? 'Google Maps' : 'Native Map'}
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[
              styles.layerChip,
              mapType === 'satellite' && styles.layerChipActive,
            ]}
            onPress={() =>
              setMapType(mapType === 'standard' ? 'satellite' : 'standard')
            }
          >
            <Feather
              name="layers"
              size={13}
              color={mapType === 'satellite' ? '#FFFFFF' : '#5669FF'}
            />
            <Text
              style={[
                styles.layerChipText,
                mapType === 'satellite' && styles.layerChipTextActive,
              ]}
            >
              {mapType === 'satellite' ? 'Satellite' : 'Streets'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.layerChip,
              userLocation?.isRealGps && styles.layerChipActive,
            ]}
            onPress={handleLocateMe}
            disabled={isLocating}
          >
            <Ionicons
              name="navigate-circle"
              size={14}
              color={userLocation?.isRealGps ? '#FFFFFF' : '#5669FF'}
            />
            <Text
              style={[
                styles.layerChipText,
                userLocation?.isRealGps && styles.layerChipTextActive,
              ]}
            >
              {isLocating ? 'Đang định vị...' : 'Vị trí của tôi'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Right Map Controls: Zoom +/- & Compass Recenter */}
      <View
        style={[
          styles.mapControlsCol,
          { bottom: Math.max(insets.bottom + 150, 170) },
        ]}
      >
        <View style={styles.zoomGroup}>
          <TouchableOpacity
            style={styles.zoomBtn}
            onPress={() => handleZoom(1)}
            activeOpacity={0.8}
          >
            <Feather name="plus" size={18} color="#120D26" />
          </TouchableOpacity>
          <View style={styles.zoomDivider} />
          <TouchableOpacity
            style={styles.zoomBadgeBtn}
            onPress={handleRecenter}
            activeOpacity={0.8}
          >
            <Text style={styles.zoomBadgeText}>{zoomLevel}x</Text>
          </TouchableOpacity>
          <View style={styles.zoomDivider} />
          <TouchableOpacity
            style={styles.zoomBtn}
            onPress={() => handleZoom(-1)}
            activeOpacity={0.8}
          >
            <Feather name="minus" size={18} color="#120D26" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.compassFab}
          activeOpacity={0.85}
          onPress={handleRecenter}
        >
          <Ionicons name="compass-outline" size={24} color="#5669FF" />
        </TouchableOpacity>
      </View>

      {/* Bottom Floating Event Card + Quick Pin Switcher */}
      <View
        style={[
          styles.bottomCardWrapper,
          { bottom: Math.max(insets.bottom + 14, 24) },
        ]}
      >
        {selectedEvent ? (
          <View>
            {/* Quick pin selector pills */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.quickPinsRow}
            >
              {visiblePins.map((pin) => {
                const active = pin.id === selectedEvent.id;
                return (
                  <TouchableOpacity
                    key={pin.id}
                    style={[
                      styles.quickPinPill,
                      active && styles.quickPinPillActive,
                    ]}
                    onPress={() => handleSelectPin(pin)}
                  >
                    <Text
                      style={[
                        styles.quickPinText,
                        active && styles.quickPinTextActive,
                      ]}
                      numberOfLines={1}
                    >
                      {pin.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <TouchableOpacity
              style={styles.floatingCard}
              activeOpacity={0.9}
              onPress={() => {
                setSelectedEventId(selectedEvent.id);
                if (onSelectEvent) onSelectEvent(selectedEvent);
              }}
            >
              <View style={styles.cardThumb}>
                {selectedEvent.imageUrl && !selectedEvent.useLocalHero ? (
                  <Image
                    source={{ uri: selectedEvent.imageUrl }}
                    style={{ width: 74, height: 74 }}
                    resizeMode="cover"
                  />
                ) : (
                  <EventThumbnail type={selectedEvent.thumbType} size={74} />
                )}
              </View>

              <View style={styles.cardBody}>
                <View style={styles.cardHeaderRow}>
                  <Text style={styles.cardDateText}>
                    {selectedEvent.shortDate}
                    {selectedDistance ? ` • ${selectedDistance}` : ''}
                  </Text>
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

                <Text style={styles.cardTitleText} numberOfLines={1}>
                  {selectedEvent.title}
                </Text>

                <View style={styles.cardLocRow}>
                  <Feather
                    name="map-pin"
                    size={12}
                    color="#747688"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={styles.cardLocText} numberOfLines={1}>
                    {selectedEvent.location}
                  </Text>
                  <TouchableOpacity
                    style={styles.directionsBtn}
                    onPress={handleOpenInGoogleMaps}
                  >
                    <Ionicons name="navigate" size={11} color="#FFFFFF" />
                    <Text style={styles.directionsText}>Chỉ đường</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyCardTitle}>No events match your filter</Text>
            <TouchableOpacity
              style={styles.resetMapBtn}
              onPress={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
            >
              <Text style={styles.resetMapBtnText}>Show All Pins</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F3F6',
    overflow: 'hidden',
  },
  topSafeArea: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 10,
  },
  searchHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 10,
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
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  mapSearchInput: {
    flex: 1,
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
  layerBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 8,
    gap: 8,
  },
  layerChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  layerChipActive: {
    backgroundColor: '#5669FF',
  },
  layerChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#3C3E56',
  },
  layerChipTextActive: {
    color: '#FFFFFF',
  },
  mapControlsCol: {
    position: 'absolute',
    right: 18,
    alignItems: 'center',
    gap: 12,
    zIndex: 10,
  },
  zoomGroup: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    width: 44,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  zoomBtn: {
    width: 44,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoomBadgeBtn: {
    width: 44,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FE',
  },
  zoomBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#5669FF',
  },
  zoomDivider: {
    width: 24,
    height: 1,
    backgroundColor: '#EEF0F4',
  },
  compassFab: {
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
  },
  bottomCardWrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 10,
  },
  quickPinsRow: {
    gap: 8,
    paddingBottom: 8,
  },
  quickPinPill: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    maxWidth: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  quickPinPillActive: {
    backgroundColor: '#120D26',
  },
  quickPinText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#3C3E56',
  },
  quickPinTextActive: {
    color: '#FFFFFF',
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
  directionsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5669FF',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 4,
    marginLeft: 6,
  },
  directionsText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#120D26',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  emptyCardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#120D26',
  },
  resetMapBtn: {
    backgroundColor: '#5669FF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  resetMapBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
