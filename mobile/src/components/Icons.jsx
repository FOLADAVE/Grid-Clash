import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';

import { colors } from '../theme';

export function SoundIcon({ on, size = 22 }) {
  const common = {
    stroke: colors.text,
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    fill: 'none',
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M4 9v6h4l5 4V5L8 9H4z" {...common} />
      {on ? (
        <>
          <Path d="M16 9.5a4 4 0 0 1 0 5" {...common} />
          <Path d="M18.5 7a7.5 7.5 0 0 1 0 10" {...common} />
        </>
      ) : (
        <>
          <Path d="M16.5 9.5l5 5" {...common} />
          <Path d="M21.5 9.5l-5 5" {...common} />
        </>
      )}
    </Svg>
  );
}

export function CpuIcon({ size = 52 }) {
  const stroke = colors.accent;
  const line = { stroke, strokeWidth: 3.5, strokeLinecap: 'round', fill: 'none' };

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Rect x={12} y={18} width={40} height={32} rx={9} {...line} />
      <Line x1={32} y1={18} x2={32} y2={9} {...line} />
      <Circle cx={32} cy={7} r={2.5} fill={stroke} />
      <Circle cx={24} cy={33} r={3.5} fill={stroke} />
      <Circle cx={40} cy={33} r={3.5} fill={stroke} />
      <Line x1={25} y1={43} x2={39} y2={43} {...line} />
    </Svg>
  );
}

export function LogoGrid() {
  const cells = [
    colors.x, colors.border, colors.o,
    colors.border, colors.x, colors.border,
    colors.o, colors.border, colors.x,
  ];

  return (
    <View style={{ width: 30, gap: 3 }}>
      {[0, 1, 2].map((row) => (
        <View key={row} style={{ flexDirection: 'row', gap: 3 }}>
          {[0, 1, 2].map((col) => (
            <View
              key={col}
              style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: cells[row * 3 + col] }}
            />
          ))}
        </View>
      ))}
    </View>
  );
}
