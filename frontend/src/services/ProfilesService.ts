import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCommonStore } from '@/stores/Common';
import { Kid, KidScoreRecord } from '@/types';

/** Previous AsyncStorage key; migrated once into `useCommonStore` (common-storage). */
const LEGACY_KIDS_STORAGE_KEY = 'starjar_data_v1';
const LEGACY_KIDS_MIGRATED_FLAG = 'starjar_legacy_kids_migrated_v1';
/** Migrated into `useCommonStore.selectedKidId`. */
const LEGACY_SELECTED_KID_KEY = 'starjar_selected_kid_v1';

const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

export const loadKids = async (): Promise<Kid[]> => {
  try {
    await useCommonStore.persist.rehydrate();
  } catch (e) {
    console.error('Failed to rehydrate store', e);
  }
  try {
    const migrated = await AsyncStorage.getItem(LEGACY_KIDS_MIGRATED_FLAG);
    if (!migrated) {
      await AsyncStorage.setItem(LEGACY_KIDS_MIGRATED_FLAG, '1');
      const current = useCommonStore.getState().kids;
      if (!Array.isArray(current) || current.length === 0) {
        const raw = await AsyncStorage.getItem(LEGACY_KIDS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Kid[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            useCommonStore.getState().setKids(parsed);
            await AsyncStorage.removeItem(LEGACY_KIDS_STORAGE_KEY);
          }
        }
      }
    }
    const kids = useCommonStore.getState().kids;
    return Array.isArray(kids) ? kids : [];
  } catch (e) {
    console.error('Failed to load kids', e);
    return [];
  }
};

export const saveKids = async (kids: Kid[]): Promise<void> => {
  try {
    useCommonStore.getState().setKids(kids);
  } catch (e) {
    console.error('Failed to save kids', e);
  }
};

export const createKid = (kids: Kid[], data: Omit<Kid, 'id' | 'stars'>): Kid[] => {
  const newKid: Kid = {
    ...data,
    id: generateId(),
    stars: [],
    scores: [],
  };
  return [...kids, newKid];
};

export const deleteKid = (kids: Kid[], id: string): Kid[] => {
  return kids.filter(kid => kid.id !== id);
};

export const addKidScore = (kids: Kid[], kidId: string, record: KidScoreRecord): Kid[] => {
  return kids.map((kid) => {
    if (kid.id !== kidId) return kid;
    const scores = Array.isArray(kid.scores) ? kid.scores : [];
    return { ...kid, scores: [record, ...scores] };
  });
};

/** Total StarJar stars for a kid (sum of `StarRecord.count`), persisted via `kids` in common-storage. */
export const totalJarStarsForKid = (kid: Kid | null | undefined): number => {
  if (!kid?.stars?.length) return 0;
  return kid.stars.reduce((sum, r) => sum + (typeof r.count === 'number' ? r.count : 0), 0);
};

const pullLegacySelectedKidId = async (): Promise<void> => {
  try {
    const legacy = await AsyncStorage.getItem(LEGACY_SELECTED_KID_KEY);
    if (legacy == null) return;
    await AsyncStorage.removeItem(LEGACY_SELECTED_KID_KEY);
    const current = useCommonStore.getState().selectedKidId;
    if (current == null || current === '') {
      useCommonStore.getState().setSelectedKidId(legacy);
    }
  } catch (e) {
    console.error('Failed to migrate selected kid id', e);
  }
};

export const getSelectedKidId = async (): Promise<string | null> => {
  try {
    await useCommonStore.persist.rehydrate();
    await pullLegacySelectedKidId();
    const id = useCommonStore.getState().selectedKidId;
    return id == null || id === '' ? null : id;
  } catch (e) {
    console.error('Failed to load selected kid id', e);
    return null;
  }
};

export const setSelectedKidId = async (kidId: string): Promise<void> => {
  try {
    useCommonStore.getState().setSelectedKidId(kidId);
    await AsyncStorage.removeItem(LEGACY_SELECTED_KID_KEY);
  } catch (e) {
    console.error('Failed to save selected kid id', e);
  }
};

export const clearSelectedKidId = async (): Promise<void> => {
  try {
    useCommonStore.getState().setSelectedKidId(null);
    await AsyncStorage.removeItem(LEGACY_SELECTED_KID_KEY);
  } catch (e) {
    console.error('Failed to clear selected kid id', e);
  }
};
