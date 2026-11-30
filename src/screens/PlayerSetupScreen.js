import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { COLORS, SPACING, SHADOWS } from '../styles/theme';

const MODES = [
  {
    id: 'two_humans',
    label: '2 Humans vs 2 AI',
    desc: 'Two players on the same phone, each paired with an AI partner. Phone passes between players.',
    icon: '👤👤',
  },
  {
    id: 'solo',
    label: '1 Human vs 3 AI',
    desc: 'Play solo with an AI partner against two AI opponents. No phone passing needed.',
    icon: '👤🤖',
  },
];

export default function PlayerSetupScreen({ onStartGame, onBack }) {
  const [mode, setMode] = useState(null);
  const [player1Name, setPlayer1Name] = useState('');
  const [player2Name, setPlayer2Name] = useState('');

  const canStart =
    mode === 'solo'
      ? player1Name.trim().length > 0
      : player1Name.trim().length > 0 && player2Name.trim().length > 0;

  const handleStart = () => {
    if (!canStart) return;
    if (mode === 'solo') {
      onStartGame({ mode: 'solo', names: [player1Name.trim()] });
    } else {
      onStartGame({ mode: 'two_humans', names: [player1Name.trim(), player2Name.trim()] });
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>♠ New Game</Text>

          {/* Step 1: Choose Mode */}
          <Text style={styles.stepLabel}>Step 1: Choose Game Mode</Text>
          {MODES.map((m) => (
            <TouchableOpacity
              key={m.id}
              style={[styles.modeCard, mode === m.id && styles.modeCardActive]}
              onPress={() => setMode(m.id)}
              activeOpacity={0.7}
            >
              <View style={styles.modeRow}>
                <Text style={styles.modeIcon}>{m.icon}</Text>
                <View style={styles.modeTextWrap}>
                  <Text style={[styles.modeLabel, mode === m.id && styles.modeLabelActive]}>
                    {m.label}
                  </Text>
                  <Text style={styles.modeDesc}>{m.desc}</Text>
                </View>
                <View style={[styles.radio, mode === m.id && styles.radioActive]}>
                  {mode === m.id && <View style={styles.radioDot} />}
                </View>
              </View>
            </TouchableOpacity>
          ))}

          {/* Step 2: Names (shown after mode selected) */}
          {mode && (
            <>
              <Text style={[styles.stepLabel, { marginTop: SPACING.lg }]}>
                Step 2: Enter Player {mode === 'solo' ? 'Name' : 'Names'}
              </Text>

              <View style={[styles.card, SHADOWS.panel]}>
                <View style={styles.teamHeader}>
                  <View style={[styles.teamDot, { backgroundColor: COLORS.teamA }]} />
                  <Text style={styles.teamLabel}>Team A</Text>
                </View>
                <Text style={styles.inputLabel}>Your Name</Text>
                <TextInput
                  style={styles.input}
                  value={player1Name}
                  onChangeText={setPlayer1Name}
                  placeholder="Enter your name"
                  placeholderTextColor={COLORS.textMuted}
                  maxLength={12}
                />
                <Text style={styles.partnerNote}>Partner: AI North</Text>
              </View>

              {mode === 'two_humans' && (
                <View style={[styles.card, SHADOWS.panel]}>
                  <View style={styles.teamHeader}>
                    <View style={[styles.teamDot, { backgroundColor: COLORS.teamB }]} />
                    <Text style={styles.teamLabel}>Team B</Text>
                  </View>
                  <Text style={styles.inputLabel}>Player 2 Name</Text>
                  <TextInput
                    style={styles.input}
                    value={player2Name}
                    onChangeText={setPlayer2Name}
                    placeholder="Enter second player's name"
                    placeholderTextColor={COLORS.textMuted}
                    maxLength={12}
                  />
                  <Text style={styles.partnerNote}>Partner: AI East</Text>
                </View>
              )}

              {mode === 'solo' && (
                <View style={[styles.card, SHADOWS.panel]}>
                  <View style={styles.teamHeader}>
                    <View style={[styles.teamDot, { backgroundColor: COLORS.teamB }]} />
                    <Text style={styles.teamLabel}>Team B (Opponents)</Text>
                  </View>
                  <Text style={styles.partnerNote}>AI West + AI East</Text>
                </View>
              )}

              {/* Seating diagram */}
              <View style={styles.seatingBox}>
                <Text style={styles.seatingTitle}>Table Layout</Text>
                <Text style={styles.seatPos}>AI North (Team A)</Text>
                <View style={styles.seatMiddle}>
                  <Text style={styles.seatPos}>
                    {mode === 'two_humans' ? (player2Name || 'Player 2') + '\n(Team B)' : 'AI West\n(Team B)'}
                  </Text>
                  <Text style={styles.seatCenter}>♠♥{'\n'}♦♣</Text>
                  <Text style={styles.seatPos}>AI East{'\n'}(Team B)</Text>
                </View>
                <Text style={styles.seatPos}>{player1Name || 'You'} (Team A)</Text>
              </View>
            </>
          )}

          <View style={styles.buttons}>
            <Button title="Start Game" onPress={handleStart} disabled={!canStart} />
            <Button title="Back" onPress={onBack} variant="secondary" />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.textGold,
    textAlign: 'center',
    marginBottom: SPACING.md,
    marginTop: SPACING.sm,
  },
  stepLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textGold,
    marginBottom: 10,
  },
  modeCard: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: COLORS.panelBorder,
  },
  modeCardActive: {
    borderColor: COLORS.gold,
    backgroundColor: '#141438',
  },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modeIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  modeTextWrap: {
    flex: 1,
    marginRight: 10,
  },
  modeLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textWhite,
  },
  modeLabelActive: {
    color: COLORS.textGold,
  },
  modeDesc: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
    lineHeight: 16,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioActive: {
    borderColor: COLORS.gold,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.gold,
  },
  card: {
    backgroundColor: COLORS.darkPanel,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
  },
  teamHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  teamDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  teamLabel: {
    color: COLORS.textGold,
    fontSize: 14,
    fontWeight: '600',
  },
  inputLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginBottom: 4,
  },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: COLORS.textWhite,
    fontSize: 16,
  },
  partnerNote: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 6,
  },
  seatingBox: {
    alignItems: 'center',
    backgroundColor: COLORS.darkPanel,
    borderRadius: 12,
    padding: 14,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.panelBorder,
  },
  seatingTitle: {
    color: COLORS.textGold,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  seatMiddle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
    marginVertical: 6,
  },
  seatPos: {
    color: COLORS.textMuted,
    fontSize: 11,
    textAlign: 'center',
  },
  seatCenter: {
    color: COLORS.gold,
    fontSize: 16,
    textAlign: 'center',
  },
  buttons: {
    gap: 10,
    alignItems: 'center',
  },
});
