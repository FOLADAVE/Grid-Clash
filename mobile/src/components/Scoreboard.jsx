import React from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from '../theme';
import AppText from './AppText';
import Mark from './Mark';

export default function Scoreboard({ scores, turn, gameOver, labels }) {
  const card = (symbol) => {
    const active = !gameOver && turn === symbol;
    return (
      <View
        style={[
          styles.card,
          symbol === 'o' && styles.cardO,
          active && (symbol === 'x' ? styles.activeX : styles.activeO),
        ]}
      >
        <Mark symbol={symbol} size={30} />
        <View style={[styles.meta, symbol === 'o' && styles.metaO]}>
          <AppText style={[styles.label, symbol === 'o' && styles.textRight]}>{labels[symbol]}</AppText>
          <AppText style={[styles.value, symbol === 'o' && styles.textRight]}>{scores[symbol]}</AppText>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.scoreboard}>
      {card('x')}
      <View style={[styles.card, styles.draw]}>
        <View style={styles.metaCenter}>
          <AppText style={styles.label}>Draws</AppText>
          <AppText style={styles.value}>{scores.draw}</AppText>
        </View>
      </View>
      {card('o')}
    </View>
  );
}

const styles = StyleSheet.create({
  scoreboard: { flexDirection: 'row', gap: 10, alignItems: 'stretch' },
  card: {
    flex: 1,
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  cardO: { flexDirection: 'row-reverse' },
  draw: { flex: 0, minWidth: 80, justifyContent: 'center', paddingHorizontal: 8 },
  meta: { justifyContent: 'center' },
  metaO: { alignItems: 'flex-end' },
  metaCenter: { alignItems: 'center', justifyContent: 'center' },
  textRight: { textAlign: 'right' },
  label: { fontSize: 13, fontWeight: '600', color: colors.muted },
  value: { fontSize: 26, fontWeight: '800', color: colors.text, lineHeight: 30 },
  activeX: {
    borderColor: colors.x,
    backgroundColor: 'rgba(52, 211, 153, 0.1)',
    shadowColor: colors.x,
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 6,
  },
  activeO: {
    borderColor: colors.o,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    shadowColor: colors.o,
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 6,
  },
});
