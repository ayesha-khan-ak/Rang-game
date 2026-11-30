import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Card from './Card';
import { COLORS, SPACING } from '../styles/theme';

function AnimatedCard({ playerId, card, players }) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const pos = getCardPosition(playerId);

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.cardSlot, pos, { transform: [{ scale: scaleAnim }] }]}>
      <Card card={card} small />
      <Text style={styles.playerLabel}>
        {players[playerId].name.substring(0, 8)}
      </Text>
    </Animated.View>
  );
}

export default function TrickArea({ currentTrick, players }) {
  return (
    <View style={styles.container}>
      {currentTrick.map(({ playerId, card }) => (
        <AnimatedCard
          key={card.id}
          playerId={playerId}
          card={card}
          players={players}
        />
      ))}
      {currentTrick.length === 0 && (
        <Text style={styles.emptyText}>Play Area</Text>
      )}
    </View>
  );
}

function getCardPosition(playerId) {
  switch (playerId) {
    case 0: return { position: 'absolute', bottom: 4, left: '50%', marginLeft: -18 };
    case 1: return { position: 'absolute', right: 8, top: '50%', marginTop: -26 };
    case 2: return { position: 'absolute', top: 4, left: '50%', marginLeft: -18 };
    case 3: return { position: 'absolute', left: 8, top: '50%', marginTop: -26 };
    default: return {};
  }
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minWidth: 140,
    height: 150,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardSlot: {
    alignItems: 'center',
  },
  playerLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontStyle: 'italic',
  },
});
