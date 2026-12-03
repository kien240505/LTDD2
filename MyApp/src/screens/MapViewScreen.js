import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions,
  Animated,
  PanResponder,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import Svg, { Path, Rect, Circle, Text as SvgText } from 'react-native-svg';
import { EventThumbnail } from '../components/EventThumbnails';
import { useApp } from '../context/AppContext';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAP_CANVAS_W = Math.max(SCREEN_WIDTH * 1.8, 720);
const MAP_CANVAS_H = Math.max(SCREEN_HEIGHT * 1.6, 1080);
const MAP_OFFSET_X = (MAP_CANVAS_W - SCREEN_WIDTH) / 2;
const MAP_OFFSET_Y = (MAP_CANVAS_H - SCREEN_HEIGHT) / 2;

const categories = [
  { id: 'all', name: 'All', color: '#120D26', icon: 'apps' },
  { id: 'sports', name: 'Sports', color: '#F0635A', icon: 'basketball' },
  { id: 'music', name: 'Music', color: '#5669FF', icon: 'musical-notes' },
  { id: 'food', name: 'Food', color: '#29D697', icon: 'restaurant' },
  { id: 'art', name: 'Art', color: '#46CDFB', icon: 'color-palette' },
];

export default function MapViewScreen({ onBack, onSelectEvent }) {
  const insets = useSafeAreaInsets();
  const { events, bookmarkedIds, toggleBookmark, setSelectedEventId, showToast } =
    useApp();

  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPinId, setSelectedPinId] = useState('2');
  const [searchQuery, setSearchQuery] = useState('');
  const [zoomLevel, setZoomLevel] = useState(1);

  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const currentPan = useRef({ x: 0, y: 0 });
  const zoomRef = useRef(1);
  const pinchStartDist = useRef(null);
  const pinchStartScale = useRef(1);
  const isPinching = useRef(false);
  const lastTapRef = useRef(0);

  const clampScale = (val) => Math.max(0.7, Math.min(2.4, val));

  const clampPan = (x, y, scale = zoomRef.current) => {
    const maxX = MAP_OFFSET_X * scale + 80;
    const maxY = MAP_OFFSET_Y * scale + 80;
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  };

  const getTouchDistance = (touches) => {
    const [a, b] = touches;
    return Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY);
  };

  const applyZoomImmediate = (nextScale) => {
    const clamped = clampScale(nextScale);
    zoomRef.current = clamped;
    scaleAnim.setValue(clamped);
    setZoomLevel(Number(clamped.toFixed(2)));
  };

  const animateZoomTo = (nextScale) => {
    const clamped = clampScale(Number(nextScale.toFixed(2)));
    zoomRef.current = clamped;
    setZoomLevel(clamped);
    Animated.spring(scaleAnim, {
      toValue: clamped,
      useNativeDriver: false,
      friction: 7,
    }).start();
    const clampedPan = clampPan(currentPan.current.x, currentPan.current.y, clamped);
    if (
      clampedPan.x !== currentPan.current.x ||
      clampedPan.y !== currentPan.current.y
    ) {
      currentPan.current = clampedPan;
      Animated.spring(pan, {
        toValue: clampedPan,
        useNativeDriver: false,
        friction: 7,
      }).start();
    }
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: (evt) => evt.nativeEvent.touches.length === 2,
      onMoveShouldSetPanResponder: (evt, gestureState) =>
        evt.nativeEvent.touches.length === 2 ||
        Math.abs(gestureState.dx) > 4 ||
        Math.abs(gestureState.dy) > 4,
      onPanResponderGrant: (evt) => {
        if (evt.nativeEvent.touches.length === 2) {
          isPinching.current = true;
          pinchStartDist.current = getTouchDistance(evt.nativeEvent.touches);
          pinchStartScale.current = zoomRef.current;
        } else {
          isPinching.current = false;
          pan.setOffset({ x: currentPan.current.x, y: currentPan.current.y });
          pan.setValue({ x: 0, y: 0 });
        }
      },
      onPanResponderMove: (evt, gestureState) => {
        const touches = evt.nativeEvent.touches;
        if (touches.length === 2) {
          const dist = getTouchDistance(touches);
          if (!isPinching.current || !pinchStartDist.current) {
            isPinching.current = true;
            pinchStartDist.current = dist;
            pinchStartScale.current = zoomRef.current;
            pan.flattenOffset();
            return;
          }
          const ratio = dist / pinchStartDist.current;
          applyZoomImmediate(pinchStartScale.current * ratio);
        } else if (!isPinching.current) {
          pan.setValue({ x: gestureState.dx, y: gestureState.dy });
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (isPinching.current) {
          isPinching.current = false;
          pinchStartDist.current = null;
          animateZoomTo(zoomRef.current);
          return;
        }
        pan.flattenOffset();
        if (Math.abs(gestureState.dx) < 4 && Math.abs(gestureState.dy) < 4) {
          const now = Date.now();
          if (now - lastTapRef.current < 280) {
            animateZoomTo(zoomRef.current >= 1.5 ? 1 : 1.6);
            lastTapRef.current = 0;
          } else {
            lastTapRef.current = now;
          }
          return;
        }
        const clamped = clampPan(
          currentPan.current.x + gestureState.dx,
          currentPan.current.y + gestureState.dy
        );
        currentPan.current = clamped;
        Animated.spring(pan, {
          toValue: clamped,
          useNativeDriver: false,
          friction: 7,
        }).start();
      },
      onPanResponderTerminate: () => {
        isPinching.current = false;
        pinchStartDist.current = null;
        pan.flattenOffset();
      },
    })
  ).current;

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
    null;

  const isBookmarked = selectedEvent
    ? bookmarkedIds.includes(selectedEvent.id)
    : false;

  const animatePanTo = (x, y) => {
    const clamped = clampPan(x, y);
    currentPan.current = clamped;
    Animated.spring(pan, {
      toValue: clamped,
      useNativeDriver: false,
      friction: 7,
    }).start();
  };

  const handleSelectPin = (pin) => {
    setSelectedPinId(pin.id);
    const targetX = SCREEN_WIDTH / 2 - (pin.mapCoords?.x || 180);
    const targetY = SCREEN_HEIGHT * 0.45 - (pin.mapCoords?.y || 320);
    animatePanTo(targetX * 0.6, targetY * 0.6);
  };

  const handleZoom = (delta) => {
    animateZoomTo(zoomRef.current + delta);
  };

  const handleRecenter = () => {
    animatePanTo(0, 0);
    animateZoomTo(1);
    const firstPin = visiblePins[0] || mapPins[0];
    if (firstPin) {
      setSelectedPinId(firstPin.id);
    }
    showToast('Centered on your location', 'info');
  };

  const getPinIcon = (category) => {
    switch (category) {
      case 'food':
        return 'restaurant';
      case 'sports':
        return 'basketball';
      case 'art':
        return 'color-palette';
      case 'business':
        return 'briefcase';
      case 'family':
        return 'people';
      default:
        return 'musical-notes';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Interactive Pannable & Zoomable Map Canvas */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.mapCanvas,
          {
            width: MAP_CANVAS_W,
            height: MAP_CANVAS_H,
            left: -MAP_OFFSET_X,
            top: -MAP_OFFSET_Y,
            transform: [
              { translateX: pan.x },
              { translateY: pan.y },
              { scale: scaleAnim },
            ],
          },
        ]}
      >
        <Svg
          width={MAP_CANVAS_W}
          height={MAP_CANVAS_H}
          viewBox={`0 0 ${MAP_CANVAS_W} ${MAP_CANVAS_H}`}
        >
          {/* Base Map Land */}
          <Rect x="0" y="0" width={MAP_CANVAS_W} height={MAP_CANVAS_H} fill="#F1F3F6" />

          {/* Urban City Blocks */}
          <Rect x={MAP_OFFSET_X + 30} y={MAP_OFFSET_Y + 235} width="95" height="90" rx="8" fill="#E9ECEF" />
          <Rect x={MAP_OFFSET_X + 165} y={MAP_OFFSET_Y + 235} width="110" height="120" rx="8" fill="#E9ECEF" />
          <Rect x={MAP_OFFSET_X + 165} y={MAP_OFFSET_Y + 395} width="120" height="95" rx="8" fill="#E9ECEF" />
          <Rect x={MAP_OFFSET_X + 35} y={MAP_OFFSET_Y + 395} width="90" height="110" rx="8" fill="#E9ECEF" />

          {/* Park Green Areas */}
          <Path
            d={`M ${MAP_OFFSET_X - 60} ${MAP_OFFSET_Y + 190} Q ${MAP_OFFSET_X + 75} ${MAP_OFFSET_Y + 130} ${MAP_OFFSET_X + 145} ${MAP_OFFSET_Y + 225} T ${MAP_OFFSET_X + 55} ${MAP_OFFSET_Y + 375} Z`}
            fill="#DCEFE3"
          />
          <Path
            d={`M ${MAP_OFFSET_X + SCREEN_WIDTH - 130} ${MAP_OFFSET_Y + 270} Q ${MAP_OFFSET_X + SCREEN_WIDTH - 10} ${MAP_OFFSET_Y + 210} ${MAP_OFFSET_X + SCREEN_WIDTH + 90} ${MAP_OFFSET_Y + 340} L ${MAP_OFFSET_X + SCREEN_WIDTH + 90} ${MAP_OFFSET_Y + 470} L ${MAP_OFFSET_X + SCREEN_WIDTH - 110} ${MAP_OFFSET_Y + 445} Z`}
            fill="#DCEFE3"
          />

          {/* Scenic River / Lake */}
          <Path
            d={`M 0 ${MAP_OFFSET_Y + 560} Q ${MAP_CANVAS_W * 0.35} ${MAP_OFFSET_Y + 520} ${MAP_CANVAS_W * 0.7} ${MAP_OFFSET_Y + 600} T ${MAP_CANVAS_W} ${MAP_OFFSET_Y + 575} L ${MAP_CANVAS_W} ${MAP_CANVAS_H} L 0 ${MAP_CANVAS_H} Z`}
            fill="#D8ECFA"
          />

          {/* Major Streets */}
          <Path
            d={`M 0 ${MAP_OFFSET_Y + 220} L ${MAP_CANVAS_W} ${MAP_OFFSET_Y + 220}`}
            stroke="#FFFFFF"
            strokeWidth="22"
          />
          <Path
            d={`M 0 ${MAP_OFFSET_Y + 220} L ${MAP_CANVAS_W} ${MAP_OFFSET_Y + 220}`}
            stroke="#DDE1E8"
            strokeWidth="2"
          />

          <Path
            d={`M ${MAP_OFFSET_X + 140} 0 L ${MAP_OFFSET_X + 140} ${MAP_CANVAS_H}`}
            stroke="#FFFFFF"
            strokeWidth="24"
          />
          <Path
            d={`M ${MAP_OFFSET_X + 140} 0 L ${MAP_OFFSET_X + 140} ${MAP_CANVAS_H}`}
            stroke="#DDE1E8"
            strokeWidth="2"
          />

          <Path
            d={`M ${MAP_OFFSET_X + 295} 0 L ${MAP_OFFSET_X + 295} ${MAP_CANVAS_H}`}
            stroke="#FFFFFF"
            strokeWidth="16"
          />

          <Path
            d={`M 0 ${MAP_OFFSET_Y + 380} L ${MAP_CANVAS_W} ${MAP_OFFSET_Y + 380}`}
            stroke="#FFFFFF"
            strokeWidth="20"
          />
          <Path
            d={`M 0 ${MAP_OFFSET_Y + 380} L ${MAP_CANVAS_W} ${MAP_OFFSET_Y + 380}`}
            stroke="#DDE1E8"
            strokeWidth="2"
          />

          <Path
            d={`M 0 ${MAP_OFFSET_Y + 495} L ${MAP_CANVAS_W} ${MAP_OFFSET_Y + 495}`}
            stroke="#FFFFFF"
            strokeWidth="14"
          />

          {/* Diagonal Boulevard */}
          <Path
            d={`M ${MAP_OFFSET_X - 80} ${MAP_OFFSET_Y + 130} L ${MAP_OFFSET_X + SCREEN_WIDTH + 100} ${MAP_OFFSET_Y + 510}`}
            stroke="#FFFFFF"
            strokeWidth="16"
          />

          {/* Roundabout intersection */}
          <Circle cx={MAP_OFFSET_X + 140} cy={MAP_OFFSET_Y + 380} r="18" fill="#FFFFFF" stroke="#DDE1E8" strokeWidth="2" />
          <Circle cx={MAP_OFFSET_X + 140} cy={MAP_OFFSET_Y + 380} r="7" fill="#DCEFE3" />

          {/* Street & District Labels */}
          <SvgText
            x={MAP_OFFSET_X + 146}
            y={MAP_OFFSET_Y + 295}
            fill="#8D95A5"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.8"
            transform={`rotate(90 ${MAP_OFFSET_X + 146} ${MAP_OFFSET_Y + 295})`}
          >
            164th Ave NE
          </SvgText>

          <SvgText
            x={MAP_OFFSET_X + 185}
            y={MAP_OFFSET_Y + 215}
            fill="#8D95A5"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.8"
          >
            Northup Way
          </SvgText>

          <SvgText
            x={MAP_OFFSET_X + 205}
            y={MAP_OFFSET_Y + 305}
            fill="#6B7280"
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.2"
          >
            NORTHEAST
          </SvgText>
          <SvgText
            x={MAP_OFFSET_X + 212}
            y={MAP_OFFSET_Y + 320}
            fill="#6B7280"
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.2"
          >
            BELLEVUE
          </SvgText>

          <SvgText
            x={MAP_OFFSET_X + 185}
            y={MAP_OFFSET_Y + 375}
            fill="#8D95A5"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.8"
          >
            NE 8th St
          </SvgText>
        </Svg>

        {/* Interactive Event Pins */}
        {visiblePins.map((pin) => {
          const isSelected = selectedEvent && pin.id === selectedEvent.id;
          const pinColor = pin.pinColor || '#5669FF';
          return (
            <TouchableOpacity
              key={pin.id}
              activeOpacity={0.85}
              onPress={() => handleSelectPin(pin)}
              style={[
                styles.mapPinContainer,
                {
                  left: MAP_OFFSET_X + (pin.mapCoords?.x || 150) - 20,
                  top: MAP_OFFSET_Y + (pin.mapCoords?.y || 300) - 44,
                },
                isSelected && styles.mapPinContainerSelected,
              ]}
            >
              {isSelected && (
                <View style={styles.pinPriceTag}>
                  <Text style={styles.pinPriceText}>${pin.price}</Text>
                </View>
              )}
              <View style={[styles.mapPinBox, { backgroundColor: pinColor }]}>
                <Ionicons
                  name={getPinIcon(pin.category)}
                  size={17}
                  color="#FFFFFF"
                />
              </View>
              <View style={[styles.pinPointer, { borderTopColor: pinColor }]} />
            </TouchableOpacity>
          );
        })}

        {/* User Location Pulse Target Pin */}
        <View
          style={[
            styles.userPulsePin,
            { left: MAP_OFFSET_X + 122, top: MAP_OFFSET_Y + 362 },
          ]}
        >
          <View style={styles.userPulseOuter}>
            <View style={styles.userPulseInner}>
              <Ionicons name="navigate" size={12} color="#FFFFFF" />
            </View>
          </View>
        </View>
      </Animated.View>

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
            onPress={handleRecenter}
          >
            <Ionicons name="locate" size={20} color="#5669FF" />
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
      </View>

      {/* Right Map Controls: Zoom +/- & Compass Recenter */}
      <View
        style={[
          styles.mapControlsCol,
          { bottom: Math.max(insets.bottom + 132, 152) },
        ]}
      >
        <View style={styles.zoomGroup}>
          <TouchableOpacity
            style={styles.zoomBtn}
            onPress={() => handleZoom(0.25)}
            activeOpacity={0.8}
          >
            <Feather name="plus" size={18} color="#120D26" />
          </TouchableOpacity>
          <View style={styles.zoomDivider} />
          <TouchableOpacity
            style={styles.zoomBadgeBtn}
            onPress={() => animateZoomTo(1)}
            activeOpacity={0.8}
          >
            <Text style={styles.zoomBadgeText}>{Math.round(zoomLevel * 100)}%</Text>
          </TouchableOpacity>
          <View style={styles.zoomDivider} />
          <TouchableOpacity
            style={styles.zoomBtn}
            onPress={() => handleZoom(-0.25)}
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

      {/* Bottom Floating Event Card or Empty Search State */}
      <View
        style={[
          styles.bottomCardWrapper,
          { bottom: Math.max(insets.bottom + 14, 24) },
        ]}
      >
        {selectedEvent ? (
          <TouchableOpacity
            style={styles.floatingCard}
            activeOpacity={0.9}
            onPress={() => {
              setSelectedEventId(selectedEvent.id);
              if (onSelectEvent) onSelectEvent(selectedEvent);
            }}
          >
            <View style={styles.cardThumb}>
              <EventThumbnail type={selectedEvent.thumbType} size={74} />
            </View>

            <View style={styles.cardBody}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardDateText}>
                  {selectedEvent.shortDate}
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

              <Text style={styles.cardTitleText} numberOfLines={2}>
                {selectedEvent.title}
              </Text>

              <View style={styles.cardLocRow}>
                <Feather
                  name="map-pin"
                  size={13}
                  color="#747688"
                  style={{ marginRight: 4 }}
                />
                <Text style={styles.cardLocText} numberOfLines={1}>
                  {selectedEvent.location}
                </Text>
                <View style={styles.priceBadge}>
                  <Text style={styles.priceBadgeText}>${selectedEvent.price}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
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
  mapCanvas: {
    position: 'absolute',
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
  mapPinContainer: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 5,
  },
  mapPinContainerSelected: {
    transform: [{ scale: 1.15 }],
    zIndex: 8,
  },
  pinPriceTag: {
    backgroundColor: '#120D26',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
    marginBottom: 4,
  },
  pinPriceText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  mapPinBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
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
  priceBadge: {
    backgroundColor: '#EEF0FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 6,
  },
  priceBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#5669FF',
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
