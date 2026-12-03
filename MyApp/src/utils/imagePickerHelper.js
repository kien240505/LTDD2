import * as ImagePicker from 'expo-image-picker';

export async function pickImageFromLibrary({ aspect = [1, 1] } = {}) {
  try {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      return { error: 'Permission to access photo library is required.' };
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect,
      quality: 0.85,
    });
    if (result.canceled || !result.assets?.length) {
      return { canceled: true };
    }
    return { uri: result.assets[0].uri };
  } catch (err) {
    return { error: err?.message || 'Could not open photo library.' };
  }
}

export async function takePhotoWithCamera({ aspect = [1, 1] } = {}) {
  try {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      return { error: 'Permission to access camera is required.' };
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect,
      quality: 0.85,
    });
    if (result.canceled || !result.assets?.length) {
      return { canceled: true };
    }
    return { uri: result.assets[0].uri };
  } catch (err) {
    return { error: err?.message || 'Camera is not available on this device.' };
  }
}
