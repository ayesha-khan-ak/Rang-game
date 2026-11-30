export const SUITS = ['spades', 'hearts', 'diamonds', 'clubs'];

export const SUIT_SYMBOLS = {
  spades: '♠',
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
};

export const SUIT_COLORS = {
  spades: '#1a1a2e',
  hearts: '#c0392b',
  diamonds: '#c0392b',
  clubs: '#1a1a2e',
};

export const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

export const RANK_VALUES = {
  '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7,
  '8': 8, '9': 9, '10': 10, 'J': 11, 'Q': 12, 'K': 13, 'A': 14,
};

export const PHASES = {
  SETUP: 'setup',
  DEALING: 'dealing',
  TRUMP_SELECTION: 'trumpSelection',
  PLAYING: 'playing',
  TRICK_COMPLETE: 'trickComplete',
  ROUND_OVER: 'roundOver',
  GAME_OVER: 'gameOver',
  HANDOVER: 'handover',
};

export const TEAMS = {
  A: 'A',
  B: 'B',
};

export const TEAM_NAMES = {
  A: 'Team A',
  B: 'Team B',
};

export const TRICKS_TO_WIN = 7;
export const TOTAL_TRICKS = 13;
export const TARGET_SCORE = 2;
export const COURT_BONUS = 1;
