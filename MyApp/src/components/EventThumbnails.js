import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Rect, G, Defs, LinearGradient, Stop } from 'react-native-svg';

// 1. Smooth Jazz Guitar Illustration
export function JazzGuitarThumb({ size = 76 }) {
  return (
    <View style={[styles.container, { width: size, height: size, backgroundColor: '#1A1744' }]}>
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <Defs>
          <LinearGradient id="guitarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#FFC837" />
            <Stop offset="100%" stopColor="#FF8008" />
          </LinearGradient>
          <LinearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#251E56" />
            <Stop offset="100%" stopColor="#141133" />
          </LinearGradient>
        </Defs>

        {/* Ambient glows */}
        <Circle cx="20" cy="20" r="14" fill="#6C5CE7" fillOpacity="0.25" />
        <Circle cx="65" cy="65" r="18" fill="#FF7675" fillOpacity="0.2" />

        {/* Floating notes & sparkles */}
        <Circle cx="22" cy="18" r="2.5" fill="#FFEAA7" />
        <Circle cx="15" cy="35" r="1.5" fill="#FFF" fillOpacity="0.8" />
        <Circle cx="62" cy="22" r="2" fill="#FFEAA7" />
        <Circle cx="68" cy="40" r="1.5" fill="#FFF" fillOpacity="0.7" />

        {/* Guitar Neck & Headstock */}
        <Rect x="46" y="8" width="6" height="32" rx="3" transform="rotate(35 46 8)" fill="#E17055" />
        <Rect x="52" y="6" width="9" height="7" rx="2" transform="rotate(35 52 6)" fill="#FAB1A0" />

        {/* Guitar Body */}
        <Path
          d="M 32 30 
             C 42 22, 54 36, 48 46 
             C 45 50, 48 54, 50 58 
             C 53 66, 42 74, 30 70 
             C 18 66, 16 54, 22 46 
             C 26 40, 24 36, 32 30 Z"
          fill="url(#guitarGrad)"
        />

        {/* Soundhole */}
        <Circle cx="35" cy="50" r="6" fill="#1A1744" />
        <Circle cx="35" cy="50" r="7.5" stroke="#FFEAA7" strokeWidth="1" fill="none" />

        {/* Bridge */}
        <Rect x="28" y="61" width="14" height="3" rx="1.5" fill="#6C5CE7" />

        {/* Strings */}
        <Path d="M 46 22 L 35 62" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.8" />
        <Path d="M 48 24 L 37 62" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.8" />
      </Svg>
    </View>
  );
}

// 2. Jo Malone Mother's Day Illustration (Hands with flowers)
export function MothersDayThumb({ size = 76 }) {
  return (
    <View style={[styles.container, { width: size, height: size, backgroundColor: '#FDEAE4' }]}>
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        {/* Soft Background circles */}
        <Circle cx="40" cy="38" r="28" fill="#FCE0D7" />

        {/* Leaves and botanicals */}
        <Path
          d="M 18 60 C 18 48, 28 42, 34 46 C 28 54, 22 58, 18 60 Z"
          fill="#78B99C"
        />
        <Path
          d="M 62 60 C 62 48, 52 42, 46 46 C 52 54, 58 58, 62 60 Z"
          fill="#78B99C"
        />

        {/* Flower bouquet petals */}
        <Circle cx="34" cy="30" r="5" fill="#E86A63" />
        <Circle cx="44" cy="28" r="6" fill="#F49089" />
        <Circle cx="40" cy="36" r="5" fill="#FF7675" />
        <Circle cx="48" cy="36" r="4" fill="#FAB1A0" />
        <Circle cx="30" cy="36" r="4" fill="#FFA5A5" />

        {/* Gentle cupped hands */}
        <Path
          d="M 24 74 
             C 24 64, 30 52, 36 50 
             C 38 49, 41 52, 40 56 
             C 38 62, 34 68, 32 74 Z"
          fill="#F5B2A1"
        />
        <Path
          d="M 56 74 
             C 56 64, 50 52, 44 50 
             C 42 49, 39 52, 40 56 
             C 42 62, 46 68, 48 74 Z"
          fill="#EE9B85"
        />

        {/* Little floating hearts / dots */}
        <Circle cx="39" cy="18" r="2.5" fill="#E86A63" />
        <Circle cx="24" cy="26" r="2" fill="#78B99C" />
        <Circle cx="56" cy="24" r="2" fill="#78B99C" />
      </Svg>
    </View>
  );
}

