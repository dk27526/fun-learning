import AsyncStorage from '@react-native-async-storage/async-storage';
import { Kid } from '@/types';

const STORAGE_KEY = 'starjar_data_v1';
const SELECTED_KID_KEY = 'starjar_selected_kid_v1';

const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

export const loadKids = async (): Promise<Kid[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to load kids', e);
    return [];
  }
};

export const saveKids = async (kids: Kid[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(kids));
  } catch (e) {
    console.error('Failed to save kids', e);
  }
};

export const createKid = (kids: Kid[], data: Omit<Kid, 'id' | 'stars'>): Kid[] => {
  const newKid: Kid = {
    ...data,
    id: generateId(),
    stars: [],
  };
  return [...kids, newKid];
};

export const deleteKid = (kids: Kid[], id: string): Kid[] => {
  return kids.filter(kid => kid.id !== id);
};

export const getSelectedKidId = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(SELECTED_KID_KEY);
  } catch (e) {
    console.error('Failed to load selected kid id', e);
    return null;
  }
};

export const setSelectedKidId = async (kidId: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(SELECTED_KID_KEY, kidId);
  } catch (e) {
    console.error('Failed to save selected kid id', e);
  }
};

export const clearSelectedKidId = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(SELECTED_KID_KEY);
  } catch (e) {
    console.error('Failed to clear selected kid id', e);
  }
};
