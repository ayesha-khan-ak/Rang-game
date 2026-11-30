import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import Card from './Card';
import { COLORS } from '../styles/theme';

export default function PlayerHand({ cards, validCards, onCardPress, isActive }) {
  const validIds = validCards ? validCards.map(c => c.id) : [];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {cards.map((card) => {
        const isValid = validIds.includes(card.id);
        return (
          <View key={card.id} style={styles.cardWrapper}>
            <Card
              card={card}
              onPress={isActive && isValid ? onCardPress : null}
              disabled={isActive && !isValid}
              highlighted={isActive && isValid}
            />
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'flex-end',
  },
  cardWrapper: {
    marginHorizontal: -4,
  },
});
