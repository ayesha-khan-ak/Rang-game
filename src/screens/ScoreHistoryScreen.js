import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { COLORS, SPACING, SHADOWS } from '../styles/theme';
import { getScoreHistory, clearScoreHistory } from '../utils/storage';
import { isFirebaseEnabled } from '../utils/firebase';

export default function ScoreHistoryScreen({ onBack }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    setLoading(true);
    const data = await getScoreHistory();
    setHistory(data);
    setLoading(false);
  }

  function handleClear() {
    Alert.alert(
      'Clear History',
      'Are you sure you want to delete all score history?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearScoreHistory();
            setHistory([]);
          },
        },
      ]
    );
  }

  function formatDate(isoString) {
    const date = new Date(isoString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'short' });
    const hours = date.getHours().toString().padStart(2, '0');
    const mins = date.getMinutes().toString().padStart(2, '0');
    return `${day} ${month}, ${hours}:${mins}`;
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>📊 Score History</Text>
        <Text style={styles.storageTag}>
          {isFirebaseEnabled() ? '☁️ Firebase Synced' : '📱 Local Storage'}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {loading && <Text style={styles.emptyText}>Loading...</Text>}

        {!loading && history.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🃏</Text>
            <Text style={styles.emptyText}>No games played yet</Text>
            <Text style={styles.emptySubtext}>
              Complete a match to see your history here
            </Text>
          </View>
        )}

        {history.filter(entry => entry && typeof entry === 'object').map((entry, index) => (
          <View key={entry.id || index} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.dateText}>{entry.date ? formatDate(entry.date) : 'Unknown'}</Text>
              <Text style={[
                styles.winnerBadge,
                { backgroundColor: entry.winner === 'A' ? COLORS.teamA : COLORS.teamB }
              ]}>
                Team {entry.winner || '?'} Won
              </Text>
            </View>

            <View style={styles.scoreRow}>
              <View style={styles.teamInfo}>
                <Text style={styles.teamLabel}>Team A</Text>
                <Text style={styles.teamMembers}>
                  {(entry.teamAPlayers || []).join(' & ') || 'Unknown'}
                </Text>
                <Text style={[styles.teamScore, { color: COLORS.teamA }]}>
                  {entry.scoreA ?? 0}
                </Text>
              </View>
              <Text style={styles.vs}>vs</Text>
              <View style={styles.teamInfo}>
                <Text style={styles.teamLabel}>Team B</Text>
                <Text style={styles.teamMembers}>
                  {(entry.teamBPlayers || []).join(' & ') || 'Unknown'}
                </Text>
                <Text style={[styles.teamScore, { color: COLORS.teamB }]}>
                  {entry.scoreB ?? 0}
                </Text>
              </View>
            </View>

            <Text style={styles.roundsText}>{entry.rounds || 0} rounds played</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        {history.length > 0 && (
          <Button
            title="Clear History"
            onPress={handleClear}
            variant="secondary"
            style={styles.clearButton}
          />
        )}
        <Button title="Back to Menu" onPress={onBack} variant="secondary" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textGold,
  },
  storageTag: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  list: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: SPACING.xxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.md,
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 16,
  },
  emptySubtext: {
    color: COLORS.textMuted,
    fontSize: 13,
    marginTop: 4,
  },
  card: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  dateText: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  winnerBadge: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  teamInfo: {
    alignItems: 'center',
    flex: 1,
  },
  teamLabel: {
    color: COLORS.textGold,
    fontSize: 11,
    fontWeight: '600',
  },
  teamMembers: {
    color: COLORS.textMuted,
    fontSize: 10,
    textAlign: 'center',
  },
  teamScore: {
    fontSize: 28,
    fontWeight: '700',
  },
  vs: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  roundsText: {
    color: COLORS.textMuted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 6,
  },
  footer: {
    padding: SPACING.md,
    gap: 8,
    alignItems: 'center',
  },
  clearButton: {
    borderColor: COLORS.danger,
  },
});
