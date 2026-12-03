import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  Platform,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import Svg, { Rect } from 'react-native-svg';
import { CITIES } from '../data/mockData';
import { useApp, DEFAULT_FILTERS } from '../context/AppContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const categories = [
  { id: 'all', name: 'All', icon: 'apps' },
  { id: 'sports', name: 'Sports', icon: 'basketball' },
  { id: 'music', name: 'Music', icon: 'musical-notes' },
  { id: 'art', name: 'Art', icon: 'color-palette' },
  { id: 'food', name: 'Food', icon: 'restaurant' },
  { id: 'business', name: 'Business', icon: 'briefcase' },
];

const timeOptions = [
  { id: 'today', label: 'Today' },
  { id: 'tomorrow', label: 'Tomorrow' },
  { id: 'this_week', label: 'This week' },
];

// Histogram bar heights for the price distribution chart
const histogramBars = [
  8, 12, 16, 22, 28, 35, 42, 38, 30, 24, 20, 26, 34, 40, 36, 28, 22, 18, 14, 10,
];

const MAX_PRICE = 150;

export default function FilterModal({ onApply, onReset, onClose }) {
  const { activeFilters } = useApp();
  const [selectedCategory, setSelectedCategory] = useState(
    activeFilters?.category || 'all'
  );
  const [selectedTime, setSelectedTime] = useState(
    activeFilters?.time || 'all'
  );
  const [priceRange, setPriceRange] = useState(
    activeFilters?.priceRange || { min: 20, max: 120 }
  );
  const [selectedLocation, setSelectedLocation] = useState(
    activeFilters?.location || 'All Cities'
  );
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [showCustomDates, setShowCustomDates] = useState(false);

  const handleReset = () => {
    setSelectedCategory(DEFAULT_FILTERS.category);
    setSelectedTime(DEFAULT_FILTERS.time);
    setPriceRange(DEFAULT_FILTERS.priceRange);
    setSelectedLocation(DEFAULT_FILTERS.location);
    if (onReset) onReset();
  };

  const handleApply = () => {
    if (onApply) {
      onApply({
        category: selectedCategory,
        time: selectedTime,
        priceRange,
        location: selectedLocation,
      });
    }
  };

  const adjustMin = (delta) => {
    setPriceRange((prev) => ({
      ...prev,
      min: Math.max(0, Math.min(prev.max - 10, prev.min + delta)),
    }));
  };

  const adjustMax = (delta) => {
    setPriceRange((prev) => ({
      ...prev,
      max: Math.min(MAX_PRICE, Math.max(prev.min + 10, prev.max + delta)),
    }));
  };

  const minPct = (priceRange.min / MAX_PRICE) * 100;
  const maxPct = (priceRange.max / MAX_PRICE) * 100;

  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        {/* Top Handle Bar */}
        <View style={styles.handleBarWrap}>
          <View style={styles.handleBar} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header Title */}
          <View style={styles.headerRow}>
            <Text style={styles.title}>Filter</Text>
            {onClose && (
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <Feather name="x" size={22} color="#747688" />
              </TouchableOpacity>
            )}
          </View>

          {/* 1. Category Circular Buttons Row */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((cat, idx) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={`${cat.id}-${idx}`}
                  style={styles.categoryItem}
                  onPress={() => setSelectedCategory(cat.id)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.categoryCircle,
                      isSelected && styles.categoryCircleActive,
                    ]}
                  >
                    <Ionicons
                      name={cat.icon}
                      size={22}
                      color={isSelected ? '#FFFFFF' : '#747688'}
                    />
                  </View>
                  <Text
                    style={[
                      styles.categoryName,
                      isSelected && styles.categoryNameActive,
                    ]}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* 2. Time & Date Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Time & Date</Text>

            {/* Chips row */}
            <View style={styles.timeChipsRow}>
              {timeOptions.map((opt) => {
                const isSelected = selectedTime === opt.id;
                return (
                  <TouchableOpacity
                    key={opt.id}
                    style={[
                      styles.timeChip,
                      isSelected && styles.timeChipActive,
                    ]}
                    onPress={() =>
                      setSelectedTime(isSelected ? 'all' : opt.id)
                    }
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.timeChipText,
                        isSelected && styles.timeChipTextActive,
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Choose from calendar picker button */}
            <TouchableOpacity
              style={styles.calendarPickerBtn}
              activeOpacity={0.8}
              onPress={() => setShowCustomDates(!showCustomDates)}
            >
              <View style={styles.calendarPickerLeft}>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color="#5669FF"
                  style={{ marginRight: 12 }}
                />
                <Text style={styles.calendarPickerText}>
                  {selectedTime === 'all'
                    ? 'Any date (Choose from calendar)'
                    : `Selected: ${selectedTime.replace('_', ' ')}`}
                </Text>
              </View>
              <Feather
                name={showCustomDates ? 'chevron-down' : 'chevron-right'}
                size={18}
                color="#747688"
              />
            </TouchableOpacity>

            {showCustomDates && (
              <View style={styles.inlinePickerRow}>
                {[
                  { id: 'all', label: 'Anytime' },
                  { id: 'today', label: 'Today' },
                  { id: 'tomorrow', label: 'Tomorrow' },
                  { id: 'this_week', label: 'This week' },
                ].map((d) => (
                  <TouchableOpacity
                    key={d.id}
                    style={[
                      styles.miniChip,
                      selectedTime === d.id && styles.miniChipActive,
                    ]}
                    onPress={() => {
                      setSelectedTime(d.id);
                      setShowCustomDates(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.miniChipText,
                        selectedTime === d.id && styles.miniChipTextActive,
                      ]}
                    >
                      {d.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* 3. Location Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location</Text>
            <TouchableOpacity
              style={styles.locationCard}
              activeOpacity={0.8}
              onPress={() => setShowLocationPicker(!showLocationPicker)}
            >
              <View style={styles.locationLeft}>
                <View style={styles.locationIconBox}>
                  <Feather name="map-pin" size={18} color="#5669FF" />
                </View>
                <Text style={styles.locationText}>{selectedLocation}</Text>
              </View>
              <Feather
                name={showLocationPicker ? 'chevron-down' : 'chevron-right'}
                size={18}
                color="#747688"
              />
            </TouchableOpacity>

            {showLocationPicker && (
              <View style={styles.inlinePickerRow}>
                {CITIES.map((city) => (
                  <TouchableOpacity
                    key={city}
                    style={[
                      styles.miniChip,
                      selectedLocation === city && styles.miniChipActive,
                    ]}
                    onPress={() => {
                      setSelectedLocation(city);
                      setShowLocationPicker(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.miniChipText,
                        selectedLocation === city && styles.miniChipTextActive,
                      ]}
                    >
                      {city}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* 4. Select Price Range Section */}
          <View style={styles.section}>
            <View style={styles.priceHeaderRow}>
              <Text style={styles.sectionTitle}>Select price range</Text>
              <Text style={styles.priceRangeValue}>
                ${priceRange.min}-${priceRange.max}
              </Text>
            </View>

            {/* Histogram Graphic Chart */}
            <View style={styles.histogramContainer}>
              <Svg width={SCREEN_WIDTH - 64} height={50} viewBox={`0 0 ${SCREEN_WIDTH - 64} 50`}>
                {histogramBars.map((h, i) => {
                  const barWidth = 9;
                  const gap = 4;
                  const x = i * (barWidth + gap) + 8;
                  const barPrice = (i / (histogramBars.length - 1)) * MAX_PRICE;
                  const inSelectedRange =
                    barPrice >= priceRange.min && barPrice <= priceRange.max;
                  return (
                    <Rect
                      key={i}
                      x={x}
                      y={48 - h}
                      width={barWidth}
                      height={h}
                      rx={3}
                      fill={inSelectedRange ? '#5669FF' : '#E9ECF5'}
                      fillOpacity={inSelectedRange ? 0.35 : 1}
                    />
                  );
                })}
              </Svg>

              {/* Slider Track and Handles */}
              <View style={styles.sliderTrackContainer}>
                <View style={styles.sliderBaseLine} />
                <View
                  style={[
                    styles.sliderActiveLine,
                    {
                      left: `${minPct}%`,
                      right: `${100 - maxPct}%`,
                    },
                  ]}
                />

                {/* Left Thumb Handle */}
                <TouchableOpacity
                  style={[styles.sliderThumb, { left: `${Math.max(0, minPct - 4)}%` }]}
                  activeOpacity={0.9}
                  onPress={() => adjustMin(10)}
                >
                  <Feather name="chevrons-left" size={12} color="#5669FF" />
                </TouchableOpacity>

                {/* Right Thumb Handle */}
                <TouchableOpacity
                  style={[styles.sliderThumb, { left: `${Math.min(90, maxPct - 4)}%` }]}
                  activeOpacity={0.9}
                  onPress={() => adjustMax(-10)}
                >
                  <Feather name="chevrons-right" size={12} color="#5669FF" />
                </TouchableOpacity>
              </View>

              {/* Precision Price Steppers */}
              <View style={styles.priceStepperRow}>
                <View style={styles.stepperGroup}>
                  <Text style={styles.stepperLabel}>Min</Text>
                  <TouchableOpacity style={styles.stepBtn} onPress={() => adjustMin(-10)}>
                    <Feather name="minus" size={14} color="#5669FF" />
                  </TouchableOpacity>
                  <Text style={styles.stepVal}>${priceRange.min}</Text>
                  <TouchableOpacity style={styles.stepBtn} onPress={() => adjustMin(10)}>
                    <Feather name="plus" size={14} color="#5669FF" />
                  </TouchableOpacity>
                </View>

                <View style={styles.stepperGroup}>
                  <Text style={styles.stepperLabel}>Max</Text>
                  <TouchableOpacity style={styles.stepBtn} onPress={() => adjustMax(-10)}>
                    <Feather name="minus" size={14} color="#5669FF" />
                  </TouchableOpacity>
                  <Text style={styles.stepVal}>${priceRange.max}</Text>
                  <TouchableOpacity style={styles.stepBtn} onPress={() => adjustMax(10)}>
                    <Feather name="plus" size={14} color="#5669FF" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* 5. Bottom Action Buttons */}
          <View style={styles.actionButtonsRow}>
            <TouchableOpacity
              style={styles.resetBtn}
              onPress={handleReset}
              activeOpacity={0.8}
            >
              <Text style={styles.resetBtnText}>RESET</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.applyBtn}
              onPress={handleApply}
              activeOpacity={0.85}
            >
              <Text style={styles.applyBtnText}>APPLY</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  handleBarWrap: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  handleBar: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E2E8F0',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    letterSpacing: -0.3,
  },
  closeBtn: {
    padding: 4,
  },
  categoriesScroll: {
    gap: 16,
    paddingBottom: 22,
  },
  categoryItem: {
    alignItems: 'center',
    gap: 8,
  },
  categoryCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECEFF4',
  },
  categoryCircleActive: {
    backgroundColor: '#5669FF',
    borderColor: '#5669FF',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#747688',
  },
  categoryNameActive: {
    color: '#120D26',
    fontWeight: '700',
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 12,
  },
  timeChipsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  timeChip: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E9F0',
    alignItems: 'center',
  },
  timeChipActive: {
    backgroundColor: '#5669FF',
    borderColor: '#5669FF',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  timeChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#747688',
  },
  timeChipTextActive: {
    color: '#FFFFFF',
  },
  calendarPickerBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E9F0',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
  },
  calendarPickerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarPickerText: {
    fontSize: 14,
    color: '#747688',
    fontWeight: '500',
  },
  locationCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E9F0',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  locationLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EEF0FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#120D26',
  },
  priceHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  priceRangeValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#5669FF',
  },
  histogramContainer: {
    marginTop: 6,
    alignItems: 'center',
  },
  sliderTrackContainer: {
    width: '100%',
    height: 24,
    justifyContent: 'center',
    marginTop: 6,
    position: 'relative',
  },
  sliderBaseLine: {
    position: 'absolute',
    left: 10,
    right: 10,
    height: 3,
    backgroundColor: '#E2E6FF',
    borderRadius: 2,
  },
  sliderActiveLine: {
    position: 'absolute',
    left: '20%',
    right: '25%',
    height: 3,
    backgroundColor: '#5669FF',
    borderRadius: 2,
  },
  sliderThumb: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  sliderThumbLeft: {
    left: '18%',
  },
  sliderThumbRight: {
    right: '22%',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 10,
  },
  resetBtn: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E9F0',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#120D26',
    letterSpacing: 0.5,
  },
  applyBtn: {
    flex: 1.4,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  applyBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  inlinePickerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  miniChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: '#F3F4F8',
  },
  miniChipActive: {
    backgroundColor: '#5669FF',
  },
  miniChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#747688',
  },
  miniChipTextActive: {
    color: '#FFFFFF',
  },
  priceStepperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 12,
    paddingHorizontal: 4,
  },
  stepperGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F6F7FB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  stepperLabel: {
    fontSize: 12,
    color: '#747688',
    fontWeight: '600',
  },
  stepBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E6FF',
  },
  stepVal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#120D26',
    minWidth: 34,
    textAlign: 'center',
  },
});
