import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const initialFriends = [
  {
    id: '1',
    name: 'Alex Lee',
    followers: '2k Followers',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
    initialChecked: true,
  },
  {
    id: '2',
    name: 'Micheal Ulasi',
    followers: '56 Followers',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100',
    initialChecked: false,
  },
  {
    id: '3',
    name: 'Cristofer',
    followers: '300 Followers',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    initialChecked: true,
  },
  {
    id: '4',
    name: 'David Silbia',
    followers: '5k Followers',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    initialChecked: false,
  },
  {
    id: '5',
    name: 'Ashfak Sayem',
    followers: '402 Followers',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100',
    initialChecked: true,
  },
  {
    id: '6',
    name: 'Rocks Velkeinjen',
    followers: '893 Followers',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100',
    initialChecked: false,
  },
  {
    id: '7',
    name: 'Roman Kutepov',
    followers: '225 Followers',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100',
    initialChecked: true,
  },
  {
    id: '8',
    name: 'Cristofer Nolan',
    followers: '322 Followers',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    initialChecked: false,
  },
  {
    id: '9',
    name: 'Zenifero Bolex',
    followers: '2k Followers',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
    initialChecked: true,
  },
];

export default function InviteFriendScreen({ onBack, onInviteSuccess }) {
  const { showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState(
    initialFriends.filter((f) => f.initialChecked).map((f) => f.id)
  );

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFriends = useMemo(() => {
    return initialFriends.filter((f) =>
      f.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );
  }, [searchQuery]);

  const handleSendInvites = () => {
    if (selectedIds.length === 0) {
      showToast('Please select at least 1 friend to invite', 'error');
      return;
    }
    showToast(`Sent invites to ${selectedIds.length} friends!`, 'success');
    if (onInviteSuccess) {
      onInviteSuccess(selectedIds);
    } else if (onBack) {
      onBack();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Top Handle Bar */}
        <View style={styles.handleWrap}>
          <View style={styles.handleBar} />
        </View>

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} activeOpacity={0.7} style={styles.backBtn}>
            <Feather name="arrow-left" size={24} color="#120D26" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Invite Friend</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchWrapper}>
          <View style={styles.searchBox}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <Feather name="search" size={20} color="#5669FF" />
          </View>
        </View>

        {/* Friends List */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        >
          {filteredFriends.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.friendRow}
                activeOpacity={0.8}
                onPress={() => toggleSelect(item.id)}
              >
                {/* Avatar */}
                <Image source={{ uri: item.avatar }} style={styles.avatarImg} />

                {/* Name & Followers */}
                <View style={styles.infoCol}>
                  <Text style={styles.nameText}>{item.name}</Text>
                  <Text style={styles.followersText}>{item.followers}</Text>
                </View>

                {/* Circular Checkbox */}
                <View
                  style={[
                    styles.checkboxCircle,
                    isSelected && styles.checkboxCircleSelected,
                  ]}
                >
                  {isSelected ? (
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                  ) : (
                    <Ionicons name="checkmark" size={16} color="#CBD5E1" />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Floating Bottom Invite Button */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.inviteBtn}
            activeOpacity={0.85}
            onPress={handleSendInvites}
          >
            <Text style={styles.inviteBtnText}>
              INVITE {selectedIds.length > 0 ? `(${selectedIds.length})` : ''}
            </Text>
            <View style={styles.arrowCircle}>
              <Feather name="arrow-right" size={16} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
        </View>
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
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  handleWrap: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 4,
  },
  handleBar: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E2E8F0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 14,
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
  searchWrapper: {
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E9F0',
    borderRadius: 24,
    height: 48,
    paddingHorizontal: 18,
    shadowColor: '#120D26',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#120D26',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  avatarImg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
  },
  infoCol: {
    flex: 1,
    marginLeft: 14,
  },
  nameText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 3,
  },
  followersText: {
    fontSize: 13,
    color: '#747688',
  },
  checkboxCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E2E6EF',
    backgroundColor: '#F8F9FC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCircleSelected: {
    backgroundColor: '#5669FF',
    borderColor: '#5669FF',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
  },
  inviteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5669FF',
    height: 56,
    borderRadius: 28,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  inviteBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginRight: 10,
  },
  arrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
