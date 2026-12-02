import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors } from '../theme';
import AppText from './AppText';
import Mark from './Mark';

export default function SymbolPicker({ onPick, onBack }) {
  return (
    <View style={styles.screen}>
      <AppText style={styles.title}>Pick your side</AppText>
      <AppText style={styles.sub}>X always moves first in the opening round.</AppText>

      <View style={styles.cards}>
        <Pressable
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() => onPick('x')}
          accessibilityRole="button"
        >
          <View style={styles.art}>
            <Mark symbol="x" size={48} />
          </View>
          <AppText style={styles.cardName}>Play as X</AppText>
          <AppText style={styles.cardDesc}>You go first</AppText>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() => onPick('o')}
          accessibilityRole="button"
        >
          <View style={styles.art}>
            <Mark symbol="o" size={48} />
          </View>
          <AppText style={styles.cardName}>Play as O</AppText>
          <AppText style={styles.cardDesc}>The computer goes first</AppText>
        </Pressable>
      </View>

      <Pressable onPress={onBack} style={styles.back} accessibilityRole="button">
        <AppText style={styles.backText}>Back</AppText>
      </Pressable>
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
  art: { height: 56, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  cardName: { fontSize: 19, fontWeight: '700', color: colors.text },
  cardDesc: { fontSize: 15, color: colors.muted, marginTop: 6, textAlign: 'center' },
  back: { marginTop: 20, alignSelf: 'center', paddingVertical: 10, paddingHorizontal: 14 },
  backText: { fontSize: 16, color: colors.muted, textDecorationLine: 'underline' },
});
