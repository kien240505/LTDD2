import React, { forwardRef, useImperativeHandle } from 'react';
import { View, StyleSheet } from 'react-native';

const GoogleMapCanvas = forwardRef(function GoogleMapCanvas(
  {
    selectedEvent,
    userLocation,
    mapType = 'standard',
    zoomLevel = 14,
    onZoomChange,
  },
  ref
) {
  const lat = selectedEvent?.coords?.latitude ?? userLocation?.latitude ?? 10.7769;
  const lng = selectedEvent?.coords?.longitude ?? userLocation?.longitude ?? 106.7009;
  const tParam = mapType === 'satellite' ? 'k' : 'm';
  const embedUrl = `https://maps.google.com/maps?q=${lat},${lng}&t=${tParam}&z=${zoomLevel}&output=embed`;

  useImperativeHandle(ref, () => ({
    zoomBy(delta) {
      const next = Math.max(10, Math.min(19, zoomLevel + delta));
      if (onZoomChange) onZoomChange(next);
    },
    recenter(_, __, z = 14) {
      if (onZoomChange) onZoomChange(z);
    },
  }));

  return (
    <View style={StyleSheet.absoluteFillObject}>
      <iframe
        title="Google Maps"
        src={embedUrl}
        style={{ border: 0, width: '100%', height: '100%' }}
        loading="lazy"
        allowFullScreen
      />
    </View>
  );
});

export default GoogleMapCanvas;
