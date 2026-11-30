import { RANK_VALUES, TRICKS_TO_WIN, TOTAL_TRICKS, TARGET_SCORE, COURT_BONUS } from './constants';

export function getValidCards(hand, currentTrick, trumpSuit) {
  if (currentTrick.length === 0) {
    return hand;
  }

  const leadSuit = currentTrick[0].card.suit;
  const sameSuitCards = hand.filter(c => c.suit === leadSuit);

  if (sameSuitCards.length > 0) {
    return sameSuitCards;
  }

  return hand;
}

export function determineTrickWinner(trick, trumpSuit) {
  const leadSuit = trick[0].card.suit;
  let winnerIndex = 0;
  let highestValue = -1;
  let trumpPlayed = false;
  let highestTrumpValue = -1;

  for (let i = 0; i < trick.length; i++) {
    const { card } = trick[i];
    const cardValue = RANK_VALUES[card.rank];

    if (card.suit === trumpSuit) {
      if (!trumpPlayed || cardValue > highestTrumpValue) {
        trumpPlayed = true;
        highestTrumpValue = cardValue;
        winnerIndex = i;
      }
    } else if (!trumpPlayed && card.suit === leadSuit) {
      if (cardValue > highestValue) {
        highestValue = cardValue;
        winnerIndex = i;
      }
    }
  }

  return trick[winnerIndex].playerId;
}

export function checkRoundOver(tricksWon) {
  return tricksWon.A >= TRICKS_TO_WIN || tricksWon.B >= TRICKS_TO_WIN;
}

export function getRoundWinner(tricksWon) {
  if (tricksWon.A >= TRICKS_TO_WIN) return 'A';
  if (tricksWon.B >= TRICKS_TO_WIN) return 'B';
  return null;
}

export function calculateRoundScore(tricksWon, winnerTeam, trickHistory) {
  let points = 1;

  const isFirstSevenConsecutive = checkCourt(trickHistory, winnerTeam);
  if (isFirstSevenConsecutive) {
    points += COURT_BONUS;
  }

  return points;
}

function checkCourt(trickHistory, team) {
  if (trickHistory.length < TRICKS_TO_WIN) return false;

  for (let i = 0; i < TRICKS_TO_WIN; i++) {
    if (trickHistory[i].winnerTeam !== team) return false;
  }
  return true;
}

export function checkGameOver(scores) {
  return scores.A >= TARGET_SCORE || scores.B >= TARGET_SCORE;
}

export function getGameWinner(scores) {
  if (scores.A >= TARGET_SCORE) return 'A';
  if (scores.B >= TARGET_SCORE) return 'B';
  return null;
}

export function getNextPlayer(currentPlayer) {
  return (currentPlayer + 1) % 4;
}

export function getPlayerTeam(playerIndex) {
  return playerIndex % 2 === 0 ? 'A' : 'B';
}

export function removeCardFromHand(hand, card) {
  return hand.filter(c => c.id !== card.id);
}