// 3. Women's Leadership Conference (Side-profile silhouette)
export function LeadershipThumb({ size = 76 }) {
  return (
    <View style={[styles.container, { width: size, height: size, backgroundColor: '#2C1B4D' }]}>
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <Defs>
          <LinearGradient id="faceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#F8C0AE" />
            <Stop offset="100%" stopColor="#E2947F" />
          </LinearGradient>
          <LinearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#4A286D" />
            <Stop offset="100%" stopColor="#1E1035" />
          </LinearGradient>
        </Defs>

        {/* Stars in background */}
        <Circle cx="60" cy="18" r="1.5" fill="#FFEAA7" />
        <Circle cx="68" cy="30" r="1.5" fill="#FFF" />
        <Circle cx="22" cy="22" r="2" fill="#74B9FF" />

        {/* Flowing Back Hair */}
        <Path
          d="M 18 42 C 14 26, 26 12, 44 14 C 36 24, 28 40, 26 68 L 18 68 Z"
          fill="url(#hairGrad)"
        />

        {/* Neck & Shoulder */}
        <Path
          d="M 40 56 L 40 76 L 68 76 C 68 70, 56 64, 48 58 Z"
          fill="#3B2667"
        />

        {/* Side profile face facing up-right */}
        <Path
          d="M 38 32 
             C 44 26, 52 28, 54 36 
             C 55 38, 57 39, 58 41 
             C 57 43, 54 44, 55 46 
             C 56 48, 54 50, 52 52 
             C 46 56, 38 54, 36 46 Z"
          fill="url(#faceGrad)"
        />

        {/* Closed serene eye & lips */}
        <Path d="M 48 38 C 50 39, 52 39, 54 38" stroke="#7A3D31" strokeWidth="1.2" strokeLinecap="round" />
        <Path d="M 52 47 C 54 47.5, 56 47, 56 47" stroke="#E84118" strokeWidth="1.5" strokeLinecap="round" />

        {/* Hair strand curls */}
        <Path
          d="M 36 20 C 44 20, 48 26, 42 34 C 38 28, 36 24, 36 20 Z"
          fill="#6C3483"
        />
      </Svg>
    </View>
  );
}

// 4. International Kids Safe Parents Night Out (Boy with glasses & heart)
export function KidsThumb({ size = 76 }) {
  return (
    <View style={[styles.container, { width: size, height: size, backgroundColor: '#5D9CEC' }]}>
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        {/* Head */}
        <Circle cx="40" cy="38" r="19" fill="#FFDBAC" />

        {/* Hair */}
        <Path
          d="M 21 35 
             C 22 20, 32 15, 48 16 
             C 58 17, 60 26, 60 35 
             C 56 26, 48 24, 40 25 
             C 32 26, 26 30, 21 35 Z"
          fill="#2C3E50"
        />

        {/* Round Glasses */}
        <Circle cx="33" cy="38" r="7" stroke="#2C3E50" strokeWidth="2" fill="#E8F4F8" fillOpacity="0.4" />
        <Circle cx="47" cy="38" r="7" stroke="#2C3E50" strokeWidth="2" fill="#E8F4F8" fillOpacity="0.4" />
        <Path d="M 40 38 L 40 38" stroke="#2C3E50" strokeWidth="2" strokeLinecap="round" />
        <Path d="M 39 37 L 41 37" stroke="#2C3E50" strokeWidth="2" />

        {/* Eyes inside glasses */}
        <Circle cx="33" cy="38" r="2.2" fill="#2C3E50" />
        <Circle cx="47" cy="38" r="2.2" fill="#2C3E50" />

        {/* Smile */}
        <Path d="M 36 47 C 38 50, 42 50, 44 47" stroke="#E74C3C" strokeWidth="1.8" strokeLinecap="round" />

        {/* Shirt Collar */}
        <Path d="M 25 66 C 28 56, 52 56, 55 66 L 55 78 L 25 78 Z" fill="#4A89DC" />

        {/* Yellow Heart held in hands */}
        <Path
          d="M 40 68 
             C 38 65, 34 65, 33 67 
             C 32 69, 33 71, 35 73 
             L 40 78 
             L 45 73 
             C 47 71, 48 69, 47 67 
             C 46 65, 42 65, 40 68 Z"
          fill="#F1C40F"
        />
      </Svg>
    </View>
  );
}

// 5. International Gala Music Festival (Musician / Singer with microphone)
export function GalaMusicThumb({ size = 76 }) {
  return (
    <View style={[styles.container, { width: size, height: size, backgroundColor: '#26C2A3' }]}>
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        {/* Cheerful festive swirls */}
        <Path
          d="M 12 18 C 18 10, 28 14, 24 22"
          stroke="#FFEAA7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <Circle cx="64" cy="20" r="2" fill="#FFEAA7" />
        <Circle cx="70" cy="32" r="1.5" fill="#FFF" />

        {/* Singer Head */}
        <Circle cx="42" cy="34" r="14" fill="#FAD390" />

        {/* Stylized hair/cap */}
        <Path
          d="M 28 32 C 30 20, 48 18, 54 26 C 46 25, 36 28, 28 32 Z"
          fill="#1E272C"
        />

        {/* Expressive singing mouth */}
        <Circle cx="44" cy="39" r="3" fill="#E55039" />
        {/* Closed joyful eyes */}
        <Path d="M 37 32 C 39 30, 42 30, 43 32" stroke="#2C3E50" strokeWidth="1.5" strokeLinecap="round" />

        {/* Red / Coral Coat */}
        <Path
          d="M 24 64 
             C 26 50, 58 50, 60 64 
             L 60 78 L 24 78 Z"
          fill="#EA2027"
        />

        {/* Bow tie / White shirt */}
        <Path d="M 38 50 L 46 50 L 42 56 Z" fill="#FFFFFF" />
        <Circle cx="42" cy="51" r="2.5" fill="#FEEAA7" />

        {/* Vintage microphone stand */}
        <Rect x="48" y="32" width="6" height="10" rx="3" fill="#DFE4EA" />
        <Path d="M 51 42 L 51 68" stroke="#A4B0BE" strokeWidth="2.5" />
      </Svg>
    </View>
  );
}

