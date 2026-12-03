import React from 'react';
import Svg, { Rect, Path, Circle } from 'react-native-svg';

export default function InviteIllustration({ width = 110, height = 90 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 120 100" fill="none">
      {/* Hand left */}
      <Path
        d="M2 72C15 65 24 55 35 68C42 77 34 85 24 88C15 90 6 82 2 72Z"
        fill="#FDCBB3"
      />
      {/* Hand right reaching out */}
      <Path
        d="M118 70C105 63 96 53 85 66C78 75 86 83 96 86C105 88 114 80 118 70Z"
        fill="#FDCBB3"
      />
      
      {/* Gift Box Base */}
      <Rect
        x="42"
        y="42"
        width="44"
        height="42"
        rx="4"
        fill="#FFD233"
      />

      {/* Gift Box Lid */}
      <Rect
        x="38"
        y="34"
        width="52"
        height="10"
        rx="2"
        fill="#FFC107"
      />

      {/* Vertical Ribbon */}
      <Rect
        x="59"
        y="34"
        width="10"
        height="50"
        fill="#00D9F5"
      />

      {/* Ribbon Bow */}
      <Path
        d="M64 34C58 26 48 26 52 34C56 37 61 35 64 34Z"
        fill="#00F8FF"
      />
      <Path
        d="M64 34C70 26 80 26 76 34C72 37 67 35 64 34Z"
        fill="#00C4DF"
      />
      <Circle cx="64" cy="34" r="3" fill="#00AEC7" />

      {/* Confetti particles */}
      <Circle cx="30" cy="22" r="3" fill="#FF5678" />
      <Circle cx="44" cy="14" r="2.5" fill="#5669FF" />
      <Circle cx="86" cy="18" r="3" fill="#00F8FF" />
      <Circle cx="98" cy="28" r="2" fill="#FFD233" />
      <Circle cx="24" cy="38" r="2" fill="#29D697" />
      <Circle cx="95" cy="46" r="2.5" fill="#FF5678" />

      {/* Sparkles / Crosses */}
      <Path
        d="M34 10L36 14M34 14L36 10"
        stroke="#5669FF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <Path
        d="M80 8L82 12M80 12L82 8"
        stroke="#FF9800"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Svg>
  );
}
