import React, { useEffect, useRef, useState } from 'react';
import { BackHandler, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, Outfit_400Regular, Outfit_500Medium, Outfit_600SemiBold, Outfit_700Bold, Outfit_800ExtraBold } from '@expo-google-fonts/outfit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';

import { colors } from './theme';
import AppText from './components/AppText';
import { LogoGrid, SoundIcon } from './components/Icons';
import Mark from './components/Mark';
import ModeSelector from './components/ModeSelector';
import SymbolPicker from './components/SymbolPicker';
import DifficultySelector from './components/DifficultySelector';
import Scoreboard from './components/Scoreboard';
import GameBoard from './components/GameBoard';
import WinnerModal from './components/WinnerModal';
import { evaluateBoard, getMove } from './utils/cpuLogic';

const emptyBoard = () => Array(9).fill('');
const other = (s) => (s === 'x' ? 'o' : 'x');
const NO_RESULT = { winner: '', line: [] };
const CPU_DELAY = 450; // ms, so the computer feels like it is "thinking"
const MODAL_DELAY = 900; // ms, so the winning line is visible before the modal
const SOUND_KEY = 'gridclash-sound';

// Keep the native splash visible until the bundled font is ready.
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded] = useFonts({
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hide();
  }, [fontsLoaded]);

  if (!fontsLoaded) return <LoadingScreen />;

  return (
    <SafeAreaProvider>
      <Game />
    </SafeAreaProvider>
  );
}

function LoadingScreen() {
  return (
    <LinearGradient colors={[colors.bg1, colors.bg2]} style={styles.loading}>
      <LogoGrid />
      <AppText style={[styles.logoText, { marginTop: 14 }]}>Grid Clash</AppText>
    </LinearGradient>
  );
}

