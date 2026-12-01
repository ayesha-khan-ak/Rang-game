import React, { useEffect, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity,Platform,  Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { PHASES, SUIT_SYMBOLS, TEAM_NAMES } from '../game/constants';
import ScoreBoard from '../components/ScoreBoard';
import TrickArea from '../components/TrickArea';
import PlayerHand from '../components/PlayerHand';
import PlayerPosition from '../components/PlayerPosition';
import TrumpSelector from '../components/TrumpSelector';
import HandoverScreen from './HandoverScreen';
import Button from '../components/Button';
import EmojiReactions from '../components/EmojiReactions';
import { COLORS, SPACING } from '../styles/theme';

export default function GameScreen({ onRoundOver, onGameOver, onRestart, onQuit }) {
  const {
    state,
    dealNewRound,
    selectTrump,
    confirmAiTrump,
    playCard,
    nextTrick,
    handoverComplete,
    getValidMoves,
    getAiMove,
    getAiTrumpChoice,
  } = useGame();

  const aiTimerRef = useRef(null);
  const hasDealt = useRef(false);

  useEffect(() => {
    if (state.phase === PHASES.DEALING && !hasDealt.current) {
      hasDealt.current = true;
      const timer = setTimeout(() => {
        dealNewRound();
      }, 500);
      return () => clearTimeout(timer);
    }
    if (state.phase !== PHASES.DEALING) {
      hasDealt.current = false;
    }
  }, [state.phase, dealNewRound]);

  useEffect(() => {
    if (state.phase === PHASES.TRUMP_SELECTION && state.trumpSuit && !state.players[state.trumpCallerId].isHuman) {
      const timer = setTimeout(() => {
        confirmAiTrump();
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [state.phase, state.trumpSuit, state.trumpCallerId, state.players, confirmAiTrump]);

  useEffect(() => {
    if (state.phase === PHASES.PLAYING && !state.players[state.currentPlayerIndex].isHuman) {
      aiTimerRef.current = setTimeout(() => {
        const card = getAiMove(state.currentPlayerIndex);
        if (card) {
          playCard(state.currentPlayerIndex, card);
        }
      }, 800);
      return () => {
        if (aiTimerRef.current) clearTimeout(aiTimerRef.current);
      };
    }
  }, [state.phase, state.currentPlayerIndex, state.players, getAiMove, playCard]);

  useEffect(() => {
    if (state.phase === PHASES.TRICK_COMPLETE) {
      const timer = setTimeout(() => {
        nextTrick();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [state.phase, nextTrick]);

  useEffect(() => {
    if (state.phase === PHASES.ROUND_OVER) {
      onRoundOver();
    }
  }, [state.phase, onRoundOver]);

  useEffect(() => {
    if (state.phase === PHASES.GAME_OVER) {
      onGameOver();
    }
  }, [state.phase, onGameOver]);

  const handleCardPress = useCallback((card) => {
    if (state.phase !== PHASES.PLAYING) return;
    const player = state.players[state.currentPlayerIndex];
    if (!player.isHuman) return;

    const validMoves = getValidMoves(state.currentPlayerIndex);
    const isValid = validMoves.some(c => c.id === card.id);
    if (!isValid) return;

    playCard(state.currentPlayerIndex, card);
  }, [state.phase, state.currentPlayerIndex, state.players, getValidMoves, playCard]);

  if (state.phase === PHASES.HANDOVER) {
    const player = state.players[state.currentPlayerIndex];
    return (
      <HandoverScreen
        playerName={player.name}
        teamName={TEAM_NAMES[player.team]}
        onReady={handoverComplete}
      />
    );
  }

  if (state.phase === PHASES.DEALING) {
    return <DealingScreen roundNumber={state.roundNumber} />;
  }

  const currentPlayer = state.players[state.currentPlayerIndex];
  const viewingPlayer = state.activeHumanViewer != null ? state.activeHumanViewer : 0;
  const isMyTurn = state.phase === PHASES.PLAYING &&
    currentPlayer.isHuman &&
    state.currentPlayerIndex === viewingPlayer;

  const showTrumpSelector = state.phase === PHASES.TRUMP_SELECTION &&
    !state.trumpSuit &&
    state.players[state.trumpCallerId].isHuman;

  const showAiTrumpNotice = state.phase === PHASES.TRUMP_SELECTION &&
    state.trumpSuit &&
    !state.players[state.trumpCallerId].isHuman;

  const viewerHand = state.hands[viewingPlayer] || [];
  const validMoves = isMyTurn ? getValidMoves(viewingPlayer) : [];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScoreBoard
          scores={state.scores}
          tricksWon={state.tricksWon}
          trumpSuit={state.trumpSuit}
          roundNumber={state.roundNumber}
          players={state.players}
          trickNumber={state.trickNumber}
        />

        <View style={styles.tableArea}>
          <View style={styles.topPlayer}>
            <PlayerPosition
              player={state.players[2]}
              cardCount={state.hands[2].length}
              isActive={state.currentPlayerIndex === 2}
              position="top"
            />
          </View>

          <View style={styles.middleRow}>
            <View style={styles.sidePlayer}>
              <PlayerPosition
                player={state.players[3]}
                cardCount={state.hands[3].length}
                isActive={state.currentPlayerIndex === 3}
                position="left"
              />
            </View>

            <View style={styles.centerArea}>
              {showTrumpSelector ? (
                <TrumpSelector
                  onSelect={selectTrump}
                  playerName={state.players[state.trumpCallerId].name}
                />
              ) : showAiTrumpNotice ? (
                <View style={styles.aiTrumpNotice}>
                  <Text style={styles.aiTrumpText}>
                    {state.players[state.trumpCallerId].name} selected
                  </Text>
                  <Text style={styles.aiTrumpSuit}>
                    {SUIT_SYMBOLS[state.trumpSuit]} {capitalize(state.trumpSuit)}
                  </Text>
                  <Text style={styles.aiTrumpLabel}>as Rang (Trump)</Text>
                </View>
              ) : (
                <TrickArea
                  currentTrick={state.currentTrick}
                  players={state.players}
                />
              )}
            </View>

            <View style={styles.sidePlayer}>
              <PlayerPosition
                player={state.players[1]}
                cardCount={state.hands[1].length}
                isActive={state.currentPlayerIndex === 1}
                position="right"
              />
            </View>
          </View>

          <View style={styles.bottomPlayer}>
            <PlayerPosition
              player={state.players[viewingPlayer]}
              cardCount={0}
              isActive={state.currentPlayerIndex === viewingPlayer}
              position="top"
            />
          </View>
        </View>

        <View style={styles.statusBar}>
          {state.phase === PHASES.TRICK_COMPLETE && state.lastTrickWinner != null && (
            <Text style={styles.statusText}>
              {state.players[state.lastTrickWinner].name} won the trick!
            </Text>
          )}
          {isMyTurn && (
            <Text style={styles.statusText}>
              Your turn, {currentPlayer.name}! Tap a highlighted card to play.
            </Text>
          )}
          {state.phase === PHASES.PLAYING && !currentPlayer.isHuman && (
            <Text style={styles.statusText}>
              {currentPlayer.name} is thinking...
            </Text>
          )}
        </View>

        <View style={styles.handArea}>
          <PlayerHand
            cards={viewerHand}
            validCards={validMoves}
            onCardPress={handleCardPress}
            isActive={isMyTurn}
          />
        </View>

        <EmojiReactions />

        <View style={styles.bottomBar}>
          <Text style={styles.viewingLabel}>
            Viewing: {state.players[viewingPlayer].name}
          </Text>
          <View style={styles.bottomButtons}>
                       <TouchableOpacity
              style={styles.restartBtn}
              onPress={() => {
                if (Platform.OS === 'web') {
                  if (window.confirm('Are you sure you want to restart? Current progress will be lost.')) {
                    onRestart();
                  }
                } else {
                  Alert.alert(
                    'Restart Game',
                    'Are you sure you want to restart? Current progress will be lost.',
                    [
                      { text: 'Cancel', style: 'cancel' },
                      { text: 'Restart', style: 'destructive', onPress: onRestart },
                    ]
                  );
                }
              }}
            >
              <Text style={styles.restartBtnText}>Restart</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quitBtn}
              onPress={onQuit}
            >
              <Text style={styles.quitBtnText}>Quit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

function DealingScreen({ roundNumber }) {
  const spinAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.loop(
        Animated.timing(spinAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.loadingContainer}>
        <Animated.Text style={[styles.dealingIcon, { transform: [{ rotate: spin }, { scale: scaleAnim }] }]}>
          🃏
        </Animated.Text>
        <Text style={styles.loadingText}>Dealing cards...</Text>
        <Text style={styles.loadingSubtext}>Round {roundNumber}</Text>
      </View>
    </SafeAreaView>
  );
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dealingIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 22,
    color: COLORS.textGold,
    fontWeight: '600',
  },
  loadingSubtext: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 8,
  },
  tableArea: {
    flex: 1,
    paddingHorizontal: 8,
  },
  topPlayer: {
    alignItems: 'center',
    paddingTop: 4,
  },
  middleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sidePlayer: {
    width: 90,
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  centerArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.tableFelt,
    borderRadius: 20,
    marginHorizontal: 4,
    padding: 8,
    minHeight: 160,
    borderWidth: 2,
    borderColor: COLORS.tableGreen,
  },
  bottomPlayer: {
    alignItems: 'center',
    paddingBottom: 2,
  },
  statusBar: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    minHeight: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusText: {
    color: COLORS.textGold,
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  handArea: {
    backgroundColor: COLORS.darkPanel,
    borderTopWidth: 1,
    borderTopColor: COLORS.panelBorder,
    paddingVertical: 6,
    minHeight: 90,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    backgroundColor: COLORS.darkPanel,
  },
  viewingLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  bottomButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  restartBtn: {
    backgroundColor: COLORS.darkPanel,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  restartBtnText: {
    color: COLORS.textGold,
    fontSize: 12,
    fontWeight: '600',
  },
  quitBtn: {
    backgroundColor: COLORS.darkPanel,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  quitBtnText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  aiTrumpNotice: {
    alignItems: 'center',
  },
  aiTrumpText: {
    color: COLORS.textWhite,
    fontSize: 14,
  },
  aiTrumpSuit: {
    color: COLORS.textGold,
    fontSize: 36,
    fontWeight: '700',
    marginVertical: 4,
  },
  aiTrumpLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
});
