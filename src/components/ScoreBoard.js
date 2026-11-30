import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SUIT_SYMBOLS } from '../game/constants';
import { COLORS, SPACING, SHADOWS } from '../styles/theme';

export default function ScoreBoard({ scores, tricksWon, trumpSuit, roundNumber, players, trickNumber }) {
  return (
    <View style={[styles.container, SHADOWS.panel]}>
      <View style={styles.row}>
        <View style={styles.teamScore}>
          <Text style={styles.teamLabel}>Team A</Text>
          <Text style={[styles.score, { color: COLORS.teamA }]}>{scores.A}</Text>
          <Text style={styles.tricks}>Tricks: {tricksWon.A}</Text>
        </View>

        <View style={styles.center}>
          <Text style={styles.roundLabel}>Round {roundNumber}</Text>
          {trumpSuit && (
            <View style={styles.trumpBadge}>
              <Text style={styles.trumpLabel}>Rang</Text>
              <Text style={[styles.trumpSuit, { color: getTrumpColor(trumpSuit) }]}>
                {SUIT_SYMBOLS[trumpSuit]}
              </Text>
            </View>
          )}
          {trickNumber > 0 && (
            <Text style={styles.trickLabel}>Trick {trickNumber}/13</Text>
          )}
        </View>

        <View style={styles.teamScore}>
          <Text style={styles.teamLabel}>Team B</Text>
          <Text style={[styles.score, { color: COLORS.teamB }]}>{scores.B}</Text>
          <Text style={styles.tricks}>Tricks: {tricksWon.B}</Text>
        </View>
      </View>
    </View>
  );
}

function getTrumpColor(suit) {
  if (suit === 'hearts' || suit === 'diamonds') return COLORS.suitRed;
  return COLORS.textWhite;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: COLORS.gold,
    marginHorizontal: 8,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  teamScore: {
    alignItems: 'center',
    minWidth: 60,
  },
  teamLabel: {
    color: COLORS.textGold,
    fontSize: 12,
    fontWeight: '700',
  },
  score: {
    fontSize: 28,
    fontWeight: '800',
  },
  tricks: {
    color: COLORS.textWhite,
    fontSize: 11,
  },
  center: {
    alignItems: 'center',
  },
  roundLabel: {
    color: COLORS.textGold,
    fontSize: 12,
    fontWeight: '600',
  },
  trumpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.panelBorder,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 2,
  },
  trumpLabel: {
    color: COLORS.textGold,
    fontSize: 10,
    marginRight: 4,
    fontWeight: '600',
  },
  trumpSuit: {
    fontSize: 16,
  },
  trickLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
});