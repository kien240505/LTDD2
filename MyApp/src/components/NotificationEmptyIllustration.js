import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Rect, G, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function NotificationEmptyIllustration({ size = 200 }) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox="0 0 200 200" fill="none">
        <Defs>
          <LinearGradient id="bellGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#FFFFFF" />
            <Stop offset="100%" stopColor="#F5F7FB" />
          </LinearGradient>
          <LinearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#5669FF" />
            <Stop offset="100%" stopColor="#3D50E0" />
          </LinearGradient>
        </Defs>

        {/* Soft Background Cloud/Blob */}
        <Circle cx="100" cy="100" r="76" fill="#F4F7FD" />

        {/* Vibrating sound waves */}
        <Path
          d="M 52 74 C 44 86, 44 104, 52 116"
          stroke="#DCE4F5"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <Path
          d="M 40 82 C 34 92, 34 102, 40 110"
          stroke="#EBF0FA"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Bell Top Knob / Ring */}
        <Circle cx="100" cy="52" r="8" stroke="#E2E8F0" strokeWidth="3" fill="#FFFFFF" />

        {/* Bell Shadow */}
        <Path
          d="M 66 128 C 72 136, 128 136, 134 128 L 66 128 Z"
          fill="#E2E8F0"
        />

        {/* Bell Main Body */}
        <Path
          d="M 100 58 
             C 80 58, 68 76, 68 106 
             C 68 120, 60 126, 56 130 
             C 54 132, 56 136, 60 136 
             L 140 136 
             C 144 136, 146 132, 144 130 
             C 140 126, 132 120, 132 106 
             C 132 76, 120 58, 100 58 Z"
          fill="url(#bellGrad)"
          stroke="#E2E8F0"
          strokeWidth="2.5"
        />

        {/* Bell Clapper */}
        <Circle cx="100" cy="142" r="10" fill="#E2E8F0" />
        <Circle cx="100" cy="142" r="7" fill="#CBD5E1" />

        {/* Bell Cute Face */}
        {/* Closed Eyes */}
        <Path
          d="M 86 98 C 88 96, 92 96, 94 98"
          stroke="#5669FF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <Path
          d="M 106 98 C 108 96, 112 96, 114 98"
          stroke="#5669FF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Sweet Smile */}
        <Path
          d="M 96 106 C 98 109, 102 109, 104 106"
          stroke="#5669FF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Cute blush cheeks */}
        <Circle cx="82" cy="104" r="4" fill="#FFB8B8" fillOpacity="0.5" />
        <Circle cx="118" cy="104" r="4" fill="#FFB8B8" fillOpacity="0.5" />

        {/* Blue Notification Badge with '0' */}
        <Circle cx="138" cy="132" r="16" fill="url(#badgeGrad)" stroke="#FFFFFF" strokeWidth="3" />
        <Path
          d="M 138 126 
             C 134 126, 132 129, 132 132 
             L 132 133 
             C 132 136, 134 139, 138 139 
             C 142 139, 144 136, 144 133 
             L 144 132 
             C 144 129, 142 126, 138 126 Z
             M 138 128.5 
             C 140 128.5, 141.5 130, 141.5 132 
             L 141.5 133 
             C 141.5 135, 140 136.5, 138 136.5 
             C 136 136.5, 134.5 135, 134.5 133 
             L 134.5 132 
             C 134.5 130, 136 128.5, 138 128.5 Z"
          fill="#FFFFFF"
        />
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
