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
  Modal,
  TextInput,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { INTEREST_CATALOG, AVATAR_PRESETS } from '../data/mockData';
import { pickImageFromLibrary, takePhotoWithCamera } from '../utils/imagePickerHelper';
import { useApp } from '../context/AppContext';

export default function MyProfileScreen({ onBack }) {
  const { user, updateUserProfile, bookedTickets, bookmarkedIds, showToast } =
    useApp();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showInterestModal, setShowInterestModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [draftName, setDraftName] = useState(user.name);
  const [draftAbout, setDraftAbout] = useState(user.about);

  const avatarSource = user.avatarUri
    ? { uri: user.avatarUri }
    : require('../../assets/user_avatar.png');

  const handlePickAvatar = async () => {
    const res = await pickImageFromLibrary({ aspect: [1, 1] });
    if (res.error) {
      showToast(res.error, 'error');
      return;
    }
    if (res.uri) {
      updateUserProfile({ avatarUri: res.uri });
      setShowAvatarModal(false);
    }
  };

  const handleTakeAvatarPhoto = async () => {
    const res = await takePhotoWithCamera({ aspect: [1, 1] });
    if (res.error) {
      showToast(res.error, 'error');
      return;
    }
    if (res.uri) {
      updateUserProfile({ avatarUri: res.uri });
      setShowAvatarModal(false);
    }
  };

  const openEditProfile = () => {
    setDraftName(user.name);
    setDraftAbout(user.about);
    setShowEditModal(true);
  };

  const handleSaveProfile = () => {
    if (draftName.trim().length < 2) {
      showToast('Name must be at least 2 characters', 'error');
      return;
    }
    updateUserProfile({
      name: draftName.trim(),
      about: draftAbout.trim() || user.about,
    });
    setShowEditModal(false);
  };

  const toggleInterest = (tag) => {
    const exists = user.interests.some((i) => i.id === tag.id);
    if (exists && user.interests.length <= 1) {
      showToast('Keep at least 1 interest selected', 'info');
      return;
    }
    const next = exists
      ? user.interests.filter((i) => i.id !== tag.id)
      : [...user.interests, tag];
    updateUserProfile({ interests: next });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} activeOpacity={0.7} style={styles.backBtn}>
            <Feather name="arrow-left" size={24} color="#120D26" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* User Avatar & Name */}
          <View style={styles.profileHeader}>
            <TouchableOpacity
              style={styles.avatarTouchWrap}
              activeOpacity={0.85}
              onPress={() => setShowAvatarModal(true)}
            >
              <View style={styles.avatarWrap}>
                <Image
                  source={avatarSource}
                  style={styles.avatarImg}
                  resizeMode="cover"
                />
              </View>
              <View style={styles.cameraBadge}>
                <Feather name="camera" size={14} color="#FFFFFF" />
              </View>
            </TouchableOpacity>

            <Text style={styles.userName}>{user.name}</Text>

            {/* Stats: Following / Followers */}
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{user.following}</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{user.followers}</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
            </View>

            {/* Edit Profile Button */}
            <TouchableOpacity
              style={styles.editProfileBtn}
              activeOpacity={0.8}
              onPress={openEditProfile}
            >
              <Feather name="edit" size={17} color="#5669FF" style={{ marginRight: 8 }} />
              <Text style={styles.editProfileText}>Edit Profile</Text>
            </TouchableOpacity>
          </View>

          {/* Section: About Me */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <Text style={styles.aboutText} numberOfLines={isExpanded ? undefined : 3}>
              {user.about}
            </Text>
            <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
              <Text style={styles.readMoreText}>
                {isExpanded ? 'Read Less ˄' : 'Read More ˅'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Section: Interest */}
          <View style={styles.section}>
            <View style={styles.interestHeaderRow}>
              <Text style={styles.sectionTitle}>Interest</Text>
              <TouchableOpacity
                style={styles.changeInterestBtn}
                activeOpacity={0.75}
                onPress={() => setShowInterestModal(true)}
              >
                <Feather name="edit-2" size={11} color="#5669FF" style={{ marginRight: 4 }} />
                <Text style={styles.changeInterestText}>CHANGE</Text>
              </TouchableOpacity>
            </View>

            {/* Interest Tags */}
            <View style={styles.tagsContainer}>
              {user.interests.map((tag) => (
                <View
                  key={tag.id}
                  style={[styles.interestChip, { backgroundColor: tag.color }]}
                >
                  <Text style={styles.interestChipText}>{tag.name}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Section: My Tickets & Saved Summary */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>My Activity</Text>
            <View style={styles.activityCard}>
              <View style={styles.activityItem}>
                <Ionicons name="ticket-outline" size={20} color="#5669FF" />
                <Text style={styles.activityText}>
                  Booked Tickets: {bookedTickets.length}
                </Text>
              </View>
              <View style={styles.activityItem}>
                <Ionicons name="bookmark-outline" size={20} color="#EB5757" />
                <Text style={styles.activityText}>
                  Saved Events: {bookmarkedIds.length}
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Edit Profile Modal */}
      <Modal
        visible={showEditModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowEditModal(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity onPress={() => setShowEditModal(false)}>
                <Feather name="x" size={22} color="#120D26" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.editAvatarRow}
              onPress={() => {
                setShowEditModal(false);
                setShowAvatarModal(true);
              }}
            >
              <Image source={avatarSource} style={styles.editMiniAvatar} />
              <Text style={styles.editAvatarText}>Change Profile Photo</Text>
              <Feather name="chevron-right" size={18} color="#5669FF" />
            </TouchableOpacity>

            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput
              style={styles.modalInput}
              value={draftName}
              onChangeText={setDraftName}
              placeholder="Your name"
            />

            <Text style={styles.inputLabel}>About Me</Text>
            <TextInput
              style={[styles.modalInput, { height: 96, textAlignVertical: 'top', paddingTop: 10 }]}
              value={draftAbout}
              onChangeText={setDraftAbout}
              multiline
              placeholder="Tell others about yourself"
            />

            <TouchableOpacity style={styles.saveBtn} onPress={handleSaveProfile}>
              <Text style={styles.saveBtnText}>SAVE CHANGES</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Change Interests Modal */}
      <Modal
        visible={showInterestModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowInterestModal(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Interests</Text>
              <TouchableOpacity onPress={() => setShowInterestModal(false)}>
                <Feather name="x" size={22} color="#120D26" />
              </TouchableOpacity>
            </View>

            <View style={[styles.tagsContainer, { marginVertical: 10 }]}>
              {INTEREST_CATALOG.map((tag) => {
                const selected = user.interests.some((i) => i.id === tag.id);
                return (
                  <TouchableOpacity
                    key={tag.id}
                    onPress={() => toggleInterest(tag)}
                    style={[
                      styles.interestChip,
                      {
                        backgroundColor: selected ? tag.color : '#F3F4F8',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.interestChipText,
                        !selected && { color: '#747688' },
                      ]}
                    >
                      {selected ? '✓ ' : ''}
                      {tag.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={() => setShowInterestModal(false)}
            >
              <Text style={styles.saveBtnText}>DONE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {/* Change Profile Photo Modal */}
      <Modal
        visible={showAvatarModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAvatarModal(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Change Profile Photo</Text>
              <TouchableOpacity onPress={() => setShowAvatarModal(false)}>
                <Feather name="x" size={22} color="#120D26" />
              </TouchableOpacity>
            </View>

            <View style={styles.avatarPreviewCenter}>
              <Image source={avatarSource} style={styles.modalAvatarPreview} />
            </View>

            <View style={styles.photoOptionsRow}>
              <TouchableOpacity
                style={styles.photoOptionBtn}
                onPress={handlePickAvatar}
              >
                <Feather name="image" size={16} color="#FFFFFF" />
                <Text style={styles.photoOptionText}>Gallery</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.photoOptionBtn, { backgroundColor: '#120D26' }]}
                onPress={handleTakeAvatarPhoto}
              >
                <Feather name="camera" size={16} color="#FFFFFF" />
                <Text style={styles.photoOptionText}>Camera</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Or choose a preset avatar</Text>
            <View style={styles.presetAvatarRow}>
              {AVATAR_PRESETS.map((uri, idx) => (
                <TouchableOpacity
                  key={idx}
                  onPress={() => {
                    updateUserProfile({ avatarUri: uri });
                    setShowAvatarModal(false);
                  }}
                >
                  <Image
                    source={{ uri }}
                    style={[
                      styles.presetAvatarImg,
                      user.avatarUri === uri && styles.presetAvatarSelected,
                    ]}
                  />
                </TouchableOpacity>
              ))}
            </View>

            {user.avatarUri && (
              <TouchableOpacity
                style={styles.resetAvatarBtn}
                onPress={() => {
                  updateUserProfile({ avatarUri: null });
                  setShowAvatarModal(false);
                }}
              >
                <Text style={styles.resetAvatarText}>Reset to Default Photo</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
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
    backgroundColor: '#FFFFFF',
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
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 24,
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
  editProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#5669FF',
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 12,
    marginTop: 20,
    backgroundColor: '#FFFFFF',
  },
  editProfileText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#5669FF',
  },
  section: {
    marginTop: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 15,
    color: '#747688',
    lineHeight: 23,
  },
  readMoreText: {
    color: '#5669FF',
    fontWeight: '600',
  },
  interestHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  changeInterestBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF0FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },
  changeInterestText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#5669FF',
    letterSpacing: 0.5,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  interestChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  interestChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  activityCard: {
    backgroundColor: '#F8F9FE',
    borderRadius: 16,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: '#E8ECFD',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  activityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#120D26',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 28,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#120D26',
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3C3E56',
    marginBottom: 6,
    marginTop: 8,
  },
  modalInput: {
    height: 46,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#120D26',
  },
  saveBtn: {
    marginTop: 18,
    backgroundColor: '#5669FF',
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  avatarTouchWrap: {
    position: 'relative',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  editAvatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F7FF',
    padding: 10,
    borderRadius: 14,
    marginBottom: 8,
    gap: 12,
  },
  editMiniAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  editAvatarText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#5669FF',
  },
  avatarPreviewCenter: {
    alignItems: 'center',
    marginBottom: 16,
  },
  modalAvatarPreview: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: '#5669FF',
  },
  photoOptionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  photoOptionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5669FF',
    height: 44,
    borderRadius: 12,
    gap: 8,
  },
  photoOptionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  presetAvatarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 12,
  },
  presetAvatarImg: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  presetAvatarSelected: {
    borderColor: '#5669FF',
  },
  resetAvatarBtn: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  resetAvatarText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#EF4444',
  },
});
