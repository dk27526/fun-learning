import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface CommonState {
  darkMode?: boolean;
  setDarkMode: (data: boolean) => void;
}

export const useCommonStore = create<CommonState>()(
  persist(
    (set, get) => ({
      set,
      darkMode: true,
      setDarkMode: (data) => set({ darkMode: data }),
    }),
    {
      name: "common-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
