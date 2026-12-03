import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';

export default function EventHubLogo({ size = 'medium', showText = true, layout = 'row' }) {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  const iconSize = isLarge ? 80 : isSmall ? 36 : 56;
  const fontSize = isLarge ? 38 : isSmall ? 22 : 30;

  return (
    <View style={[styles.container, layout === 'column' ? styles.column : styles.row]}>
      <Svg width={iconSize} height={iconSize} viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#00F8FF" />
            <Stop offset="45%" stopColor="#4361EE" />
            <Stop offset="100%" stopColor="#7209B7" />
          </LinearGradient>
          <LinearGradient id="innerBarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#00F8FF" />
            <Stop offset="100%" stopColor="#4361EE" />
          </LinearGradient>
        </Defs>

        {/* Outer stylized circular 'e' */}
        <Path
          d="M 50 12 
             C 71 12 88 29 88 50 
             C 88 64 80 76 68 83 
             C 56 90 41 90 28 83 
             C 15 75 8 62 10 47 
             C 12 32 24 19 39 14"
          fill="none"
          stroke="url(#logoGrad)"
          strokeWidth="15"
          strokeLinecap="round"
        />

        {/* Center horizontal bar of 'e' */}
        <Path
          d="M 22 50 L 78 50"
          stroke="url(#innerBarGrad)"
          strokeWidth="13"
          strokeLinecap="round"
        />

        {/* Small decorative dot */}
        <Circle cx="76" cy="30" r="4.5" fill="#00F8FF" />
      </Svg>

      {showText && (
        <View style={[styles.textWrapper, layout === 'column' ? styles.textColumn : styles.textRow]}>
          <Text style={[styles.eventText, { fontSize }]}>Event</Text>
          <Text style={[styles.hubText, { fontSize }]}>Hub</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  column: {
    flexDirection: 'column',
  },
  textWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textRow: {
    marginLeft: 12,
  },
  textColumn: {
    marginTop: 10,
  },
  eventText: {
    fontWeight: '800',
    color: '#120D26',
    letterSpacing: -0.5,
  },
  hubText: {
    fontWeight: '800',
    color: '#5669FF',
    letterSpacing: -0.5,
  },
});
