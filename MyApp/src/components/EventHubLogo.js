import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export default function EventHubLogo({ size = 'medium', showText = true, layout = 'column' }) {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  const iconWidth = isLarge ? 76 : isSmall ? 34 : 56;
  const iconHeight = Math.round(iconWidth * (58.18 / 55.55));
  const fontSize = isLarge ? 36 : isSmall ? 20 : 32;

  return (
    <View style={[styles.container, layout === 'column' ? styles.column : styles.row]}>
      <Svg width={iconWidth} height={iconHeight} viewBox="0 0 100 104">
        {/* Outer stylized royal-blue 'C' / 'e' arc (Figma Vector 1) */}
        <Path
          d="M 76 26 A 37 37 0 1 0 83 68"
          fill="none"
          stroke="#5669FF"
          strokeWidth="18"
          strokeLinecap="round"
        />

        {/* Inner cyan diagonal rounded bar (Figma Vector 2) */}
        <Path
          d="M 45 57 L 80 37"
          fill="none"
          stroke="#00F8FF"
          strokeWidth="17"
          strokeLinecap="round"
        />
      </Svg>

      {showText && (
        <View style={[styles.textWrapper, layout === 'column' ? styles.textColumn : styles.textRow]}>
          <Text style={[styles.brandText, { fontSize }]}>EventHub</Text>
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
  brandText: {
    fontWeight: '700',
    color: '#37364A',
    letterSpacing: -0.5,
  },
});
