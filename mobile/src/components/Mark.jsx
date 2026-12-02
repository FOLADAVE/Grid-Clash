import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '../theme';

// SVG marks (like the web version) stay crisp at any size. The scale/fade-in
// replaces the web app's "draw" animation on native.
export default function Mark({ symbol, size = 34, animated = false, style }) {
  const scale = useRef(new Animated.Value(animated ? 0.55 : 1)).current;
  const opacity = useRef(new Animated.Value(animated ? 0 : 1)).current;

  useEffect(() => {
    if (!animated) return undefined;
    const animation = Animated.parallel([
      Animated.timing(scale, { toValue: 1, duration: 240, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [animated, scale, opacity]);

  const stroke = symbol === 'x' ? colors.x : colors.o;

  const shape =
    symbol === 'x' ? (
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Path d="M26 26 L74 74" stroke={stroke} strokeWidth={11} strokeLinecap="round" fill="none" />
        <Path d="M74 26 L26 74" stroke={stroke} strokeWidth={11} strokeLinecap="round" fill="none" />
      </Svg>
    ) : (
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Circle cx={50} cy={50} r={25} stroke={stroke} strokeWidth={11} fill="none" />
      </Svg>
    );

  return (
    <Animated.View style={[{ opacity, transform: [{ scale }] }, style]}>{shape}</Animated.View>
  );
}
