import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { BackHandler, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Background } from '@/components/Background';
import { GameHeader } from '@/components/GameHeader';
import { HomeScreen } from '@/components/HomeScreen';
import { Instructions } from '@/components/Instructions';
import { MemoryGrid } from '@/components/MemoryGrid';
import { AnalysisOverlay, CountdownOverlay, GameOverOverlay, LevelOverlay } from '@/components/Overlays';

import { useAudio } from '@/hooks/useAudio';
import { useGameEngine } from '@/hooks/useGameEngine';
import { usePersistence } from '@/hooks/usePersistence';

type AppState = 'HOME' | 'PLAYING' | 'INSTRUCTIONS';

export default function App() {
  const [appState, setAppState] = useState<AppState>('HOME');

  const {
    level,
    phase,
    gridSize,
    pattern,
    selections,
    lives,
    score,
    highScore,
    countdown,
    selectTile,
    startLevel,
    resetGame,
    setHighScore,
    setLevel,
    setScore,
    setLives,
  } = useGameEngine();

  const { isLoaded, loadData, saveData, clearData } = usePersistence();
  const { isMuted, toggleMute, startMusic, stopMusic } = useAudio();

  // Initial load
  useEffect(() => {
    const init = async () => {
      const data = await loadData();
      // Level persistence is tricky if we want to start fresh but keep high score
      // For now, let's just use high score
      setHighScore(data.highScore);
      if (data.level > 1) {
        setLevel(data.level);
      }
    };
    init();
  }, [loadData]);

  // Handle music playing state
  useEffect(() => {
    if (appState === 'PLAYING') {
      startMusic();
    } else {
      stopMusic();
    }
  }, [appState, startMusic, stopMusic]);

  // Handle hardware back button on Android
  useEffect(() => {
    const onBackPress = () => {
      if (appState !== 'HOME') {
        setAppState('HOME');
        return true;
      }
      return false;
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => {
      try {
        if (subscription && typeof subscription.remove === 'function') {
          subscription.remove();
        } else if ((BackHandler as any).removeEventListener) {
          (BackHandler as any).removeEventListener('hardwareBackPress', onBackPress);
        }
      } catch (e) {
        console.warn('BackHandler cleanup failed', e);
      }
    };
  }, [appState]);

  // Persist high score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
  }, [score, highScore]);

  // Persist game data whenever they change
  useEffect(() => {
    if (isLoaded) {
      saveData(level, highScore);
    }
  }, [level, highScore, isLoaded, saveData]);

  const handlePlay = () => {
    setAppState('PLAYING');
    // Start current level instead of reset
    startLevel();
  };

  const handleGameOver = () => {
    setAppState('HOME');
  };

  const handleResetProgress = async () => {
    await clearData();
    setHighScore(0);
    setLevel(1);
    setScore(0);
    setLives(3);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <StatusBar barStyle="light-content" />
        <Stack.Screen options={{ headerShown: false }} />

        <Background />

        {appState === 'HOME' && (
          <HomeScreen
            onPlay={handlePlay}
            onHowToPlay={() => setAppState('INSTRUCTIONS')}
            onResetProgress={handleResetProgress}
          />
        )}

        {appState === 'INSTRUCTIONS' && (
          <Instructions onBack={() => setAppState('HOME')} />
        )}

        {appState === 'PLAYING' && (
          <>
            <GameHeader
              level={level}
              score={score}
              lives={lives}
              isMuted={isMuted}
              onToggleMute={toggleMute}
            />

            <View style={styles.gameArea}>
              <MemoryGrid
                gridSize={gridSize}
                pattern={pattern}
                selections={selections}
                phase={phase}
                onTilePress={selectTile}
              />
            </View>

            {phase === 'MEMORIZING' && <CountdownOverlay countdown={countdown} />}
            {phase === 'TRANSITIONING' && <LevelOverlay level={level} />}
            {phase === 'ANALYZING' && <AnalysisOverlay level={level} countdown={countdown} />}
            {phase === 'GAME_OVER' && <GameOverOverlay score={score} onReset={handleGameOver} />}
          </>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  gameArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