function Game() {
  const [screen, setScreen] = useState('menu'); // "menu" | "symbol" | "game"
  const [mode, setMode] = useState('pvp'); // "pvp" | "cpu"
  const [difficulty, setDifficulty] = useState('hard');
  const [playerSymbol, setPlayerSymbol] = useState('x');

  const [board, setBoard] = useState(emptyBoard);
  const [turn, setTurn] = useState('x');
  const [starter, setStarter] = useState('x'); // who opens the current round
  const [result, setResult] = useState(NO_RESULT);
  const [scores, setScores] = useState({ x: 0, o: 0, draw: 0 });
  const [showResult, setShowResult] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const movePlayer = useAudioPlayer(require('./assets/move.mp3'));
  const winPlayer = useAudioPlayer(require('./assets/win.mp3'));
  const drawPlayer = useAudioPlayer(require('./assets/draw.mp3'));

  const cpuSymbol = other(playerSymbol);
  const gameOver = !!result.winner;
  const isCpuTurn = screen === 'game' && mode === 'cpu' && !gameOver && turn === cpuSymbol;

  // ----- sound -----
  useEffect(() => {
    movePlayer.volume = 0.18;
    winPlayer.volume = 0.35;
    drawPlayer.volume = 0.25;
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }, [movePlayer, winPlayer, drawPlayer]);

  useEffect(() => {
    AsyncStorage.getItem(SOUND_KEY)
      .then((value) => {
        if (value === 'off') setSoundOn(false);
      })
      .catch(() => {});
  }, []);

  const playSound = (name) => {
    if (!soundOn) return;
    const player = name === 'move' ? movePlayer : name === 'win' ? winPlayer : drawPlayer;
    try {
      player.seekTo(0);
      player.play();
    } catch (e) {
      /* ignore audio errors */
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    AsyncStorage.setItem(SOUND_KEY, next ? 'on' : 'off').catch(() => {});
  };

  // ----- game actions -----
  const place = (index) => {
    if (gameOver || board[index]) return;

    const next = [...board];
    next[index] = turn;
    const res = evaluateBoard(next);

    setBoard(next);

    if (res.winner) {
      setResult(res);
      setScores((s) => ({ ...s, [res.winner]: s[res.winner] + 1 }));
      playSound(res.winner === 'draw' ? 'draw' : 'win');
    } else {
      playSound('move');
      setTurn(other(turn));
    }
  };

  // Keep a ref to the latest `place` so the CPU timer never uses stale state.
  const placeRef = useRef(place);
  placeRef.current = place;

  const onCellClick = (i) => {
    if (isCpuTurn) return; // ignore taps while the computer is moving
    place(i);
  };

  const startRound = (opener) => {
    setBoard(emptyBoard());
    setResult(NO_RESULT);
    setShowResult(false);
    setStarter(opener);
    setTurn(opener);
  };

  const nextRound = () => startRound(other(starter));

  const startGame = (nextMode, symbol = 'x') => {
    setMode(nextMode);
    setPlayerSymbol(symbol);
    setScores({ x: 0, o: 0, draw: 0 });
    startRound('x');
    setScreen('game');
  };

  const handleChooseMode = (m) => {
    if (m === 'cpu') setScreen('symbol');
    else startGame('pvp');
  };

  const goToMenu = () => {
    setScreen('menu');
    setBoard(emptyBoard());
    setResult(NO_RESULT);
    setShowResult(false);
  };

  const resetScores = () => {
    setScores({ x: 0, o: 0, draw: 0 });
    startRound('x');
  };

  // CPU moves
  useEffect(() => {
    if (!isCpuTurn) return undefined;
    const t = setTimeout(() => {
      const idx = getMove(difficulty, board, cpuSymbol);
      if (idx !== -1) placeRef.current(idx);
    }, CPU_DELAY);
    return () => clearTimeout(t);
  }, [isCpuTurn, board, difficulty, cpuSymbol]);

  // Show the result modal a moment after the game ends
  useEffect(() => {
    if (!gameOver) {
      setShowResult(false);
      return undefined;
    }
    const t = setTimeout(() => setShowResult(true), result.winner === 'draw' ? 350 : MODAL_DELAY);
    return () => clearTimeout(t);
  }, [gameOver, result.winner]);

  // Android hardware back button returns to the menu instead of exiting.
  useEffect(() => {
    if (Platform.OS !== 'android') return undefined;
    const onBack = () => {
      if (screen === 'menu') return false;
      goToMenu();
      return true;
    };
    const subscription = BackHandler.addEventListener('hardwareBackPress', onBack);
    return () => subscription.remove();
  }, [screen]);

  // ----- labels -----
  const labels =
    mode === 'cpu'
      ? { x: playerSymbol === 'x' ? 'You' : 'CPU', o: playerSymbol === 'o' ? 'You' : 'CPU' }
      : { x: 'Player X', o: 'Player O' };

  let status;
  if (gameOver) {
    status = result.winner === 'draw' ? "It's a draw" : `${labels[result.winner]} won the round`;
  } else if (mode === 'cpu') {
    status = isCpuTurn ? 'CPU is thinking...' : 'Your turn';
  } else {
    status = `${labels[turn]}'s turn`;
  }

  let modalTitle = '';
  let modalSub = '';
  if (result.winner === 'draw') {
    modalTitle = "It's a draw";
    modalSub = 'Evenly matched. Go again?';
  } else if (result.winner) {
    if (mode === 'cpu') {
      const youWon = result.winner === playerSymbol;
      modalTitle = youWon ? 'You win!' : 'CPU wins';
      modalSub = youWon ? 'Nicely played.' : `Difficulty: ${difficulty}. Try again?`;
    } else {
      modalTitle = `Player ${result.winner.toUpperCase()} wins!`;
      modalSub = 'Take a bow. Ready for another round?';
    }
  }

  return (
    <LinearGradient colors={[colors.bg1, colors.bg2]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.app}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.topbar}>
          <View style={styles.logo}>
            <LogoGrid />
            <AppText style={styles.logoText}>Grid Clash</AppText>
          </View>
          <Pressable
            style={styles.iconBtn}
            onPress={toggleSound}
            accessibilityRole="button"
            accessibilityLabel={soundOn ? 'Mute sound' : 'Unmute sound'}
          >
            <SoundIcon on={soundOn} />
          </Pressable>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.stage}
          showsVerticalScrollIndicator={false}
        >
          {screen === 'menu' && <ModeSelector onChooseMode={handleChooseMode} />}

          {screen === 'symbol' && (
            <SymbolPicker onPick={(s) => startGame('cpu', s)} onBack={goToMenu} />
          )}

          {screen === 'game' && (
            <View style={styles.game}>
              <View style={styles.modeRow}>
                <View style={styles.modePill}>
                  <AppText style={styles.pillText}>
                    {mode === 'cpu' ? 'Player vs CPU' : 'Player vs Player'}
                  </AppText>
                </View>
                {mode === 'cpu' && (
                  <DifficultySelector difficulty={difficulty} setDifficulty={setDifficulty} />
                )}
              </View>

              <Scoreboard scores={scores} turn={turn} gameOver={gameOver} labels={labels} />

              <View style={styles.status}>
                {!gameOver && <Mark symbol={turn} size={22} />}
                <AppText style={[styles.statusText, isCpuTurn && styles.thinking]}>{status}</AppText>
              </View>

              <GameBoard
                board={board}
                onCellClick={onCellClick}
                winLine={result.line}
                locked={gameOver || isCpuTurn}
              />

              <View style={styles.controls}>
                <Pressable
                  style={({ pressed }) => [styles.btn, styles.primary, pressed && styles.pressed]}
                  onPress={gameOver ? nextRound : () => startRound(starter)}
                  accessibilityRole="button"
                >
                  <AppText style={[styles.btnText, styles.primaryText]}>
                    {gameOver ? 'Next round' : 'Restart round'}
                  </AppText>
                </Pressable>
                <Pressable
                  style={({ pressed }) => [styles.btn, styles.ghost, pressed && styles.pressed]}
                  onPress={resetScores}
                  accessibilityRole="button"
                >
                  <AppText style={[styles.btnText, styles.ghostText]}>Reset scores</AppText>
                </Pressable>
                <Pressable
                  style={({ pressed }) => [styles.btn, styles.ghost, pressed && styles.pressed]}
                  onPress={goToMenu}
                  accessibilityRole="button"
                >
                  <AppText style={[styles.btnText, styles.ghostText]}>Menu</AppText>
                </Pressable>
              </View>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>

      <WinnerModal
        winner={screen === 'game' && showResult ? result.winner : ''}
        title={modalTitle}
        subtitle={modalSub}
        onPlayAgain={nextRound}
        onMenu={goToMenu}
        onClose={() => setShowResult(false)}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  safe: { flex: 1, paddingHorizontal: 16, paddingTop: 20, paddingBottom: 24 },
  topbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logoText: { fontSize: 26, fontWeight: '800', color: colors.text, letterSpacing: -0.5 },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1 },
  stage: { flexGrow: 1, justifyContent: 'center', paddingVertical: 12 },
  game: { gap: 16 },
  modeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 },
  modePill: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pillText: { fontSize: 14, fontWeight: '600', color: colors.muted },
  status: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 28 },
  statusText: { fontSize: 17, fontWeight: '600', color: colors.text, textAlign: 'center' },
  thinking: { color: colors.muted },
  controls: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 4 },
  btn: {
    minHeight: 46,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 6,
  },
  ghost: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  btnText: { fontSize: 16, fontWeight: '700' },
  primaryText: { color: colors.darkText },
  ghostText: { color: colors.text },
  pressed: { opacity: 0.75 },
});
