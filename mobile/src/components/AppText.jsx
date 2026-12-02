import React from 'react';
import { Text } from 'react-native';

import { fontFamily } from '../theme';

// Small wrapper so every label uses the same bundled font as the web app.
export default function AppText({ style, ...props }) {
  return <Text {...props} style={[style, { fontFamily }]} />;
}
