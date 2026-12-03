import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';

function buildGoogleTilesHtml({
  pins,
  selectedPinId,
  centerLat,
  centerLng,
  userLat,
  userLng,
  zoom,
  mapType,
}) {
  const pinsJson = JSON.stringify(
    pins.map((p) => ({
      id: p.id,
      title: p.title,
      price: p.price,
      color: p.pinColor || '#5669FF',
      lat: p.coords?.latitude ?? 10.7769,
      lng: p.coords?.longitude ?? 106.7009,
    }))
  );
  const lyrs = mapType === 'satellite' ? 'y' : 'm';

  return `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=yes" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; background: #eef1f5; font-family: -apple-system, BlinkMacSystemFont, sans-serif; }
    .leaflet-control-attribution { display: none; }
    .pin-wrap { display: flex; flex-direction: column; align-items: center; transform: translate(-50%, -100%); }
    .pin-price { background: #120D26; color: #fff; font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 10px; margin-bottom: 3px; white-space: nowrap; box-shadow: 0 2px 6px rgba(0,0,0,0.25); }
    .pin-box { width: 34px; height: 34px; border-radius: 11px; border: 2.5px solid #fff; display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 13px; box-shadow: 0 4px 10px rgba(0,0,0,0.28); }
    .pin-box.selected { transform: scale(1.18); box-shadow: 0 6px 14px rgba(86,105,255,0.45); }
    .pin-arrow { width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 7px solid #5669FF; margin-top: -1px; }
    .user-dot { width: 18px; height: 18px; border-radius: 50%; background: #5669FF; border: 3px solid #fff; box-shadow: 0 0 0 6px rgba(86,105,255,0.25); }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    var pins = ${pinsJson};
    var selectedId = ${JSON.stringify(selectedPinId || '')};
    var map = L.map('map', { zoomControl: false, attributionControl: false }).setView([${centerLat}, ${centerLng}], ${zoom});
    L.tileLayer('https://mt1.google.com/vt/lyrs=${lyrs}&x={x}&y={y}&z={z}', {
      maxZoom: 20,
      subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
    }).addTo(map);

    var markers = {};
    function renderPins(newPins, selId) {
      Object.values(markers).forEach(function(m) { map.removeLayer(m); });
      markers = {};
      newPins.forEach(function(p) {
        var isSel = p.id === selId;
        var html = '<div class="pin-wrap">' +
          (isSel ? '<div class="pin-price">$' + p.price + '</div>' : '') +
          '<div class="pin-box ' + (isSel ? 'selected' : '') + '" style="background:' + p.color + '">$' + p.price + '</div>' +
          '<div class="pin-arrow" style="border-top-color:' + p.color + '"></div>' +
          '</div>';
        var icon = L.divIcon({ html: html, className: '', iconSize: [0, 0] });
        var marker = L.marker([p.lat, p.lng], { icon: icon }).addTo(map);
        marker.on('click', function() {
          window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'selectPin', id: p.id }));
        });
        markers[p.id] = marker;
      });
    }
    renderPins(pins, selectedId);

    var userIcon = L.divIcon({ html: '<div class="user-dot"></div>', className: '', iconSize: [18, 18] });
    var userMarker = L.marker([${userLat}, ${userLng}], { icon: userIcon }).addTo(map);

    window.setUserLocation = function(lat, lng) {
      userMarker.setLatLng([lat, lng]);
    };

    map.on('zoomend', function() {
      window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'zoom', zoom: map.getZoom() }));
    });

    window.setMapZoom = function(delta) {
      map.setZoom(Math.max(10, Math.min(19, map.getZoom() + delta)));
    };
    window.focusLocation = function(lat, lng, z) {
      map.setView([lat, lng], z || map.getZoom(), { animate: true });
    };
    window.updatePins = function(nextPins, selId) {
      renderPins(nextPins, selId);
    };
  </script>
</body>
</html>`;
}

