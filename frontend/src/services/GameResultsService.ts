import AsyncStorage from '@react-native-async-storage/async-storage';
import { GameResult, Kid } from '@/types';
import { getSelectedKidId, loadKids } from '@/services/ProfilesService';

const STORAGE_KEY = 'game_results_v1';

export const loadGameResults = async (): Promise<GameResult[]> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load game results', error);
    return [];
  }
};

const saveGameResults = async (results: GameResult[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(results));
  } catch (error) {
    console.error('Failed to save game results', error);
  }
};

const resolveCurrentKid = async (): Promise<Kid | null> => {
  const kids = await loadKids();
  if (!Array.isArray(kids) || kids.length === 0) return null;
  const selectedKidId = await getSelectedKidId();
  if (!selectedKidId) return kids[0] ?? null;
  return kids.find((kid) => kid.id === selectedKidId) ?? kids[0] ?? null;
};

export const addGameResult = async (
  payload: Omit<GameResult, 'id' | 'timestamp' | 'kidId' | 'kidName'>
): Promise<void> => {
  const [results, kid] = await Promise.all([loadGameResults(), resolveCurrentKid()]);
  const next: GameResult = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    timestamp: Date.now(),
    kidId: kid?.id || 'unknown',
    kidName: kid?.name || 'Unknown kid',
    ...payload,
  };
  await saveGameResults([next, ...results].slice(0, 500));
};

export const deleteGameResultsByKidId = async (kidId: string): Promise<void> => {
  try {
    const results = await loadGameResults();
    const filtered = results.filter((result) => result.kidId !== kidId);
    await saveGameResults(filtered);
  } catch (error) {
    console.error('Failed to delete kid game results', error);
  }
};

export const removeOrphanGameResults = async (): Promise<GameResult[]> => {
  try {
    const [results, kids] = await Promise.all([loadGameResults(), loadKids()]);
    const validKidIds = new Set((Array.isArray(kids) ? kids : []).map((kid) => kid.id));
    const filtered = results.filter((result) => validKidIds.has(result.kidId));
    if (filtered.length !== results.length) {
      await saveGameResults(filtered);
    }
    return filtered;
  } catch (error) {
    console.error('Failed to remove orphan game results', error);
    return [];
  }
};
