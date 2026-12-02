import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors } from '../theme';
import AppText from './AppText';
import { CpuIcon } from './Icons';
import Mark from './Mark';

export default function ModeSelector({ onChooseMode }) {
  return (
    <View style={styles.screen}>
      <AppText style={styles.title}>Choose your game</AppText>
      <AppText style={styles.sub}>Challenge a friend, or take on the computer.</AppText>

      <View style={styles.cards}>
        <Pressable
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() => onChooseMode('pvp')}
          accessibilityRole="button"
        >
          <View style={styles.art}>
            <Mark symbol="x" size={48} />
            <Mark symbol="o" size={48} />
          </View>
          <AppText style={styles.cardName}>Player vs Player</AppText>
          <AppText style={styles.cardDesc}>Pass and play on the same screen</AppText>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() => onChooseMode('cpu')}
          accessibilityRole="button"
        >
          <View style={styles.art}>
            <CpuIcon />
          </View>
          <AppText style={styles.cardName}>Player vs Computer</AppText>
          <AppText style={styles.cardDesc}>Easy, medium, or unbeatable</AppText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { alignItems: 'stretch' },
  title: { fontSize: 32, fontWeight: '700', color: colors.text, textAlign: 'center', letterSpacing: -0.5 },
  sub: { fontSize: 16, color: colors.muted, textAlign: 'center', marginTop: 8, marginBottom: 28 },
  cards: { gap: 14 },
  card: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  cardPressed: { backgroundColor: colors.surface2, transform: [{ scale: 0.99 }] },
  art: { height: 56, flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  cardName: { fontSize: 19, fontWeight: '700', color: colors.text },
  cardDesc: { fontSize: 15, color: colors.muted, marginTop: 6, textAlign: 'center' },
});
