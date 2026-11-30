import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { COLORS, SPACING, SHADOWS } from '../styles/theme';
import { TEAM_NAMES } from '../game/constants';

export default function RoundResultScreen({ roundResults, scores, players, onNextRound }) {
  if (!roundResults) return null;

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const winnerTeamName = TEAM_NAMES[roundResults.winner];
  const winnerColor = roundResults.winner === 'A' ? COLORS.teamA : COLORS.teamB;
  const teamAPlayers = players.filter(p => p.team === 'A').map(p => p.name).join(' & ');
  const teamBPlayers = players.filter(p => p.team === 'B').map(p => p.name).join(' & ');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.title}>Round {roundResults.roundNumber} Complete</Text>

        <Animated.View style={[styles.winnerCard, SHADOWS.panel, { borderColor: winnerColor, transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.trophy}>🏆</Text>
          <Text style={[styles.winnerText, { color: winnerColor }]}>
            {winnerTeamName} Wins!
          </Text>
          {roundResults.isCourt && (
            <View style={styles.courtBadge}>
              <Text style={styles.courtText}>👑 COURT! (+{roundResults.points} pts)</Text>
            </View>
          )}
          {!roundResults.isCourt && (
            <Text style={styles.pointsText}>+{roundResults.points} point</Text>
          )}
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnim, width: '100%', alignItems: 'center' }}>
          <View style={[styles.statsCard, SHADOWS.panel]}>
            <Text style={styles.statsTitle}>Tricks Won</Text>
            <View style={styles.tricksRow}>
              <View style={styles.tricksSide}>
                <Text style={[styles.tricksCount, { color: COLORS.teamA }]}>
                  {roundResults.tricksA}
                </Text>
                <Text style={styles.tricksLabel}>Team A</Text>
              </View>
              <Text style={styles.tricksDivider}>-</Text>
              <View style={styles.tricksSide}>
                <Text style={[styles.tricksCount, { color: COLORS.teamB }]}>
                  {roundResults.tricksB}
                </Text>
                <Text style={styles.tricksLabel}>Team B</Text>
              </View>
            </View>
          </View>

          <View style={[styles.scoreCard, SHADOWS.panel]}>
            <Text style={styles.scoreTitle}>Match Score</Text>
            <View style={styles.scoreRow}>
              <View style={styles.scoreSide}>
                <Text style={styles.teamPlayers}>{teamAPlayers}</Text>
                <Text style={[styles.matchScore, { color: COLORS.teamA }]}>{scores.A}</Text>
              </View>
              <Text style={styles.scoreDivider}>-</Text>
              <View style={styles.scoreSide}>
                <Text style={styles.teamPlayers}>{teamBPlayers}</Text>
                <Text style={[styles.matchScore, { color: COLORS.teamB }]}>{scores.B}</Text>
              </View>
            </View>
            <Text style={styles.targetText}>First to 2 wins the match</Text>
          </View>

          <Button title="Next Round" onPress={onNextRound} />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textGold,
    marginBottom: SPACING.lg,
  },
  winnerCard: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 16,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 2,
    marginBottom: SPACING.md,
    minWidth: 220,
  },
  trophy: {
    fontSize: 40,
    marginBottom: 8,
  },
  winnerText: {
    fontSize: 22,
    fontWeight: '700',
  },
  courtBadge: {
    backgroundColor: COLORS.gold,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  courtText: {
    color: COLORS.darkPanel,
    fontWeight: '700',
    fontSize: 14,
  },
  pointsText: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 4,
  },
  statsCard: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 12,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
    marginBottom: SPACING.md,
    minWidth: 220,
  },
  statsTitle: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 8,
  },
  tricksRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tricksSide: {
    alignItems: 'center',
    minWidth: 60,
  },
  tricksCount: {
    fontSize: 28,
    fontWeight: '700',
  },
  tricksLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  tricksDivider: {
    color: COLORS.textMuted,
    fontSize: 24,
    marginHorizontal: 16,
  },
  scoreCard: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 12,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
    marginBottom: SPACING.lg,
    minWidth: 220,
  },
  scoreTitle: {
    color: COLORS.textGold,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreSide: {
    alignItems: 'center',
    minWidth: 80,
  },
  teamPlayers: {
    color: COLORS.textMuted,
    fontSize: 10,
    textAlign: 'center',
  },
  matchScore: {
    fontSize: 32,
    fontWeight: '700',
  },
  scoreDivider: {
    color: COLORS.textMuted,
    fontSize: 28,
    marginHorizontal: 12,
  },
  targetText: {
    color: COLORS.textMuted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 6,
  },
});
