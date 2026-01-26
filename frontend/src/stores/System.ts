import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import apiClient from "./api-client";

interface SystemState {
  networkConnected: boolean | null,
  networkType: string,
  isLoading: boolean,
  isFetchedPrompts: boolean,
  loadedUsers: {
    [key: string]: {
      firstName?: string,
      lastName?: string,
      imageUrl?: string,
    }
  }
  set: (value: any) => void,
}

export const useSystemStore = create<SystemState>()((set, get) => ({
  networkConnected: false,
  networkType: "",
  isLoading: false,
  isFetchedPrompts: false,
  loadedUsers: {},
  set,
  get,
}))

export const updateNetworkStatus = (state: { type: string, isConnected?: boolean | null }) => {
  useSystemStore.setState({
    networkConnected: state.isConnected,
    networkType: state.type,
  })
}

let clearLoadingTimeout = setTimeout(() => { }, 0);
export const setGlobalLoading = (state: boolean) => {
  clearTimeout(clearLoadingTimeout);
  useSystemStore.setState({
    isLoading: state
  });
  if (state === true) {
    clearLoadingTimeout = setTimeout(() => {
      useSystemStore.setState({
        isLoading: false
      });
    }, 20000)
  }
}

const fetchUserInfoById = async (userId: string) => {
  const res = await apiClient.Api.User.getDetailUser({ userId: userId });
  const data = res?.data?.data
  if (data) {
    const systemState = useSystemStore.getState();
    const existedUsers = systemState.loadedUsers;
    systemState.set({
      loadedUsers: {
        ...existedUsers,
        [userId]: data,
      }
    })
  }
  return data;
}

export const useUserInfoById = (userId: string) => {
  const [userInfo, setUserInfo] = useState<{
    firstName?: string,
    lastName?: string,
    imageUrl?: string,
  }>();

  useEffect(() => {
    if (userId) {
      const loadedUser = useSystemStore.getState().loadedUsers?.[userId];
      if (loadedUser) {
        setUserInfo(loadedUser)
      } else {
        const handler = setTimeout(() => {
          fetchUserInfoById(userId).then(data => {
            setUserInfo(data)
          })
        }, 300);
        return () => clearTimeout(handler)
      }
    }
  }, [userId])

  return userInfo
}
