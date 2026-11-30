import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { createDeck, shuffleDeck, dealCards, sortHand } from '../game/deck';
import {
  getValidCards,
  determineTrickWinner,
  checkRoundOver,
  getRoundWinner,
  calculateRoundScore,
  checkGameOver,
  getGameWinner,
  getNextPlayer,
  getPlayerTeam,
  removeCardFromHand,
} from '../game/gameEngine';
import { aiSelectTrump, aiPlayCard } from '../game/aiPlayer';
import { PHASES, TARGET_SCORE } from '../game/constants';

const GameContext = createContext(null);

function createPlayers(names, mode) {
  if (mode === 'solo') {
    return [
      { id: 0, name: names[0], isHuman: true, team: 'A' },
      { id: 1, name: 'AI East', isHuman: false, team: 'B' },
      { id: 2, name: 'AI North', isHuman: false, team: 'A' },
      { id: 3, name: 'AI West', isHuman: false, team: 'B' },
    ];
  }
  return [
    { id: 0, name: names[0], isHuman: true, team: 'A' },
    { id: 1, name: 'AI East', isHuman: false, team: 'B' },
    { id: 2, name: 'AI North', isHuman: false, team: 'A' },
    { id: 3, name: names[1], isHuman: true, team: 'B' },
  ];
}

const initialState = {
  phase: PHASES.SETUP,
  players: [],
  hands: [[], [], [], []],
  trumpSuit: null,
  trumpCallerId: 0,
  currentPlayerIndex: 0,
  currentTrick: [],
  trickLeaderId: 0,
  tricksWon: { A: 0, B: 0 },
  scores: { A: 0, B: 0 },
  roundNumber: 1,
  trickNumber: 0,
  trickHistory: [],
  lastTrickWinner: null,
  roundResults: null,
  gameWinner: null,
  activeHumanViewer: null,
  pendingHandover: false,
  roundHistory: [],
};

