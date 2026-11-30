import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { COLORS, SPACING } from '../styles/theme';

export default function HomeScreen({ onNavigate }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const cardAnims = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;
  const buttonFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          tension: 40,
          useNativeDriver: true,
        }),
      ]),
      Animated.stagger(100, cardAnims.map(anim =>
        Animated.spring(anim, {
          toValue: 1,
          friction: 5,
          tension: 50,
          useNativeDriver: true,
        })
      )),
      Animated.timing(buttonFade, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const suits = ['♠', '♥', '♦', '♣'];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.crown}>♠</Text>
          <Text style={styles.title}>RANG</Text>
          <Text style={styles.subtitle}>Trick-Taking Card Game</Text>
          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.diamond}>♦</Text>
            <View style={styles.line} />
          </View>
          <Text style={styles.description}>
            A classic 4-player partnership{'\n'}card game of skill and strategy
          </Text>
        </Animated.View>

        <View style={styles.cardFan}>
          {suits.map((suit, i) => (
            <Animated.View
              key={suit}
              style={[
                styles.decorCard,
                {
                  opacity: cardAnims[i],
                  transform: [
                    { rotate: `${(i - 1.5) * 12}deg` },
                    { translateY: Math.abs(i - 1.5) * 8 },
                    { scale: cardAnims[i].interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.3, 1],
                    })},
                  ],
                },
              ]}
            >
              <Text style={[
                styles.decorSuit,
                { color: (suit === '♥' || suit === '♦') ? COLORS.suitRed : '#e8e6f0' }
              ]}>
                {suit}
              </Text>
            </Animated.View>
          ))}
        </View>

        <Animated.View style={[styles.buttons, { opacity: buttonFade }]}>
          <Button title="New Game" onPress={() => onNavigate('playerSetup')} />
          <Button
            title="How to Play"
            onPress={() => onNavigate('rules')}
            variant="secondary"
          />
          <Button
            title="Score History"
            onPress={() => onNavigate('history')}
            variant="secondary"
          />
        </Animated.View>

        <Animated.Text style={[styles.footer, { opacity: buttonFade }]}>
          Play with friends or challenge the AI
        </Animated.Text>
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
    paddingHorizontal: SPACING.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  crown: {
    fontSize: 48,
    color: COLORS.gold,
    marginBottom: 4,
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    color: COLORS.textGold,
    letterSpacing: 8,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 4,
    letterSpacing: 2,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.md,
    width: 200,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.gold,
    opacity: 0.4,
  },
  diamond: {
    color: COLORS.gold,
    fontSize: 14,
    marginHorizontal: 8,
  },
  description: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  cardFan: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
    height: 80,
    alignItems: 'center',
  },
  decorCard: {
    width: 48,
    height: 68,
    backgroundColor: '#1e1e3e',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    marginHorizontal: 2,
  },
  decorSuit: {
    fontSize: 28,
  },
  buttons: {
    gap: 12,
    alignItems: 'center',
  },
  footer: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: SPACING.xl,
    letterSpacing: 1,
  },
});
