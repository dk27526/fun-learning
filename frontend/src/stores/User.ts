import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import UserAPI from "./api-client/api/UserAPI";
import { TUser } from "./api-client";
import { TranslationKey } from "@/i18n";

interface UserState {
  accessToken?: string,
  refreshToken?: string,
  userInfo?: TUser

  set: (value: any) => void,
  login: (params: { email: string; password: string }) => Promise<{ success: boolean; message?: TranslationKey }>;
  logout: () => Promise<{ success: boolean; message?: TranslationKey }>;
  updateProfile: (params) => Promise<{ success: boolean; message?: TranslationKey; }>;
  refetchUserInfo: () => Promise<void>;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      accessToken: "",
      refreshToken: "",
      userInfo: null,
      set,
      login: async (params) => {
        try {
          console.log("Đang đăng nhập với:", params);
          const res = await UserAPI.login(params);

          if (res?.data?.data) {
            const userData = res.data.data;
            const token = userData.token || "";
            set({
              userInfo: userData.publicInfo,
              accessToken: token,
            });
            await AsyncStorage.setItem("userToken", token);
            return { success: true };
          }
          return { success: false, message: "loginFailedNoData" };
        } catch (error: any) {
          console.error("Lỗi đăng nhập:", error);
          
          // Check for specific error types
          if (error?.response?.data?.error?.includes('ACCOUNT_ALREADY_DELETED')) {
            return { success: false, errorCode: "accountDeleted" };
          }
          
          return { success: false, errorCode: "loginFailed" };
        }
      },
      logout: async () => {
        try {
          UserAPI.logout();
          await AsyncStorage.removeItem("userToken");
          set({
            userInfo: null,
            accessToken: "",
          });
          return { success: true };
        } catch (error) {
          return { success: false, message: "logoutFailed" };
        }
      },
      updateProfile: async (params) => {
        try {
          const token = get().accessToken;
          if (!token) {
            return { success: false, message: "notLoggedIn" };
          }
          const res = await UserAPI.updateProfile(params)
          const data = res.data?.data

          if (data) {
            set((state) => ({
              userInfo: { ...state.userInfo, ...data },
            }));
            return { success: true };
          }
          return { success: false, message: "updateProfileError" };
        } catch (error: any) {
          return { success: false, message: "updateProfileFailed" };
        }
      },
      refetchUserInfo: async () => {
        try {
          if (!get().userInfo) return;
          const res = await UserAPI.me();
          set({ userInfo: res?.data?.data });
        } catch (error) {
          set({ userInfo: null });
        }
      },
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
)
