import React, { useState, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { COLORS } from '../styles/theme';

const REACTIONS = [
  { emoji: '😄', label: 'Happy' },
  { emoji: '😢', label: 'Sad' },
  { emoji: '🎉', label: 'Hurrah' },
  { emoji: '😡', label: 'Angry' },
  { emoji: '😎', label: 'Cool' },
  { emoji: '🤔', label: 'Thinking' },
  { emoji: '👏', label: 'Clap' },
  { emoji: '😱', label: 'Shocked' },
  { emoji: '🔥', label: 'Fire' },
  { emoji: '💔', label: 'Heartbreak' },
];

export default function EmojiReactions() {
  const [expanded, setExpanded] = useState(false);
  const [floatingEmoji, setFloatingEmoji] = useState(null);
  const floatAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const handleReaction = useCallback((emoji) => {
    setFloatingEmoji(emoji);
    floatAnim.setValue(0);
    scaleAnim.setValue(0);

    Animated.parallel([
      Animated.sequence([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 4,
          tension: 50,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0,
          duration: 400,
          delay: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(floatAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setFloatingEmoji(null);
    });

    setExpanded(false);
  }, [floatAnim, scaleAnim]);

  return (
    <View style={styles.wrapper}>
      {floatingEmoji && (
        <Animated.Text
          style={[
            styles.floatingEmoji,
            {
              opacity: scaleAnim,
              transform: [
                { scale: scaleAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.3, 1.5],
                })},
                { translateY: floatAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -120],
                })},
              ],
            },
          ]}
        >
          {floatingEmoji}
        </Animated.Text>
      )}

      {expanded && (
        <View style={styles.reactionGrid}>
          {REACTIONS.map((r) => (
            <TouchableOpacity
              key={r.label}
              style={styles.reactionBtn}
              onPress={() => handleReaction(r.emoji)}
              activeOpacity={0.6}
            >
              <Text style={styles.reactionEmoji}>{r.emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <TouchableOpacity
        style={[styles.toggleBtn, expanded && styles.toggleBtnActive]}
        onPress={() => setExpanded(!expanded)}
        activeOpacity={0.7}
      >
        <Text style={styles.toggleText}>{expanded ? '✕' : '😄'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 100,
    right: 10,
    alignItems: 'flex-end',
    zIndex: 100,
  },
  floatingEmoji: {
    position: 'absolute',
    bottom: 50,
    right: 10,
    fontSize: 56,
    zIndex: 200,
  },
  reactionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    backgroundColor: COLORS.darkPanel,
    borderRadius: 14,
    padding: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.gold,
    width: 220,
    gap: 2,
  },
  reactionBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  reactionEmoji: {
    fontSize: 26,
  },
  toggleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.darkPanel,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  toggleBtnActive: {
    backgroundColor: COLORS.gold,
  },
  toggleText: {
    fontSize: 22,
  },
});
