import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors } from '../theme';
import AppText from './AppText';
import Mark from './Mark';

export default function WinnerModal({ winner, title, subtitle, onPlayAgain, onMenu, onClose }) {
  const isDraw = winner === 'draw';
  const badgeColor = isDraw ? colors.border : winner === 'x' ? colors.x : colors.o;

  return (
    <Modal
      visible={!!winner}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Close result" />
        <View style={styles.card}>
          <LinearGradient
            colors={[colors.card1, colors.card2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardInner}
          >
            <View style={[styles.badge, { borderColor: badgeColor }]}>
              {isDraw ? (
                <View style={styles.drawPair}>
                  <Mark symbol="x" size={34} />
                  <Mark symbol="o" size={34} />
                </View>
              ) : (
                <Mark symbol={winner} size={64} />
              )}
            </View>

            <AppText style={styles.title}>{title}</AppText>
            <AppText style={styles.sub}>{subtitle}</AppText>

            <Pressable style={({ pressed }) => [styles.button, styles.primary, pressed && styles.pressed]} onPress={onPlayAgain}>
              <AppText style={styles.primaryText}>Play again</AppText>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.button, styles.ghost, pressed && styles.pressed]} onPress={onMenu}>
              <AppText style={styles.ghostText}>Main menu</AppText>
            </Pressable>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(1, 5, 30, 0.72)',
  },
  card: { width: '100%', maxWidth: 380, borderRadius: 24, overflow: 'hidden' },
  cardInner: { paddingTop: 30, paddingBottom: 26, paddingHorizontal: 26, alignItems: 'stretch' },
  badge: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 2,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 16,
  },
  drawPair: { flexDirection: 'row', gap: 4 },
  title: { fontSize: 28, fontWeight: '800', color: colors.text, textAlign: 'center' },
  sub: { fontSize: 16, color: colors.muted, textAlign: 'center', marginTop: 8, marginBottom: 22 },
  button: { minHeight: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  primary: { backgroundColor: colors.accent, shadowColor: colors.accent, shadowOpacity: 0.3, shadowRadius: 12, elevation: 5 },
  ghost: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  primaryText: { fontSize: 16, fontWeight: '700', color: colors.darkText },
  ghostText: { fontSize: 16, fontWeight: '700', color: colors.text },
  pressed: { opacity: 0.75 },
});
