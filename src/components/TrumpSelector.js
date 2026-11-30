import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { SUITS, SUIT_SYMBOLS, SUIT_COLORS } from '../game/constants';
import { COLORS, SPACING, SHADOWS } from '../styles/theme';

export default function TrumpSelector({ onSelect, playerName }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const suitAnims = useRef(SUITS.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.stagger(80, suitAnims.map(anim =>
        Animated.spring(anim, {
          toValue: 1,
          friction: 5,
          tension: 60,
          useNativeDriver: true,
        })
      )),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.container, SHADOWS.panel, { opacity: fadeAnim }]}>
      <Text style={styles.title}>Select Rang (Trump)</Text>
      <Text style={styles.subtitle}>{playerName}, choose the trump suit</Text>
      <View style={styles.suitGrid}>
        {SUITS.map((suit, i) => (
          <Animated.View key={suit} style={{ transform: [{ scale: suitAnims[i] }] }}>
            <TouchableOpacity
              style={styles.suitButton}
              onPress={() => onSelect(suit)}
              activeOpacity={0.7}
            >
              <Text style={[styles.suitSymbol, { color: SUIT_COLORS[suit] }]}>
                {SUIT_SYMBOLS[suit]}
              </Text>
              <Text style={styles.suitName}>{capitalize(suit)}</Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>
    </Animated.View>
  );
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 16,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.gold,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textGold,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: SPACING.md,
  },
  suitGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  suitButton: {
    width: 72,
    height: 72,
    backgroundColor: COLORS.cardWhite,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.card,
  },
  suitSymbol: {
    fontSize: 32,
  },
  suitName: {
    fontSize: 10,
    color: '#555',
    marginTop: 2,
    fontWeight: '600',
  },
});