function gameReducer(state, action) {
  switch (action.type) {
    case 'START_GAME': {
      const players = createPlayers(action.names, action.mode);
      return {
        ...initialState,
        phase: PHASES.DEALING,
        players,
        trumpCallerId: 0,
        activeHumanViewer: 0,
      };
    }

    case 'DEAL_CARDS': {
      const deck = shuffleDeck(createDeck());
      const { hands, firstFive } = dealCards(deck);
      const sortedHands = hands.map(h => sortHand(h));
      const trumpCallerId = state.trumpCallerId;

      if (state.players[trumpCallerId].isHuman) {
        return {
          ...state,
          phase: PHASES.TRUMP_SELECTION,
          hands: sortedHands,
          currentPlayerIndex: trumpCallerId,
          currentTrick: [],
          trickHistory: [],
          tricksWon: { A: 0, B: 0 },
          trickNumber: 0,
          lastTrickWinner: null,
          activeHumanViewer: trumpCallerId,
          pendingHandover: false,
        };
      }

      const aiTrump = aiSelectTrump(sortedHands[trumpCallerId]);
      return {
        ...state,
        phase: PHASES.TRUMP_SELECTION,
        hands: sortedHands,
        trumpSuit: aiTrump,
        currentPlayerIndex: trumpCallerId,
        currentTrick: [],
        trickHistory: [],
        tricksWon: { A: 0, B: 0 },
        trickNumber: 0,
        lastTrickWinner: null,
        activeHumanViewer: null,
        pendingHandover: false,
      };
    }

    case 'SELECT_TRUMP': {
      const nextPlayer = state.trumpCallerId;
      const nextIsHuman = state.players[nextPlayer].isHuman;
      return {
        ...state,
        phase: nextIsHuman ? PHASES.PLAYING : PHASES.HANDOVER,
        trumpSuit: action.suit,
        currentPlayerIndex: nextPlayer,
        trickLeaderId: nextPlayer,
        trickNumber: 1,
        activeHumanViewer: nextIsHuman ? nextPlayer : state.activeHumanViewer,
        pendingHandover: false,
      };
    }

    case 'CONFIRM_TRUMP_AI': {
      const nextPlayer = state.trumpCallerId;
      const nextIsHuman = state.players[nextPlayer].isHuman;
      return {
        ...state,
        phase: nextIsHuman ? PHASES.PLAYING : PHASES.PLAYING,
        currentPlayerIndex: nextPlayer,
        trickLeaderId: nextPlayer,
        trickNumber: 1,
        activeHumanViewer: nextIsHuman ? nextPlayer : state.activeHumanViewer,
        pendingHandover: !nextIsHuman ? false : false,
      };
    }

    case 'PLAY_CARD': {
      const { playerIndex, card } = action;
      const newHands = state.hands.map((h, i) =>
        i === playerIndex ? removeCardFromHand(h, card) : h
      );
      const newTrick = [...state.currentTrick, { playerId: playerIndex, card }];

      if (newTrick.length < 4) {
        const nextPlayer = getNextPlayer(playerIndex);
        const nextIsHuman = state.players[nextPlayer].isHuman;
        const needsHandover = nextIsHuman && nextPlayer !== state.activeHumanViewer;

        return {
          ...state,
          hands: newHands,
          currentTrick: newTrick,
          currentPlayerIndex: nextPlayer,
          pendingHandover: needsHandover,
          phase: needsHandover ? PHASES.HANDOVER : PHASES.PLAYING,
        };
      }

      const winnerId = determineTrickWinner(newTrick, state.trumpSuit);
      const winnerTeam = getPlayerTeam(winnerId);
      const newTricksWon = {
        ...state.tricksWon,
        [winnerTeam]: state.tricksWon[winnerTeam] + 1,
      };

      const trickRecord = {
        cards: newTrick,
        winnerId,
        winnerTeam,
        trickNumber: state.trickNumber,
      };
      const newHistory = [...state.trickHistory, trickRecord];

      if (checkRoundOver(newTricksWon)) {
        const roundWinner = getRoundWinner(newTricksWon);
        const points = calculateRoundScore(newTricksWon, roundWinner, newHistory);
        const newScores = {
          ...state.scores,
          [roundWinner]: state.scores[roundWinner] + points,
        };

        const roundResult = {
          roundNumber: state.roundNumber,
          tricksA: newTricksWon.A,
          tricksB: newTricksWon.B,
          winner: roundWinner,
          points,
          isCourt: points > 1,
        };

        const isGameOver = checkGameOver(newScores);

        return {
          ...state,
          hands: newHands,
          currentTrick: newTrick,
          tricksWon: newTricksWon,
          trickHistory: newHistory,
          scores: newScores,
          lastTrickWinner: winnerId,
          roundResults: roundResult,
          roundHistory: [...state.roundHistory, roundResult],
          phase: PHASES.TRICK_COMPLETE,
          gameWinner: isGameOver ? getGameWinner(newScores) : null,
          pendingHandover: false,
        };
      }

      return {
        ...state,
        hands: newHands,
        currentTrick: newTrick,
        tricksWon: newTricksWon,
        trickHistory: newHistory,
        lastTrickWinner: winnerId,
        phase: PHASES.TRICK_COMPLETE,
        pendingHandover: false,
      };
    }

    case 'NEXT_TRICK': {
      if (state.roundResults) {
        return {
          ...state,
          phase: state.gameWinner ? PHASES.GAME_OVER : PHASES.ROUND_OVER,
          currentTrick: [],
        };
      }

      const leader = state.lastTrickWinner;
      const leaderIsHuman = state.players[leader].isHuman;
      const needsHandover = leaderIsHuman && leader !== state.activeHumanViewer;

      return {
        ...state,
        currentTrick: [],
        currentPlayerIndex: leader,
        trickLeaderId: leader,
        trickNumber: state.trickNumber + 1,
        phase: needsHandover ? PHASES.HANDOVER : PHASES.PLAYING,
        pendingHandover: needsHandover,
      };
    }

    case 'HANDOVER_COMPLETE': {
      return {
        ...state,
        phase: PHASES.PLAYING,
        activeHumanViewer: state.currentPlayerIndex,
        pendingHandover: false,
      };
    }

    case 'NEXT_ROUND': {
      const prevCaller = state.trumpCallerId;
      const callerTeam = getPlayerTeam(prevCaller);
      const roundWinner = state.roundResults.winner;
      const newCaller = callerTeam === roundWinner
        ? prevCaller
        : getNextPlayer(prevCaller);

      return {
        ...state,
        phase: PHASES.DEALING,
        trumpCallerId: newCaller,
        trumpSuit: null,
        roundNumber: state.roundNumber + 1,
        roundResults: null,
        currentTrick: [],
        trickHistory: [],
        tricksWon: { A: 0, B: 0 },
        trickNumber: 0,
        lastTrickWinner: null,
        pendingHandover: false,
      };
    }

    case 'RESTART_GAME': {
      return {
        ...initialState,
        phase: PHASES.SETUP,
      };
    }

    case 'NEW_GAME_SAME_PLAYERS': {
      const players = state.players;
      return {
        ...initialState,
        phase: PHASES.DEALING,
        players,
        trumpCallerId: 0,
        activeHumanViewer: 0,
      };
    }

    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const startGame = useCallback((names, mode) => {
    dispatch({ type: 'START_GAME', names, mode });
  }, []);

  const dealNewRound = useCallback(() => {
    dispatch({ type: 'DEAL_CARDS' });
  }, []);

  const selectTrump = useCallback((suit) => {
    dispatch({ type: 'SELECT_TRUMP', suit });
  }, []);

  const confirmAiTrump = useCallback(() => {
    dispatch({ type: 'CONFIRM_TRUMP_AI' });
  }, []);

  const playCard = useCallback((playerIndex, card) => {
    dispatch({ type: 'PLAY_CARD', playerIndex, card });
  }, []);

  const nextTrick = useCallback(() => {
    dispatch({ type: 'NEXT_TRICK' });
  }, []);

  const handoverComplete = useCallback(() => {
    dispatch({ type: 'HANDOVER_COMPLETE' });
  }, []);

  const nextRound = useCallback(() => {
    dispatch({ type: 'NEXT_ROUND' });
  }, []);

  const restartGame = useCallback(() => {
    dispatch({ type: 'RESTART_GAME' });
  }, []);

  const newGameSamePlayers = useCallback(() => {
    dispatch({ type: 'NEW_GAME_SAME_PLAYERS' });
  }, []);

  const getValidMoves = useCallback((playerIndex) => {
    return getValidCards(state.hands[playerIndex], state.currentTrick, state.trumpSuit);
  }, [state.hands, state.currentTrick, state.trumpSuit]);

  const getAiMove = useCallback((playerIndex) => {
    return aiPlayCard(
      state.hands[playerIndex],
      state.currentTrick,
      state.trumpSuit,
      state.trickHistory,
      playerIndex
    );
  }, [state.hands, state.currentTrick, state.trumpSuit, state.trickHistory]);

  const getAiTrumpChoice = useCallback((playerIndex) => {
    return aiSelectTrump(state.hands[playerIndex]);
  }, [state.hands]);

  const value = {
    state,
    startGame,
    dealNewRound,
    selectTrump,
    confirmAiTrump,
    playCard,
    nextTrick,
    handoverComplete,
    nextRound,
    restartGame,
    newGameSamePlayers,
    getValidMoves,
    getAiMove,
    getAiTrumpChoice,
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
