import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Rect, Path, G, Line } from 'react-native-svg';

export default function EmptyEventsIllustration({ size = 200 }) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox="0 0 200 200" fill="none">
        {/* Soft Circular Backdrop */}
        <Circle cx="100" cy="100" r="80" fill="#EDF3FC" />

        {/* Ambient Sparkles */}
        <Circle cx="55" cy="50" r="3" fill="#FFC837" />
        <Circle cx="152" cy="70" r="2.5" fill="#5669FF" fillOpacity="0.6" />
        <Circle cx="40" cy="120" r="2" fill="#29D697" />

        {/* Calendar Shadow */}
        <Rect x="58" y="68" width="86" height="78" rx="14" fill="#000" fillOpacity="0.04" />

        {/* Calendar Body (White) */}
        <Rect x="56" y="64" width="88" height="80" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />

        {/* Calendar Red Header */}
        <Path
          d="M 56 78 
             L 56 76 
             C 56 69, 61 64, 68 64 
             L 132 64 
             C 139 64, 144 69, 144 76 
             L 144 78 Z"
          fill="#F0635A"
        />

        {/* Calendar Binder Rings */}
        <Rect x="72" y="58" width="5" height="12" rx="2.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <Rect x="98" y="58" width="5" height="12" rx="2.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <Rect x="123" y="58" width="5" height="12" rx="2.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />

        {/* Calendar Month Grid Dots */}
        <G fill="#94A3B8">
          <Rect x="70" y="90" width="7" height="6" rx="2" fill="#3B82F6" />
          <Rect x="85" y="90" width="7" height="6" rx="2" />
          <Rect x="100" y="90" width="7" height="6" rx="2" />
          <Rect x="115" y="90" width="7" height="6" rx="2" />

          <Rect x="70" y="103" width="7" height="6" rx="2" />
          <Rect x="85" y="103" width="7" height="6" rx="2" fill="#F0635A" />
          <Rect x="100" y="103" width="7" height="6" rx="2" />
          <Rect x="115" y="103" width="7" height="6" rx="2" />

          <Rect x="70" y="116" width="7" height="6" rx="2" />
          <Rect x="85" y="116" width="7" height="6" rx="2" />
        </G>

        {/* Overlapping Clock in Bottom Right */}
        <Circle cx="134" cy="132" r="28" fill="#46CDFB" stroke="#FFFFFF" strokeWidth="4" />
        <Circle cx="134" cy="132" r="22" fill="#FFFFFF" />

        {/* Clock Center & Hands */}
        <Circle cx="134" cy="132" r="3" fill="#1E293B" />
        {/* Hour Hand */}
        <Path d="M 134 132 L 134 122" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        {/* Minute Hand */}
        <Path d="M 134 132 L 143 138" stroke="#F0635A" strokeWidth="2" strokeLinecap="round" />

        {/* Tick markers */}
        <Circle cx="134" cy="115" r="1.2" fill="#94A3B8" />
        <Circle cx="151" cy="132" r="1.2" fill="#94A3B8" />
        <Circle cx="134" cy="149" r="1.2" fill="#94A3B8" />
        <Circle cx="117" cy="132" r="1.2" fill="#94A3B8" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
