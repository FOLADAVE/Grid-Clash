import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors } from '../theme';
import AppText from './AppText';

const LEVELS = [
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
];

export default function DifficultySelector({ difficulty, setDifficulty }) {
  return (
    <View style={styles.segmented} accessibilityRole="radiogroup">
      {LEVELS.map(({ id, label }) => {
        const active = difficulty === id;
        return (
          <Pressable
            key={id}
            style={[styles.segment, active && styles.active]}
            onPress={() => setDifficulty(id)}
            accessibilityRole="radio"
            accessibilityState={{ selected: active }}
          >
            <AppText style={[styles.label, active && styles.activeLabel]}>{label}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  segmented: {
    flexDirection: 'row',
    padding: 4,
    gap: 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  segment: { minWidth: 64, paddingVertical: 7, paddingHorizontal: 12, borderRadius: 9 },
  active: { backgroundColor: colors.accent },
  label: { fontSize: 14, fontWeight: '600', color: colors.muted, textAlign: 'center' },
  activeLabel: { color: colors.darkText },
});
