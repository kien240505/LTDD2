import { Platform } from 'react-native';
import * as Location from 'expo-location';

export function haversineDistanceKm(coordA, coordB) {
  if (!coordA || !coordB) return null;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(coordB.latitude - coordA.latitude);
  const dLon = toRad(coordB.longitude - coordA.longitude);
  const lat1 = toRad(coordA.latitude);
  const lat2 = toRad(coordB.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function formatDistanceKm(km) {
  if (km == null || Number.isNaN(km)) return '';
  if (km < 1) return `${Math.max(50, Math.round(km * 1000))} m`;
  if (km < 50) return `${km.toFixed(1)} km`;
  return `${Math.round(km)} km`;
}

export async function getCurrentUserLocation() {
  if (Platform.OS === 'web') {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      return { error: 'Browser geolocation is not available.' };
    }
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve({
            coords: {
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
            },
            label: 'Vị trí hiện tại (GPS)',
          });
        },
        (err) => {
          resolve({ error: err?.message || 'Location permission denied.' });
        },
        { enableHighAccuracy: false, timeout: 8000 }
      );
    });
  }

  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return { error: 'Vui lòng cấp quyền truy cập vị trí để dùng tính năng này.' };
    }

    const pos = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    const coords = {
      latitude: pos.coords.latitude,
      longitude: pos.coords.longitude,
    };

    let label = 'Vị trí hiện tại';
    try {
      const places = await Location.reverseGeocodeAsync(coords);
      if (places && places.length > 0) {
        const p = places[0];
        const parts = [p.district || p.subregion, p.city || p.region].filter(Boolean);
        if (parts.length > 0) {
          label = parts.join(', ');
        }
      }
    } catch (_) {
      // Reverse geocoding can fail offline; keep fallback label
    }

    return { coords, label };
  } catch (err) {
    return { error: err?.message || 'Không thể lấy vị trí GPS hiện tại.' };
  }
}
