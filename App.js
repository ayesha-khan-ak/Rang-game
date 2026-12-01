import React, { useState, useCallback, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GameProvider, useGame } from './src/context/GameContext';
import { initFirebase } from './src/utils/firebase';
import { seedSampleScores } from './src/utils/storage';
import HomeScreen from './src/screens/HomeScreen';
import RulesScreen from './src/screens/RulesScreen';
import PlayerSetupScreen from './src/screens/PlayerSetupScreen';
import GameScreen from './src/screens/GameScreen';
import RoundResultScreen from './src/screens/RoundResultScreen';
import GameOverScreen from './src/screens/GameOverScreen';
import ScoreHistoryScreen from './src/screens/ScoreHistoryScreen';

function AppContent() {
  const [screen, setScreen] = useState('home');
  const { state, startGame, nextRound, newGameSamePlayers, restartGame } = useGame();

  const handleNavigate = useCallback((target) => {
    setScreen(target);
  }, []);

  const handleStartGame = useCallback(({ mode, names }) => {
    startGame(names, mode);
    setScreen('game');
  }, [startGame]);

  const handleRoundOver = useCallback(() => {
    setScreen('roundResult');
  }, []);

  const handleGameOver = useCallback(() => {
    setScreen('gameOver');
  }, []);

  const handleNextRound = useCallback(() => {
    nextRound();
    setScreen('game');
  }, [nextRound]);

  const handlePlayAgain = useCallback(() => {
    newGameSamePlayers();
    setScreen('game');
  }, [newGameSamePlayers]);

  const handleNewGame = useCallback(() => {
    restartGame();
    setScreen('playerSetup');
  }, [restartGame]);

  const handleHome = useCallback(() => {
    restartGame();
    setScreen('home');
  }, [restartGame]);

  const handleQuit = useCallback(() => {
    restartGame();
    setScreen('home');
  }, [restartGame]);

  switch (screen) {
    case 'home':
      return <HomeScreen onNavigate={handleNavigate} />;

    case 'rules':
      return <RulesScreen onBack={() => setScreen('home')} />;

    case 'playerSetup':
      return (
        <PlayerSetupScreen
          onStartGame={handleStartGame}
          onBack={() => setScreen('home')}
        />
      );

    case 'game':
      return (
        <GameScreen
          onRoundOver={handleRoundOver}
          onGameOver={handleGameOver}
          onRestart={handlePlayAgain}
          onQuit={handleQuit}
        />
      );

    case 'roundResult':
      return (
        <RoundResultScreen
          roundResults={state.roundResults}
          scores={state.scores}
          players={state.players}
          onNextRound={handleNextRound}
        />
      );

    case 'gameOver':
      return (
        <GameOverScreen
          scores={state.scores}
          gameWinner={state.gameWinner}
          players={state.players}
          roundHistory={state.roundHistory}
          onPlayAgain={handlePlayAgain}
          onNewGame={handleNewGame}
          onHome={handleHome}
        />
      );

    case 'history':
      return <ScoreHistoryScreen onBack={() => setScreen('home')} />;

    default:
      return <HomeScreen onNavigate={handleNavigate} />;
  }
}

export default function App() {
  useEffect(() => {
    async function init() {
      initFirebase();
      await seedSampleScores();
    }
    init();
  }, []);

  return (
    <SafeAreaProvider>
      <GameProvider>
        <StatusBar style="light" />
        <AppContent />
      </GameProvider>
    </SafeAreaProvider>
  );
}