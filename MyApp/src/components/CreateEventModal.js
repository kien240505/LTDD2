import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { EVENT_COVER_PRESETS } from '../data/mockData';
import { pickImageFromLibrary, takePhotoWithCamera } from '../utils/imagePickerHelper';
import { useApp } from '../context/AppContext';

const EVENT_CATEGORIES = ['sports', 'music', 'food', 'art', 'business'];

export default function CreateEventModal({ visible, onClose }) {
  const { addEvent, selectedCity, showToast } = useApp();
  const [title, setTitle] = useState('');
  const [venue, setVenue] = useState('');
  const [price, setPrice] = useState('45');
  const [category, setCategory] = useState('music');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(null);
  const [error, setError] = useState('');

  const handlePickImage = async () => {
    const res = await pickImageFromLibrary({ aspect: [16, 9] });
    if (res.error) {
      showToast(res.error, 'error');
      return;
    }
    if (res.uri) {
      setImageUrl(res.uri);
      showToast('Event image added!', 'success');
    }
  };

  const handleTakePhoto = async () => {
    const res = await takePhotoWithCamera({ aspect: [16, 9] });
    if (res.error) {
      showToast(res.error, 'error');
      return;
    }
    if (res.uri) {
      setImageUrl(res.uri);
      showToast('Event photo captured!', 'success');
    }
  };

  const handleCreate = () => {
    if (title.trim().length < 3) {
      setError('Please enter an event title (at least 3 characters).');
      return;
    }
    setError('');
    addEvent({
      title,
      venue: venue.trim() || 'City Hall Auditorium',
      location: `${venue.trim() || 'Downtown'}, ${selectedCity === 'All Cities' ? 'New York, USA' : selectedCity}`,
      city: selectedCity === 'All Cities' ? 'New York, USA' : selectedCity,
      price: Number(price) || 40,
      category,
      imageUrl: imageUrl || undefined,
      description: description.trim() || undefined,
    });
    setTitle('');
    setVenue('');
    setDescription('');
    setImageUrl(null);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Create New Event</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Feather name="x" size={22} color="#120D26" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Event Cover Image Picker */}
            <Text style={styles.label}>Event Cover Photo</Text>
            <View style={styles.coverBox}>
              {imageUrl ? (
                <View style={styles.coverPreviewWrap}>
                  <Image
                    source={{ uri: imageUrl }}
                    style={styles.coverPreview}
                    resizeMode="cover"
                  />
                  <TouchableOpacity
                    style={styles.removeImgBtn}
                    onPress={() => setImageUrl(null)}
                  >
                    <Feather name="x" size={14} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.coverPlaceholder}
                  onPress={handlePickImage}
                  activeOpacity={0.8}
                >
                  <Ionicons name="image-outline" size={28} color="#5669FF" />
                  <Text style={styles.coverPlaceholderText}>
                    Tap to choose cover photo from gallery
                  </Text>
                </TouchableOpacity>
              )}

              <View style={styles.photoBtnRow}>
                <TouchableOpacity
                  style={styles.photoActionBtn}
                  onPress={handlePickImage}
                >
                  <Feather name="image" size={14} color="#5669FF" />
                  <Text style={styles.photoActionText}>Gallery</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.photoActionBtn}
                  onPress={handleTakePhoto}
                >
                  <Feather name="camera" size={14} color="#5669FF" />
                  <Text style={styles.photoActionText}>Camera</Text>
                </TouchableOpacity>
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.presetRow}
              >
                {EVENT_COVER_PRESETS.map((uri, idx) => {
                  const selected = imageUrl === uri;
                  return (
                    <TouchableOpacity
                      key={idx}
                      onPress={() => setImageUrl(uri)}
                      style={[
                        styles.presetThumbWrap,
                        selected && styles.presetThumbSelected,
                      ]}
                    >
                      <Image source={{ uri }} style={styles.presetThumb} />
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            <Text style={styles.label}>Event Title</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Indie Rooftop Concert"
              placeholderTextColor="#9CA3AF"
              value={title}
              onChangeText={(t) => {
                setTitle(t);
                if (error) setError('');
              }}
            />

            <Text style={styles.label}>Category</Text>
            <View style={styles.catRow}>
              {EVENT_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.catChip, active && styles.catChipActive]}
                    onPress={() => setCategory(cat)}
                  >
                    <Text style={[styles.catText, active && styles.catTextActive]}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.label}>Venue</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Gala Convention Center"
              placeholderTextColor="#9CA3AF"
              value={venue}
              onChangeText={setVenue}
            />

            <Text style={styles.label}>Ticket Price ($)</Text>
            <TextInput
              style={styles.input}
              placeholder="45"
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
              value={price}
              onChangeText={(t) => setPrice(t.replace(/[^0-9]/g, ''))}
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe your event..."
              placeholderTextColor="#9CA3AF"
              multiline
              value={description}
              onChangeText={setDescription}
            />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity style={styles.submitBtn} onPress={handleCreate}>
              <Text style={styles.submitText}>PUBLISH EVENT</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
    maxHeight: '88%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#120D26',
  },
  closeBtn: {
    padding: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3C3E56',
    marginBottom: 6,
    marginTop: 10,
  },
  coverBox: {
    gap: 8,
  },
  coverPreviewWrap: {
    position: 'relative',
    height: 130,
    borderRadius: 14,
    overflow: 'hidden',
  },
  coverPreview: {
    width: '100%',
    height: '100%',
  },
  removeImgBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(18,13,38,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverPlaceholder: {
    height: 92,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#C7D2FE',
    backgroundColor: '#F5F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  coverPlaceholderText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5669FF',
  },
  photoBtnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  photoActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#EEF0FF',
    paddingVertical: 8,
    borderRadius: 10,
  },
  photoActionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5669FF',
  },
  presetRow: {
    gap: 8,
    paddingTop: 2,
  },
  presetThumbWrap: {
    width: 56,
    height: 40,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  presetThumbSelected: {
    borderColor: '#5669FF',
  },
  presetThumb: {
    width: '100%',
    height: '100%',
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#120D26',
    backgroundColor: '#FAFAFC',
  },
  textArea: {
    height: 82,
    paddingTop: 10,
    textAlignVertical: 'top',
  },
  catRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: '#F3F4F8',
  },
  catChipActive: {
    backgroundColor: '#5669FF',
  },
  catText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#747688',
  },
  catTextActive: {
    color: '#FFFFFF',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    marginTop: 10,
  },
  submitBtn: {
    marginTop: 18,
    backgroundColor: '#5669FF',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
});
