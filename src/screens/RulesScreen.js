import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { COLORS, SPACING } from '../styles/theme';

const SECTIONS = [
  {
    emoji: '🎯',
    title: 'Goal of the Game',
    points: [
      'Win tricks (rounds of 4 cards) with your partner.',
      'First team to win 7 tricks wins the round and gets 1 point.',
      'First team to reach 5 points wins the entire match.',
    ],
  },
  {
    emoji: '👥',
    title: 'Teams & Seating',
    points: [
      '4 players sit around a table: you, your partner (across), and 2 opponents (left & right).',
      'Team A: You (South) + AI North. Team B: Player 2/AI (West) + AI East.',
      'Partners sit across from each other, NOT side-by-side.',
    ],
  },
  {
    emoji: '🃏',
    title: 'Dealing the Cards',
    points: [
      'All 52 cards are dealt — each player gets 13 cards.',
      'Cards come in batches: first 5 cards, then 4 more, then 4 more.',
      'The trump caller sees their first 5 cards before choosing the trump suit.',
    ],
  },
  {
    emoji: '⭐',
    title: 'Choosing the Trump (Rang)',
    points: [
      'One player is the "trump caller" — they pick a suit (Spades, Hearts, Diamonds, or Clubs).',
      'That suit becomes the Rang (trump) — it beats all other suits for the whole round.',
      'Pick a suit where you have the most high cards (Aces, Kings, etc.).',
    ],
  },
  {
    emoji: '🔄',
    title: 'How a Trick Works',
    points: [
      'The leader plays any card to start the trick.',
      'Going clockwise, each player MUST play a card of the same suit if they have one.',
      'If you don\'t have that suit, you can play any card (including a trump to try to win).',
      'After all 4 players play, the winner takes the trick.',
    ],
  },
  {
    emoji: '🏆',
    title: 'Who Wins a Trick?',
    points: [
      'If NO trump was played: highest card of the suit that was led wins.',
      'If a trump WAS played: highest trump card wins (even a 2 of trump beats an Ace of another suit).',
      'Card ranking from highest to lowest: A, K, Q, J, 10, 9, 8, 7, 6, 5, 4, 3, 2.',
    ],
  },
  {
    emoji: '💎',
    title: 'Court Bonus',
    points: [
      'If a team wins the first 7 tricks IN A ROW (without the other team winning any), it\'s called a "Court".',
      'A Court awards 2 points instead of the normal 1 point.',
      'This is a rare and powerful achievement!',
    ],
  },
  {
    emoji: '📱',
    title: 'Playing on This App',
    points: [
      'Choose "2 Humans vs 2 AI" to play with a friend on the same phone.',
      'A privacy screen appears when it\'s the other player\'s turn — hand over the phone.',
      'Choose "1 Human vs 3 AI" to play solo — no phone passing needed.',
      'AI players make their moves automatically.',
      'Cards you can play are highlighted — just tap one!',
    ],
  },
];

export default function RulesScreen({ onBack }) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>♠ How to Play</Text>
        <Text style={styles.intro}>
          Rang (also called Court Piece or Rung) is a trick-taking card game for 4 players in 2 teams.
        </Text>

        {SECTIONS.map((section, index) => (
          <View key={index} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionEmoji}>{section.emoji}</Text>
              <Text style={styles.sectionTitle}>{section.title}</Text>
            </View>
            {section.points.map((point, pi) => (
              <View key={pi} style={styles.bulletRow}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.bulletText}>{point}</Text>
              </View>
            ))}
          </View>
        ))}

        <View style={styles.tipBox}>
          <Text style={styles.tipTitle}>Quick Tip</Text>
          <Text style={styles.tipText}>
            Try to remember which cards have been played. If your partner plays a high card, let them win the trick. Save your trumps for when you really need them!
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Back to Menu" onPress={onBack} variant="secondary" />
        </View>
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
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.textGold,
    textAlign: 'center',
    marginBottom: 6,
    marginTop: SPACING.md,
  },
  intro: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 20,
    paddingHorizontal: SPACING.sm,
  },
  section: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 12,
    padding: 14,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionEmoji: {
    fontSize: 18,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textGold,
    flex: 1,
  },
  bulletRow: {
    flexDirection: 'row',
    paddingLeft: 4,
    marginBottom: 4,
  },
  bullet: {
    color: COLORS.gold,
    fontSize: 14,
    marginRight: 8,
    marginTop: 1,
  },
  bulletText: {
    fontSize: 13,
    color: COLORS.textWhite,
    lineHeight: 19,
    flex: 1,
  },
  tipBox: {
    backgroundColor: '#1a2a40',
    borderRadius: 12,
    padding: 14,
    marginTop: SPACING.sm,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: '#2a4060',
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#5bbbff',
    marginBottom: 6,
  },
  tipText: {
    fontSize: 13,
    color: COLORS.textWhite,
    lineHeight: 19,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
});
