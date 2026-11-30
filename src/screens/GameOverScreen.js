import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { COLORS, SPACING, SHADOWS } from '../styles/theme';
import { TEAM_NAMES } from '../game/constants';
import { saveGameResult } from '../utils/storage';

export default function GameOverScreen({
  scores,
  gameWinner,
  players,
  roundHistory,
  onPlayAgain,
  onNewGame,
  onHome,
}) {
  const winnerColor = gameWinner === 'A' ? COLORS.teamA : COLORS.teamB;
  const teamAPlayers = players.filter(p => p.team === 'A').map(p => p.name);
  const teamBPlayers = players.filter(p => p.team === 'B').map(p => p.name);

  const bounceAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    saveGameResult({
      teamAPlayers,
      teamBPlayers,
      scoreA: scores.A,
      scoreB: scores.B,
      winner: gameWinner,
      rounds: roundHistory.length,
    });

    Animated.sequence([
      Animated.spring(bounceAnim, {
        toValue: 1,
        friction: 4,
        tension: 30,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Animated.Text style={[styles.crown, {
          transform: [{
            scale: bounceAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 1],
            }),
          }],
        }]}>
          👑
        </Animated.Text>
        <Animated.Text style={[styles.title, {
          opacity: bounceAnim,
          transform: [{ translateY: bounceAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [20, 0],
          })}],
        }]}>
          Match Over!
        </Animated.Text>
        <Animated.Text style={[styles.winnerText, { color: winnerColor, opacity: bounceAnim }]}>
          {TEAM_NAMES[gameWinner]} Wins the Match!
        </Animated.Text>

        <Animated.View style={[{ opacity: fadeAnim, width: '100%', alignItems: 'center' }]}>
          <View style={[styles.finalScore, SHADOWS.panel, { borderColor: winnerColor }]}>
            <View style={styles.scoreRow}>
              <View style={styles.scoreSide}>
                <Text style={styles.teamLabel}>Team A</Text>
                <Text style={styles.playerNames}>{teamAPlayers.join('\n')}</Text>
                <Text style={[styles.score, { color: COLORS.teamA }]}>{scores.A}</Text>
              </View>
              <View style={styles.vsDivider}>
                <Text style={styles.vsText}>VS</Text>
              </View>
              <View style={styles.scoreSide}>
                <Text style={styles.teamLabel}>Team B</Text>
                <Text style={styles.playerNames}>{teamBPlayers.join('\n')}</Text>
                <Text style={[styles.score, { color: COLORS.teamB }]}>{scores.B}</Text>
              </View>
            </View>
          </View>

          {roundHistory.length > 0 && (
            <View style={[styles.historyCard, SHADOWS.panel]}>
              <Text style={styles.historyTitle}>Round History</Text>
              {roundHistory.map((round, i) => (
                <View key={i} style={styles.historyRow}>
                  <Text style={styles.historyRound}>R{round.roundNumber}</Text>
                  <Text style={styles.historyScore}>
                    {round.tricksA} - {round.tricksB}
                  </Text>
                  <Text style={[
                    styles.historyWinner,
                    { color: round.winner === 'A' ? COLORS.teamA : COLORS.teamB }
                  ]}>
                    {TEAM_NAMES[round.winner]} +{round.points}
                    {round.isCourt ? ' 👑' : ''}
                  </Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.buttons}>
            <Button title="Play Again (Same Players)" onPress={onPlayAgain} />
            <Button title="New Game" onPress={onNewGame} variant="secondary" />
            <Button title="Home" onPress={onHome} variant="secondary" />
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    alignItems: 'center',
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  crown: {
    fontSize: 56,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.textGold,
    marginBottom: 4,
  },
  winnerText: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: SPACING.lg,
  },
  finalScore: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 16,
    padding: SPACING.lg,
    borderWidth: 2,
    marginBottom: SPACING.md,
    width: '100%',
    maxWidth: 320,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  scoreSide: {
    alignItems: 'center',
    flex: 1,
  },
  teamLabel: {
    color: COLORS.textGold,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  playerNames: {
    color: COLORS.textMuted,
    fontSize: 11,
    textAlign: 'center',
    marginBottom: 6,
  },
  score: {
    fontSize: 42,
    fontWeight: '800',
  },
  vsDivider: {
    paddingHorizontal: 10,
  },
  vsText: {
    color: COLORS.textMuted,
    fontSize: 16,
    fontWeight: '700',
  },
  historyCard: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 12,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
    marginBottom: SPACING.lg,
    width: '100%',
    maxWidth: 320,
  },
  historyTitle: {
    color: COLORS.textGold,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.panelBorder,
  },
  historyRound: {
    color: COLORS.textMuted,
    fontSize: 12,
    width: 30,
  },
  historyScore: {
    color: COLORS.textWhite,
    fontSize: 14,
    fontWeight: '600',
  },
  historyWinner: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'right',
    minWidth: 90,
  },
  buttons: {
    gap: 10,
    alignItems: 'center',
  },
});
