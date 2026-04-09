import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Kid } from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface CommonState {
  darkMode?: boolean;
  setDarkMode: (data: boolean) => void;
  kids: Kid[];
  setKids: (kids: Kid[]) => void;
  /** Persisted selected child profile id (StarJar / Home / Game). */
  selectedKidId: string | null;
  setSelectedKidId: (id: string | null) => void;
}

export const useCommonStore = create<CommonState>()(
  persist(
    (set) => ({
      darkMode: true,
      kids: [],
      selectedKidId: null,
      setDarkMode: (data) => set({ darkMode: data }),
      setKids: (kids) => set({ kids }),
      setSelectedKidId: (id) => set({ selectedKidId: id }),
    }),
    {
      name: "common-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        darkMode: state.darkMode,
        kids: state.kids,
        selectedKidId: state.selectedKidId,
      }),
    }
  )
);
