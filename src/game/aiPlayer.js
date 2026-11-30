import { RANK_VALUES, SUITS } from './constants';
import { getValidCards } from './gameEngine';

export function aiSelectTrump(hand) {
  const suitCounts = {};
  const suitStrength = {};

  for (const suit of SUITS) {
    suitCounts[suit] = 0;
    suitStrength[suit] = 0;
  }

  for (const card of hand) {
    suitCounts[card.suit]++;
    suitStrength[card.suit] += RANK_VALUES[card.rank];
  }

  let bestSuit = SUITS[0];
  let bestScore = -1;

  for (const suit of SUITS) {
    const score = suitCounts[suit] * 15 + suitStrength[suit];
    if (score > bestScore) {
      bestScore = score;
      bestSuit = suit;
    }
  }

  return bestSuit;
}

export function aiPlayCard(hand, currentTrick, trumpSuit, trickHistory, playerIndex) {
  const validCards = getValidCards(hand, currentTrick, trumpSuit);

  if (validCards.length === 1) {
    return validCards[0];
  }

  if (currentTrick.length === 0) {
    return aiLeadCard(validCards, trumpSuit, hand);
  }

  const leadSuit = currentTrick[0].card.suit;
  const isFollowingSuit = validCards[0].suit === leadSuit;
  const partnerIndex = (playerIndex + 2) % 4;
  const partnerPlayed = currentTrick.find(t => t.playerId === partnerIndex);

  if (isFollowingSuit) {
    return aiFollowSuit(validCards, currentTrick, trumpSuit, partnerPlayed);
  }

  return aiCantFollowSuit(validCards, currentTrick, trumpSuit, partnerPlayed);
}

function aiLeadCard(validCards, trumpSuit, fullHand) {
  const nonTrumpCards = validCards.filter(c => c.suit !== trumpSuit);

  if (nonTrumpCards.length > 0) {
    const aces = nonTrumpCards.filter(c => c.rank === 'A');
    if (aces.length > 0) return aces[0];

    const kings = nonTrumpCards.filter(c => c.rank === 'K');
    if (kings.length > 0) return kings[0];

    return lowestCard(nonTrumpCards);
  }

  return highestCard(validCards);
}

function aiFollowSuit(validCards, currentTrick, trumpSuit, partnerPlayed) {
  const leadSuit = currentTrick[0].card.suit;
  const currentWinning = getCurrentWinner(currentTrick, trumpSuit);

  const isPartnerWinning = partnerPlayed &&
    currentTrick[currentWinning].playerId === partnerPlayed.playerId;

  if (isPartnerWinning && currentTrick.length === 3) {
    return lowestCard(validCards);
  }

  const winningCard = currentTrick[currentWinning].card;
  const canBeat = validCards.filter(c => {
    if (winningCard.suit === trumpSuit && c.suit !== trumpSuit) return false;
    if (c.suit === winningCard.suit) return RANK_VALUES[c.rank] > RANK_VALUES[winningCard.rank];
    return false;
  });

  if (canBeat.length > 0) {
    return lowestOf(canBeat);
  }

  return lowestCard(validCards);
}

function aiCantFollowSuit(validCards, currentTrick, trumpSuit, partnerPlayed) {
  const currentWinning = getCurrentWinner(currentTrick, trumpSuit);
  const isPartnerWinning = partnerPlayed &&
    currentTrick[currentWinning].playerId === partnerPlayed.playerId;

  if (isPartnerWinning) {
    return lowestCard(validCards);
  }

  const trumpCards = validCards.filter(c => c.suit === trumpSuit);
  const highestTrumpInTrick = getHighestTrumpInTrick(currentTrick, trumpSuit);

  if (trumpCards.length > 0) {
    const winningTrumps = trumpCards.filter(c =>
      !highestTrumpInTrick || RANK_VALUES[c.rank] > RANK_VALUES[highestTrumpInTrick.rank]
    );

    if (winningTrumps.length > 0) {
      return lowestOf(winningTrumps);
    }
  }

  return lowestCard(validCards);
}

function getCurrentWinner(trick, trumpSuit) {
  if (trick.length === 0) return 0;
  const leadSuit = trick[0].card.suit;
  let winnerIdx = 0;
  let highestVal = -1;
  let trumpPlayed = false;
  let highestTrumpVal = -1;

  for (let i = 0; i < trick.length; i++) {
    const { card } = trick[i];
    const val = RANK_VALUES[card.rank];

    if (card.suit === trumpSuit) {
      if (!trumpPlayed || val > highestTrumpVal) {
        trumpPlayed = true;
        highestTrumpVal = val;
        winnerIdx = i;
      }
    } else if (!trumpPlayed && card.suit === leadSuit && val > highestVal) {
      highestVal = val;
      winnerIdx = i;
    }
  }
  return winnerIdx;
}

function getHighestTrumpInTrick(trick, trumpSuit) {
  let highest = null;
  for (const { card } of trick) {
    if (card.suit === trumpSuit) {
      if (!highest || RANK_VALUES[card.rank] > RANK_VALUES[highest.rank]) {
        highest = card;
      }
    }
  }
  return highest;
}

function highestCard(cards) {
  return cards.reduce((best, c) =>
    RANK_VALUES[c.rank] > RANK_VALUES[best.rank] ? c : best
  );
}

function lowestCard(cards) {
  return cards.reduce((best, c) =>
    RANK_VALUES[c.rank] < RANK_VALUES[best.rank] ? c : best
  );
}

function lowestOf(cards) {
  return lowestCard(cards);
}
