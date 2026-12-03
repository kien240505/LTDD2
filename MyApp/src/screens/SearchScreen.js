import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
  Modal,
  Image,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { EventThumbnail } from '../components/EventThumbnails';
import FilterModal from '../components/FilterModal';
import { useApp, DEFAULT_FILTERS } from '../context/AppContext';

const filterCategories = [
  { id: 'all', label: 'All' },
  { id: 'music', label: 'Music' },
  { id: 'art', label: 'Arts' },
  { id: 'sports', label: 'Sports' },
  { id: 'food', label: 'Food' },
  { id: 'business', label: 'Business' },
  { id: 'family', label: 'Family' },
];

export default function SearchScreen({ onBack, onSelectEvent }) {
  const { events, activeFilters, setActiveFilters, setSelectedEventId } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const selectedCategory = activeFilters?.category || 'all';

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return events.filter((item) => {
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.venue.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;

      const matchesTime =
        !activeFilters?.time ||
        activeFilters.time === 'all' ||
        item.timeSlot === activeFilters.time;

      const matchesLocation =
        !activeFilters?.location ||
        activeFilters.location === 'All Cities' ||
        item.city === activeFilters.location ||
        item.location.includes(activeFilters.location);

      const minPrice = activeFilters?.priceRange?.min ?? 0;
      const maxPrice = activeFilters?.priceRange?.max ?? 500;
      const matchesPrice = item.price >= minPrice && item.price <= maxPrice;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesTime &&
        matchesLocation &&
        matchesPrice
      );
    });
  }, [events, searchQuery, selectedCategory, activeFilters]);

  const hasCustomFilters =
    selectedCategory !== 'all' ||
    (activeFilters?.time && activeFilters.time !== 'all') ||
    (activeFilters?.location && activeFilters.location !== 'All Cities') ||
    activeFilters?.priceRange?.min > 0 ||
    activeFilters?.priceRange?.max < 150;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.7}
            style={styles.backBtn}
          >
            <Feather name="arrow-left" size={24} color="#120D26" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Search</Text>
        </View>

        {/* Search Bar - White Bar with Filters pill */}
        <View style={styles.searchBarWrapper}>
          <View style={styles.searchBarBox}>
            <Feather name="search" size={21} color="#5669FF" style={styles.searchIcon} />
            <View style={styles.verticalDivider} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
              clearButtonMode="while-editing"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearBtn}>
                <Feather name="x" size={16} color="#9CA3AF" />
              </TouchableOpacity>
            )}
          </View>

          {/* Filter Button */}
          <TouchableOpacity
            style={styles.filterPillBtn}
            activeOpacity={0.85}
            onPress={() => setIsFilterModalOpen(true)}
          >
            <Ionicons name="options" size={15} color="#FFFFFF" style={{ marginRight: 5 }} />
            <Text style={styles.filterPillText}>Filters</Text>
          </TouchableOpacity>
        </View>

        {/* Category Pills Filter Bar */}
        <View style={styles.categoryBar}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
            {filterCategories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[styles.categoryChip, active && styles.categoryChipActive]}
                  onPress={() =>
                    setActiveFilters((prev) => ({ ...prev, category: cat.id }))
                  }
                  activeOpacity={0.8}
                >
                  <Text style={[styles.categoryChipText, active && styles.categoryChipTextActive]}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
            {hasCustomFilters && (
              <TouchableOpacity
                style={[styles.categoryChip, { backgroundColor: '#FEE2E2' }]}
                onPress={() => setActiveFilters(DEFAULT_FILTERS)}
                activeOpacity={0.8}
              >
                <Text style={[styles.categoryChipText, { color: '#DC2626' }]}>
                  Reset Filters
                </Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>

        {/* Results List */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        >
          {filteredEvents.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Feather name="search" size={48} color="#D1D5DB" />
              <Text style={styles.emptyTitle}>No events found</Text>
              <Text style={styles.emptySubtitle}>Try searching for another keyword or reset filters</Text>
            </View>
          ) : (
            filteredEvents.map((item) => (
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

                {/* Right Info */}
                <View style={styles.cardInfo}>
                  <Text style={styles.cardDate}>{item.shortDate}</Text>
                  <Text style={styles.cardTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.cardMeta} numberOfLines={1}>
                    {item.location} • ${item.price}
                  </Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </View>

      {/* Filter Modal */}
      <Modal
        visible={isFilterModalOpen}
        animationType="slide"
        onRequestClose={() => setIsFilterModalOpen(false)}
      >
        <FilterModal
          onClose={() => setIsFilterModalOpen(false)}
          onApply={(filters) => {
            setActiveFilters(filters);
            setIsFilterModalOpen(false);
          }}
          onReset={() => setActiveFilters(DEFAULT_FILTERS)}
        />
      </Modal>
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
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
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
  searchBarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    gap: 10,
  },
  searchBarBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8ECF4',
    borderRadius: 24,
    height: 48,
    paddingHorizontal: 14,
    shadowColor: '#120D26',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  verticalDivider: {
    width: 1,
    height: 18,
    backgroundColor: '#E2E6EF',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#120D26',
    fontWeight: '500',
    paddingVertical: 0,
  },
  clearBtn: {
    padding: 4,
  },
  filterPillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5669FF',
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 24,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  filterPillText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  categoryBar: {
    backgroundColor: '#FFFFFF',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
  },
  categoryScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#F3F5FA',
  },
  categoryChipActive: {
    backgroundColor: '#5669FF',
  },
  categoryChipText: {
    fontSize: 13,
    color: '#747688',
    fontWeight: '600',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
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
    letterSpacing: 0.2,
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#120D26',
    lineHeight: 21,
  },
  cardMeta: {
    fontSize: 12,
    color: '#747688',
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#120D26',
    marginTop: 14,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#747688',
    marginTop: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 36,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#120D26',
  },
  filterSectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#747688',
    marginBottom: 12,
  },
  modalFilterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  modalFilterChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: '#F3F5FA',
    borderWidth: 1,
    borderColor: '#E8ECF4',
  },
  modalFilterChipActive: {
    backgroundColor: '#5669FF',
    borderColor: '#5669FF',
  },
  modalFilterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3C3E56',
  },
  modalFilterTextActive: {
    color: '#FFFFFF',
  },
  applyFilterBtn: {
    backgroundColor: '#5669FF',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  applyFilterText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