// 6. Collectivity Plays the Music of Jimi (Blue sneakers with jeans)
export function SneakersThumb({ size = 76 }) {
  return (
    <View style={[styles.container, { width: size, height: size, backgroundColor: '#D8EFFD' }]}>
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        {/* Denim legs cuffs */}
        <Rect x="20" y="8" width="16" height="22" rx="4" fill="#3D5A80" />
        <Rect x="44" y="8" width="16" height="22" rx="4" fill="#3D5A80" />
        {/* Folded denim hem */}
        <Rect x="19" y="27" width="18" height="6" rx="2" fill="#98C1D9" />
        <Rect x="43" y="27" width="18" height="6" rx="2" fill="#98C1D9" />

        {/* Yellow/Orange socks */}
        <Rect x="23" y="32" width="10" height="7" fill="#F4A261" />
        <Rect x="47" y="32" width="10" height="7" fill="#F4A261" />

        {/* Left Sneaker */}
        {/* Shoe upper body */}
        <Path
          d="M 20 38 
             L 34 38 
             C 36 44, 38 52, 40 56 
             L 16 56 
             C 16 50, 18 42, 20 38 Z"
          fill="#4EA8DE"
        />
        {/* Shoe toe cap */}
        <Path
          d="M 16 56 
             C 14 58, 12 65, 20 68 
             L 38 68 
             C 40 68, 42 62, 40 56 Z"
          fill="#56CFE1"
        />
        {/* Rubber sole */}
        <Path
          d="M 12 68 
             L 42 68 
             C 42 72, 38 74, 34 74 
             L 16 74 
             C 12 74, 10 70, 12 68 Z"
          fill="#FFFFFF"
        />
        <Path d="M 12 71 L 42 71" stroke="#2B2D42" strokeWidth="1" strokeOpacity="0.3" />
        {/* White laces */}
        <Path d="M 23 44 L 32 46" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <Path d="M 23 49 L 33 51" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <Path d="M 24 54 L 34 56" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />

        {/* Right Sneaker */}
        {/* Shoe upper body */}
        <Path
          d="M 46 38 
             L 60 38 
             C 62 44, 64 52, 66 56 
             L 42 56 
             C 42 50, 44 42, 46 38 Z"
          fill="#4EA8DE"
        />
        {/* Shoe toe cap */}
        <Path
          d="M 42 56 
             C 40 58, 38 65, 46 68 
             L 64 68 
             C 66 68, 68 62, 66 56 Z"
          fill="#56CFE1"
        />
        {/* Rubber sole */}
        <Path
          d="M 38 68 
             L 68 68 
             C 68 72, 64 74, 60 74 
             L 42 74 
             C 38 74, 36 70, 38 68 Z"
          fill="#FFFFFF"
        />
        <Path d="M 38 71 L 68 71" stroke="#2B2D42" strokeWidth="1" strokeOpacity="0.3" />
        {/* White laces */}
        <Path d="M 49 44 L 58 46" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <Path d="M 49 49 L 59 51" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <Path d="M 50 54 L 60 56" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

// Map Event Pin Icon
export function MapPinCategory({ type = 'music', color = '#5669FF' }) {
  return (
    <View style={[styles.mapPinBox, { backgroundColor: color }]}>
      {type === 'music' && (
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <Path d="M9 18V5l12-2v13" />
          <Circle cx="6" cy="18" r="3" fill="#FFF" />
          <Circle cx="18" cy="16" r="3" fill="#FFF" />
        </Svg>
      )}
      {type === 'food' && (
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <Path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
          <Path d="M15 11v11" />
          <Path d="M6 2v20" />
          <Path d="M9 2a3 3 0 0 1-3 3 3 3 0 0 1-3-3" />
        </Svg>
      )}
      {type === 'sports' && (
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.2">
          <Circle cx="12" cy="12" r="10" />
          <Path d="M4.93 4.93l4.24 4.24m5.66 5.66l4.24 4.24M19.07 4.93l-4.24 4.24m-5.66 5.66L4.93 19.07" />
        </Svg>
      )}
      {type === 'star' && (
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="#FFF">
          <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </Svg>
      )}
    </View>
  );
}

const THUMB_MAP = {
  jazz: JazzGuitarThumb,
  mothersday: MothersDayThumb,
  leadership: LeadershipThumb,
  kids: KidsThumb,
  gala: GalaMusicThumb,
  sneakers: SneakersThumb,
};

export function EventThumbnail({ type = 'gala', size = 76 }) {
  const ThumbComponent = THUMB_MAP[type] || GalaMusicThumb;
  return <ThumbComponent size={size} />;
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPinBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
});
