import AsyncStorageNative from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const memoryStore = {};
const MemoryStorage = {
  getItem: async (key) => memoryStore[key] || null,
  setItem: async (key, value) => { memoryStore[key] = value; },
  removeItem: async (key) => { delete memoryStore[key]; },
};
const AsyncStorage = Platform.OS === 'web' ? MemoryStorage : AsyncStorageNative;
import { saveScoreToFirebase, getScoresFromFirebase, clearFirebaseScores, isFirebaseEnabled } from './firebase';

const SCORE_HISTORY_KEY = '@rang_score_history';
const SEED_DONE_KEY = '@rang_seed_done';

export async function seedSampleScores() {
  try {
    const done = await AsyncStorage.getItem(SEED_DONE_KEY);
    if (done) return;

    const samples = [
      {
        id: '1732900000000',
        date: new Date(Date.now() - 86400000).toISOString(),
        teamAPlayers: ['Player 1', 'AI North'],
        teamBPlayers: ['Player 2', 'AI East'],
        scoreA: 5,
        scoreB: 3,
        winner: 'A',
        rounds: 8,
      },
      {
        id: '1732800000000',
        date: new Date(Date.now() - 172800000).toISOString(),
        teamAPlayers: ['Player 1', 'AI North'],
        teamBPlayers: ['AI West', 'AI East'],
        scoreA: 2,
        scoreB: 5,
        winner: 'B',
        rounds: 7,
      },
    ];

    await AsyncStorage.setItem(SCORE_HISTORY_KEY, JSON.stringify(samples));
    await AsyncStorage.setItem(SEED_DONE_KEY, 'true');

    if (isFirebaseEnabled()) {
      for (const s of samples) {
        await saveScoreToFirebase(s);
      }
    }
  } catch (e) {
    console.warn('Seed failed:', e);
  }
}

export async function saveGameResult(result) {
  try {
    const entry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      teamAPlayers: result.teamAPlayers,
      teamBPlayers: result.teamBPlayers,
      scoreA: result.scoreA,
      scoreB: result.scoreB,
      winner: result.winner,
      rounds: result.rounds,
    };

    // Save to local storage
    const history = await getLocalHistory();
    history.unshift(entry);
    if (history.length > 50) history.pop();
    await AsyncStorage.setItem(SCORE_HISTORY_KEY, JSON.stringify(history));

    // Also save to Firebase if configured
    if (isFirebaseEnabled()) {
      await saveScoreToFirebase(entry);
    }

    return entry;
  } catch (e) {
    console.warn('Failed to save game result:', e);
    return null;
  }
}

async function getLocalHistory() {
  try {
    const data = await AsyncStorage.getItem(SCORE_HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export async function getScoreHistory() {
  // Try Firebase first if enabled, fall back to local
  if (isFirebaseEnabled()) {
    try {
      const firebaseData = await getScoresFromFirebase();
      if (firebaseData && firebaseData.length > 0) {
        return firebaseData
          .filter(item => item && typeof item === 'object' && item.winner)
          .map((item) => ({
            id: item.id || Date.now().toString(),
            date: item.date || item.createdAt || new Date().toISOString(),
            teamAPlayers: Array.isArray(item.teamAPlayers) ? item.teamAPlayers : ['Unknown'],
            teamBPlayers: Array.isArray(item.teamBPlayers) ? item.teamBPlayers : ['Unknown'],
            scoreA: item.scoreA ?? 0,
            scoreB: item.scoreB ?? 0,
            winner: item.winner,
            rounds: item.rounds || 0,
          }));
      }
    } catch (e) {
      console.warn('Firebase fetch failed, using local:', e);
    }
  }

  return getLocalHistory();
}

export async function clearScoreHistory() {
  try {
    await AsyncStorage.removeItem(SCORE_HISTORY_KEY);
    if (isFirebaseEnabled()) {
      await clearFirebaseScores();
    }
  } catch (e) {
    console.warn('Failed to clear score history:', e);
  }
}