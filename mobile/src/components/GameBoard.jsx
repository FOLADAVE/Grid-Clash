import React from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { colors } from '../theme';
import Mark from './Mark';

export default function GameBoard({ board, onCellClick, winLine, locked }) {
  const { width } = useWindowDimensions();
  const gap = width < 420 ? 9 : 12;
  const boardWidth = Math.min(width - 32, 440);
  const cellSize = (boardWidth - gap * 2) / 3;
  const markSize = cellSize * 0.58;
  const radius = width < 420 ? 16 : 20;

  const renderCell = (i) => {
    const isWin = winLine.includes(i);
    const dim = winLine.length > 0 && !isWin;
    const row = Math.floor(i / 3) + 1;
    const col = (i % 3) + 1;

    return (
      <Pressable
        key={i}
        style={({ pressed }) => [
          styles.cell,
          { width: cellSize, height: cellSize, borderRadius: radius },
          isWin && styles.win,
          dim && styles.dim,
          pressed && !board[i] && !locked && styles.cellPressed,
        ]}
        onPress={() => onCellClick(i)}
        disabled={!!board[i] || locked}
        android_ripple={{ color: 'rgba(255,255,255,0.08)' }}
        accessibilityLabel={`Row ${row}, column ${col}, ${board[i] ? board[i].toUpperCase() : 'empty'}`}
      >
        {board[i] ? <Mark symbol={board[i]} size={markSize} animated /> : null}
      </Pressable>
    );
  };

  // Three explicit rows avoid flex-wrap rounding that can push a cell onto a
  // fourth line on Android when cell widths are fractional.
  return (
    <View style={[styles.board, { width: boardWidth }]} accessibilityRole="group">
      {[0, 1, 2].map((row) => (
        <View key={row} style={[styles.row, { gap, marginTop: row === 0 ? 0 : gap }]}>
          {[0, 1, 2].map((col) => renderCell(row * 3 + col))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { alignSelf: 'center' },
  row: { flexDirection: 'row' },
  cell: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellPressed: { backgroundColor: colors.surface2, transform: [{ scale: 0.98 }] },
  dim: { opacity: 0.35 },
  win: {
    borderColor: colors.accent,
    backgroundColor: 'rgba(52, 211, 153, 0.12)',
    shadowColor: colors.accent,
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 6,
  },
});
