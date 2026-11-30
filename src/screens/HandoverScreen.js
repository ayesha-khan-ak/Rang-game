import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { COLORS, SPACING } from '../styles/theme';

export default function HandoverScreen({ playerName, teamName, onReady }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <Animated.View style={[styles.shield, { transform: [{ scale: pulseAnim }] }]}>
          <Text style={styles.lockIcon}>🔒</Text>
        </Animated.View>

        <Text style={styles.title}>Hand the Phone</Text>
        <Text style={styles.message}>
          It's <Text style={styles.playerName}>{playerName}</Text>'s turn
        </Text>
        <Text style={styles.teamInfo}>({teamName})</Text>

        <View style={styles.warningBox}>
          <Text style={styles.warningText}>
            Make sure the previous player is not looking at the screen before continuing.
          </Text>
        </View>

        <Button title="I'm Ready - Show My Cards" onPress={onReady} />
      </Animated.View>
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
    padding: SPACING.xl,
  },
  shield: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.darkPanel,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    borderWidth: 2,
    borderColor: COLORS.gold,
  },
  lockIcon: {
    fontSize: 36,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textGold,
    marginBottom: 8,
  },
  message: {
    fontSize: 18,
    color: COLORS.textWhite,
    textAlign: 'center',
  },
  playerName: {
    color: COLORS.textGold,
    fontWeight: '700',
  },
  teamInfo: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginBottom: SPACING.xl,
  },
  warningBox: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 10,
    padding: SPACING.md,
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
    maxWidth: 280,
  },
  warningText: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
});
