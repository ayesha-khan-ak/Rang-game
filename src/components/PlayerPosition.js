import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CardBack } from './Card';
import { COLORS, SHADOWS } from '../styles/theme';

export default function PlayerPosition({ player, cardCount, isActive, position }) {
  const teamColor = player.team === 'A' ? COLORS.teamA : COLORS.teamB;

  return (
    <View style={[styles.container, positionStyles[position]]}>
      <View style={[styles.nameTag, isActive && styles.activeTag, { borderColor: teamColor }]}>
        <View style={[styles.teamDot, { backgroundColor: teamColor }]} />
        <Text style={[styles.name, isActive && styles.activeName]} numberOfLines={1}>
          {player.name}
        </Text>
        {player.isHuman && <Text style={styles.humanBadge}>P</Text>}
      </View>
      <View style={styles.cardRow}>
        {Array.from({ length: Math.min(cardCount, 4) }).map((_, i) => (
          <View key={i} style={[styles.miniCard, { marginLeft: i > 0 ? -14 : 0 }]}>
            <CardBack small />
          </View>
        ))}
        {cardCount > 4 && (
          <Text style={styles.moreCards}>+{cardCount - 4}</Text>
        )}
      </View>
    </View>
  );
}

const positionStyles = {
  top: { alignItems: 'center' },
  left: { alignItems: 'center' },
  right: { alignItems: 'center' },
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  nameTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkPanel,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
    marginBottom: 4,
    maxWidth: 88,
  },
  activeTag: {
    backgroundColor: '#1a1a3a',
    borderWidth: 2,
  },
  teamDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  name: {
    color: COLORS.textWhite,
    fontSize: 11,
    fontWeight: '500',
    maxWidth: 60,
    flexShrink: 1,
  },
  activeName: {
    color: COLORS.textGold,
    fontWeight: '700',
  },
  humanBadge: {
    color: COLORS.gold,
    fontSize: 8,
    fontWeight: '700',
    marginLeft: 3,
    backgroundColor: COLORS.panelBorder,
    paddingHorizontal: 3,
    paddingVertical: 1,
    borderRadius: 3,
    overflow: 'hidden',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniCard: {
    transform: [{ scale: 0.55 }],
  },
  moreCards: {
    color: COLORS.textMuted,
    fontSize: 10,
    marginLeft: 2,
  },
});