const GoogleMapCanvas = forwardRef(function GoogleMapCanvas(
  {
    pins,
    selectedEvent,
    userLocation,
    mapMode = 'google', // 'google' | 'native'
    mapType = 'standard', // 'standard' | 'satellite'
    zoomLevel = 14,
    onSelectPin,
    onZoomChange,
    onFallbackToNative,
  },
  ref
) {
  const nativeMapRef = useRef(null);
  const webViewRef = useRef(null);

  const userLat = userLocation?.latitude ?? 10.7769;
  const userLng = userLocation?.longitude ?? 106.7009;
  const centerLat = selectedEvent?.coords?.latitude ?? userLat;
  const centerLng = selectedEvent?.coords?.longitude ?? userLng;

  useImperativeHandle(ref, () => ({
    zoomBy(delta) {
      const nextZoom = Math.max(10, Math.min(19, zoomLevel + delta));
      if (mapMode === 'google' && webViewRef.current) {
        webViewRef.current.injectJavaScript(`window.setMapZoom && window.setMapZoom(${delta}); true;`);
      } else if (nativeMapRef.current) {
        const deltaDeg = 0.04 / Math.pow(1.6, nextZoom - 13);
        nativeMapRef.current.animateToRegion(
          {
            latitude: centerLat,
            longitude: centerLng,
            latitudeDelta: deltaDeg,
            longitudeDelta: deltaDeg,
          },
          300
        );
      }
      if (onZoomChange) onZoomChange(nextZoom);
    },
    recenter(lat, lng, z = 14) {
      if (mapMode === 'google' && webViewRef.current) {
        webViewRef.current.injectJavaScript(`window.focusLocation && window.focusLocation(${lat}, ${lng}, ${z}); true;`);
      } else if (nativeMapRef.current) {
        nativeMapRef.current.animateToRegion(
          {
            latitude: lat,
            longitude: lng,
            latitudeDelta: 0.035,
            longitudeDelta: 0.035,
          },
          350
        );
      }
      if (onZoomChange) onZoomChange(z);
    },
  }));

  useEffect(() => {
    if (mapMode === 'google' && webViewRef.current && userLocation) {
      webViewRef.current.injectJavaScript(
        `window.setUserLocation && window.setUserLocation(${userLocation.latitude}, ${userLocation.longitude}); true;`
      );
    }
  }, [userLocation?.latitude, userLocation?.longitude, mapMode]);

  useEffect(() => {
    if (mapMode === 'google' && webViewRef.current) {
      const payload = JSON.stringify(
        pins.map((p) => ({
          id: p.id,
          title: p.title,
          price: p.price,
          color: p.pinColor || '#5669FF',
          lat: p.coords?.latitude ?? 10.7769,
          lng: p.coords?.longitude ?? 106.7009,
        }))
      );
      const selId = JSON.stringify(selectedEvent?.id || '');
      webViewRef.current.injectJavaScript(`window.updatePins && window.updatePins(${payload}, ${selId}); true;`);
    }
  }, [pins, selectedEvent?.id, mapMode]);

  if (mapMode === 'native') {
    return (
      <MapView
        ref={nativeMapRef}
        style={StyleSheet.absoluteFillObject}
        mapType={mapType === 'satellite' ? 'hybrid' : 'standard'}
        initialRegion={{
          latitude: centerLat,
          longitude: centerLng,
          latitudeDelta: 0.035,
          longitudeDelta: 0.035,
        }}
        showsUserLocation
        showsCompass={false}
      >
        {pins.map((pin) => {
          const isSelected = selectedEvent && pin.id === selectedEvent.id;
          return (
            <Marker
              key={pin.id}
              coordinate={pin.coords || { latitude: 47.6175, longitude: -122.1365 }}
              title={pin.title}
              description={`$${pin.price} • ${pin.location}`}
              onPress={() => onSelectPin && onSelectPin(pin)}
            >
              <View
                style={[
                  styles.nativePin,
                  { backgroundColor: pin.pinColor || '#5669FF' },
                  isSelected && styles.nativePinSelected,
                ]}
              >
                <Ionicons
                  name={
                    pin.category === 'food'
                      ? 'restaurant'
                      : pin.category === 'sports'
                      ? 'basketball'
                      : pin.category === 'art'
                      ? 'color-palette'
                      : 'musical-notes'
                  }
                  size={16}
                  color="#FFFFFF"
                />
              </View>
            </Marker>
          );
        })}
      </MapView>
    );
  }

  return (
    <WebView
      ref={webViewRef}
      style={StyleSheet.absoluteFillObject}
      originWhitelist={['*']}
      source={{
        html: buildGoogleTilesHtml({
          pins,
          selectedPinId: selectedEvent?.id,
          centerLat,
          centerLng,
          userLat,
          userLng,
          zoom: zoomLevel,
          mapType,
        }),
      }}
      javaScriptEnabled
      domStorageEnabled
      onError={() => onFallbackToNative && onFallbackToNative()}
      onMessage={(event) => {
        try {
          const data = JSON.parse(event.nativeEvent.data);
          if (data.type === 'selectPin') {
            const pin = pins.find((p) => p.id === data.id);
            if (pin && onSelectPin) onSelectPin(pin);
          } else if (data.type === 'zoom' && onZoomChange) {
            onZoomChange(data.zoom);
          }
        } catch (_) {
          // ignore malformed message
        }
      }}
    />
  );
});

const styles = StyleSheet.create({
  nativePin: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  nativePinSelected: {
    transform: [{ scale: 1.2 }],
  },
});

export default GoogleMapCanvas;
