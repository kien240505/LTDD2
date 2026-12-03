import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Graphic for Slide 1: Event List preview
export function OnboardingIllustration1() {
  return (
    <View style={styles.phoneFrame}>
      {/* Top Bar */}
      <View style={styles.topHeader}>
        <View style={styles.locationRow}>
          <Text style={styles.locationLabel}>Current Location</Text>
          <View style={styles.locationCity}>
            <Text style={styles.cityText}>New York, USA</Text>
            <Feather name="chevron-down" size={12} color="#FFFFFF" />
          </View>
        </View>
        <View style={styles.bellIcon}>
          <Feather name="bell" size={14} color="#FFFFFF" />
        </View>
      </View>

      {/* Mini Search Bar */}
      <View style={styles.searchBar}>
        <Feather name="search" size={13} color="#9E9E9E" />
        <Text style={styles.searchPlaceholder}>Search...</Text>
        <View style={styles.filterChip}>
          <Feather name="sliders" size={10} color="#5669FF" />
          <Text style={styles.filterText}>Filters</Text>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoryRow}>
        <View style={[styles.catTag, { backgroundColor: '#F0635A' }]}>
          <Ionicons name="basketball-outline" size={10} color="#FFFFFF" />
          <Text style={styles.catText}>Sports</Text>
        </View>
        <View style={[styles.catTag, { backgroundColor: '#F59762' }]}>
          <Ionicons name="musical-notes-outline" size={10} color="#FFFFFF" />
          <Text style={styles.catText}>Music</Text>
        </View>
        <View style={[styles.catTag, { backgroundColor: '#29D697' }]}>
          <Ionicons name="fast-food-outline" size={10} color="#FFFFFF" />
          <Text style={styles.catText}>Food</Text>
        </View>
      </View>

      {/* Upcoming Events Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Upcoming Events</Text>
        <Text style={styles.seeAll}>See All</Text>
      </View>

      {/* Event Card */}
      <View style={styles.eventCard}>
        <LinearGradient
          colors={['#4361EE', '#3A0CA3']}
          style={styles.cardImageMock}
        >
          <View style={styles.dateBadge}>
            <Text style={styles.dateDay}>10</Text>
            <Text style={styles.dateMonth}>JUNE</Text>
          </View>
          <View style={styles.bookmarkBadge}>
            <Feather name="bookmark" size={10} color="#EB5757" />
          </View>
        </LinearGradient>
        <View style={styles.cardContent}>
          <Text style={styles.eventCardTitle} numberOfLines={1}>
            International Jazz Day
          </Text>
          <View style={styles.cardInfoRow}>
            <Feather name="map-pin" size={10} color="#747688" />
            <Text style={styles.cardAddress} numberOfLines={1}>
              36 Guild Street London, UK
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

// Graphic for Slide 2: Calendar preview
export function OnboardingIllustration2() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dates = [
    [1, 2, 3, 4, 5, 6, 7],
    [8, 9, 10, 11, 12, 13, 14],
    [15, 16, 17, 18, 19, 20, 21],
    [22, 23, 24, 25, 26, 27, 28],
    [29, 30, 31, 1, 2, 3, 4],
  ];

  return (
    <View style={styles.phoneFrame}>
      {/* Calendar Header */}
      <View style={styles.calTopRow}>
        <View style={styles.calTitleRow}>
          <Text style={styles.calHeaderTitle}>Calendar</Text>
          <Feather name="chevron-down" size={14} color="#120D26" />
        </View>
        <Feather name="more-vertical" size={16} color="#747688" />
      </View>

      {/* Month Navigator */}
      <View style={styles.monthRow}>
        <Feather name="chevron-left" size={14} color="#747688" />
        <Text style={styles.monthText}>March 2021</Text>
        <Feather name="chevron-right" size={14} color="#747688" />
      </View>

      {/* Weekday headers */}
      <View style={styles.weekdayRow}>
        {days.map((d, i) => (
          <Text key={i} style={styles.weekdayText}>
            {d}
          </Text>
        ))}
      </View>

      {/* Date grid preview */}
      <View style={styles.gridPreview}>
        {dates.slice(0, 3).map((week, wIndex) => (
          <View key={wIndex} style={styles.weekRow}>
            {week.map((date, dIndex) => {
              const isSelected = wIndex === 1 && dIndex === 3; // 11th
              return (
                <View
                  key={dIndex}
                  style={[styles.dateCell, isSelected && styles.selectedDateCell]}
                >
                  <Text
                    style={[
                      styles.dateCellText,
                      isSelected && styles.selectedDateText,
                    ]}
                  >
                    {date}
                  </Text>
                </View>
              );
            })}
          </View>
        ))}
      </View>

      {/* Event Items */}
      <View style={styles.eventItem1}>
        <LinearGradient
          colors={['#FF8A65', '#FF7043']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.eventGradient}
        >
          <Text style={styles.eventTime}>10:00 am - 12:00 pm</Text>
          <Text style={styles.eventName}>Cafe Meets Festival</Text>
        </LinearGradient>
      </View>

      <View style={styles.eventItem2}>
        <LinearGradient
          colors={['#AB47BC', '#7E57C2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.eventGradient}
        >
          <Text style={styles.eventTime}>12:00 pm - 1:00 pm</Text>
          <Text style={styles.eventName}>Women's Leadership</Text>
        </LinearGradient>
      </View>
    </View>
  );
}

// Graphic for Slide 3: Map preview
export function OnboardingIllustration3() {
  return (
    <View style={styles.phoneFrame}>
      {/* Search Header */}
      <View style={styles.mapSearchRow}>
        <View style={styles.mapBackButton}>
          <Feather name="chevron-left" size={14} color="#120D26" />
        </View>
        <View style={styles.mapSearchBar}>
          <Feather name="search" size={12} color="#747688" />
          <Text style={styles.mapSearchText}>Search event, location...</Text>
        </View>
        <View style={styles.mapFilterBtn}>
          <Feather name="sliders" size={12} color="#FFFFFF" />
        </View>
      </View>

      {/* Category Pills */}
      <View style={styles.categoryRow}>
        <View style={[styles.catTag, { backgroundColor: '#F0635A' }]}>
          <Ionicons name="basketball-outline" size={10} color="#FFFFFF" />
          <Text style={styles.catText}>Sports</Text>
        </View>
        <View style={[styles.catTag, { backgroundColor: '#4A5CF8' }]}>
          <Ionicons name="musical-notes-outline" size={10} color="#FFFFFF" />
          <Text style={styles.catText}>Music</Text>
        </View>
        <View style={[styles.catTag, { backgroundColor: '#29D697' }]}>
          <Ionicons name="fast-food-outline" size={10} color="#FFFFFF" />
          <Text style={styles.catText}>Food</Text>
        </View>
      </View>

      {/* Map Graphic Area */}
      <View style={styles.mapCanvas}>
        {/* Road Grid lines */}
        <View style={styles.mapRoadH1} />
        <View style={styles.mapRoadH2} />
        <View style={styles.mapRoadV1} />
        <View style={styles.mapRoadV2} />

        {/* Pin 1 */}
        <View style={[styles.mapPinContainer, { top: 22, left: 18 }]}>
          <View style={[styles.pinIcon, { backgroundColor: '#5669FF' }]}>
            <Feather name="music" size={10} color="#FFFFFF" />
          </View>
          <View style={styles.pinBubble}>
            <Text style={styles.pinText}>Music concert</Text>
          </View>
        </View>

        {/* Pin 2 */}
        <View style={[styles.mapPinContainer, { top: 58, right: 18 }]}>
          <View style={[styles.pinIcon, { backgroundColor: '#F0635A' }]}>
            <Ionicons name="football" size={10} color="#FFFFFF" />
          </View>
          <View style={styles.pinBubble}>
            <Text style={styles.pinText}>Football match</Text>
          </View>
        </View>

        {/* Pin 3 */}
        <View style={[styles.mapPinContainer, { top: 110, left: 55 }]}>
          <View style={[styles.pinIcon, { backgroundColor: '#00F8FF' }]}>
            <Feather name="feather" size={10} color="#120D26" />
          </View>
          <View style={styles.pinBubble}>
            <Text style={styles.pinText}>Art Show</Text>
          </View>
        </View>

        {/* User GPS location dot */}
        <View style={styles.gpsDot}>
          <View style={styles.gpsInner} />
        </View>
      </View>

      {/* Bottom mini card preview */}
      <View style={styles.mapBottomCard}>
        <View style={styles.cardThumb} />
        <View style={{ flex: 1, marginLeft: 8 }}>
          <Text style={styles.mapCardTitle}>International Gala Music...</Text>
          <Text style={styles.mapCardSubtitle}>36 Guild Street London, UK</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  phoneFrame: {
    width: 250,
    height: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    borderWidth: 5,
    borderColor: '#E7ECFD',
    overflow: 'hidden',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 18,
    elevation: 8,
    padding: 10,
  },
  topHeader: {
    backgroundColor: '#4A5CF8',
    borderRadius: 14,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationRow: {
    flex: 1,
  },
  locationLabel: {
    color: '#D8DCFF',
    fontSize: 9,
  },
  locationCity: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cityText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    marginRight: 4,
  },
  bellIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
    marginBottom: 8,
  },
  searchPlaceholder: {
    flex: 1,
    marginLeft: 6,
    color: '#9E9E9E',
    fontSize: 11,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECEFFF',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
  },
  filterText: {
    color: '#5669FF',
    fontSize: 9,
    fontWeight: '600',
    marginLeft: 3,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  catTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  catText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '600',
    marginLeft: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#120D26',
  },
  seeAll: {
    fontSize: 10,
    color: '#747688',
  },
  eventCard: {
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECECEC',
    overflow: 'hidden',
    marginTop: 4,
  },
  cardImageMock: {
    height: 80,
    padding: 6,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  dateBadge: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 2,
    alignItems: 'center',
  },
  dateDay: {
    fontSize: 10,
    fontWeight: '800',
    color: '#F0635A',
  },
  dateMonth: {
    fontSize: 7,
    fontWeight: '700',
    color: '#F0635A',
  },
  bookmarkBadge: {
    width: 20,
    height: 20,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    padding: 6,
  },
  eventCardTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#120D26',
  },
  cardInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  cardAddress: {
    fontSize: 9,
    color: '#747688',
    marginLeft: 4,
  },

  // Calendar styles
  calTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  calTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calHeaderTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
    marginRight: 4,
  },
  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    marginBottom: 6,
  },
  monthText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#120D26',
  },
  weekdayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  weekdayText: {
    fontSize: 9,
    color: '#747688',
    width: 30,
    textAlign: 'center',
  },
  gridPreview: {
    marginBottom: 6,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  dateCell: {
    width: 28,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
  },
  dateCellText: {
    fontSize: 9,
    color: '#2B2849',
  },
  selectedDateCell: {
    backgroundColor: '#5669FF',
  },
  selectedDateText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  eventItem1: {
    borderRadius: 10,
    overflow: 'hidden',
    marginVertical: 4,
  },
  eventItem2: {
    borderRadius: 10,
    overflow: 'hidden',
    marginVertical: 4,
  },
  eventGradient: {
    padding: 8,
    borderRadius: 10,
  },
  eventTime: {
    color: '#FFFFFF',
    fontSize: 8,
    opacity: 0.9,
  },
  eventName: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },

  // Map styles
  mapSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  mapBackButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F5F6FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  mapSearchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
    borderRadius: 8,
    paddingHorizontal: 8,
    height: 26,
  },
  mapSearchText: {
    fontSize: 9,
    color: '#747688',
    marginLeft: 4,
  },
  mapFilterBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#5669FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  mapCanvas: {
    height: 170,
    backgroundColor: '#F3F6F8',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#E5E8EB',
  },
  mapRoadH1: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    height: 12,
    backgroundColor: '#FFFFFF',
  },
  mapRoadH2: {
    position: 'absolute',
    top: 120,
    left: 0,
    right: 0,
    height: 10,
    backgroundColor: '#FFFFFF',
  },
  mapRoadV1: {
    position: 'absolute',
    left: 70,
    top: 0,
    bottom: 0,
    width: 12,
    backgroundColor: '#FFFFFF',
  },
  mapRoadV2: {
    position: 'absolute',
    right: 60,
    top: 0,
    bottom: 0,
    width: 10,
    backgroundColor: '#FFFFFF',
  },
  mapPinContainer: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
  },
  pinIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  pinBubble: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  pinText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#120D26',
  },
  gpsDot: {
    position: 'absolute',
    bottom: 18,
    right: 18,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(86, 105, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gpsInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#5669FF',
  },
  mapBottomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 6,
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  cardThumb: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#5669FF',
  },
  mapCardTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: '#120D26',
  },
  mapCardSubtitle: {
    fontSize: 8,
    color: '#747688',
  },
});
