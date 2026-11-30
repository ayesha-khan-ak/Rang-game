import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SUIT_SYMBOLS, SUIT_COLORS } from '../game/constants';
import { COLORS, CARD_DIMENSIONS, SHADOWS } from '../styles/theme';

export default function Card({ card, onPress, disabled, highlighted, small }) {
  const suitSymbol = SUIT_SYMBOLS[card.suit];
  const suitColor = SUIT_COLORS[card.suit];
  const w = small ? CARD_DIMENSIONS.miniWidth : CARD_DIMENSIONS.width;
  const h = small ? CARD_DIMENSIONS.miniHeight : CARD_DIMENSIONS.height;
  const fontSize = small ? 11 : 14;
  const symbolSize = small ? 14 : 20;

  const content = (
    <View
      style={[
        styles.card,
        { width: w, height: h },
        SHADOWS.card,
        highlighted && styles.highlighted,
        disabled && styles.disabled,
      ]}
    >
      <View style={styles.topLeft}>
        <Text style={[styles.rank, { color: suitColor, fontSize }]}>{card.rank}</Text>
        <Text style={[styles.suit, { color: suitColor, fontSize: fontSize - 2 }]}>{suitSymbol}</Text>
      </View>
      <Text style={[styles.centerSuit, { color: suitColor, fontSize: symbolSize }]}>
        {suitSymbol}
      </Text>
      <View style={styles.bottomRight}>
        <Text style={[styles.suit, { color: suitColor, fontSize: fontSize - 2 }]}>{suitSymbol}</Text>
        <Text style={[styles.rank, { color: suitColor, fontSize }]}>{card.rank}</Text>
      </View>
    </View>
  );

  if (onPress && !disabled) {
    return (
      <TouchableOpacity onPress={() => onPress(card)} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

export function CardBack({ small }) {
  const w = small ? CARD_DIMENSIONS.miniWidth : CARD_DIMENSIONS.width;
  const h = small ? CARD_DIMENSIONS.miniHeight : CARD_DIMENSIONS.height;

  return (
    <View style={[styles.cardBack, { width: w, height: h }, SHADOWS.card]}>
      <View style={styles.backPattern}>
        <Text style={styles.backSymbol}>♠</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardWhite,
    borderRadius: CARD_DIMENSIONS.borderRadius,
    padding: 3,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  highlighted: {
    borderColor: COLORS.highlight,
    borderWidth: 2,
    transform: [{ translateY: -6 }],
  },
  disabled: {
    opacity: 0.4,
  },
  topLeft: {
    alignItems: 'flex-start',
  },
  bottomRight: {
    alignItems: 'flex-end',
    transform: [{ rotate: '180deg' }],
  },
  rank: {
    fontWeight: '700',
    lineHeight: 16,
  },
  suit: {
    lineHeight: 14,
  },
  centerSuit: {
    textAlign: 'center',
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    marginTop: -10,
  },
  cardBack: {
    backgroundColor: '#1e1e3e',
    borderRadius: CARD_DIMENSIONS.borderRadius,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.gold,
  },
  backPattern: {
    width: '80%',
    height: '80%',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.goldDark,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a38',
  },
  backSymbol: {
    fontSize: 20,
    color: COLORS.gold,
  },
});
