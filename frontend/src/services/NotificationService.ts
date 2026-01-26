import { Platform } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import apiClient, { TUser } from '@/stores/api-client';
import { getAppVersion } from './DeviceService';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const sendPushNotification = async (expoPushToken: string) => {
  const message = {
    to: expoPushToken,
    sound: 'default',
    title: 'Original Title',
    body: 'And here is the body!',
    data: { someData: 'goes here' },
  };

  await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Accept-encoding': 'gzip, deflate',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(message),
  });
};

const handleRegistrationError = (errorMessage: string) => {
  alert(errorMessage);
  throw new Error(errorMessage);
};

export const registerForPushNotificationsAsync = async () => {
  if (Platform.OS === 'web') {
    return '';
  }
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      handleRegistrationError('Permission not granted to get push token for push notification!');
      return;
    }
    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
    if (!projectId) {
      handleRegistrationError('Project ID not found');
    }
    try {
      const pushTokenString = (
        await Notifications.getExpoPushTokenAsync({
          projectId,
        })
      ).data;
      console.log(pushTokenString);
      return pushTokenString;
    } catch (e: unknown) {
      handleRegistrationError(`${e}`);
    }
  } else {
    // handleRegistrationError('Must use physical device for push notifications');
    return '';
  }
};

export const addNotificationListeners = (
  onNotification: (notification: Notifications.Notification) => void,
  onNotificationResponse: (response: Notifications.NotificationResponse) => void
) => {
  const notificationListener = Notifications.addNotificationReceivedListener(onNotification);
  const responseListener = Notifications.addNotificationResponseReceivedListener(onNotificationResponse);

  return () => {
    notificationListener.remove();
    responseListener.remove();
  };
};

export const sendExpoPushTokenToServer = async (token: string, userInfo: TUser) => {
  if (!token) {
    return;
  }

  try {
    const deviceInfo = {
      deviceName: Device.deviceName || 'Unknown Device',
      deviceModel: Device.modelName || 'Unknown Model',
      osVersion: Device.osVersion || 'Unknown OS',
      appVersion: getAppVersion(),
    };

    const upsertData = {
      token,
      platform: Platform.OS as 'ios' | 'android' | 'web',
      deviceInfo,
      ...(userInfo?.id ? { userId: userInfo.id } : { deviceId: Device.osBuildId || `${Device.brand}_${Device.modelId}` })
    };

    const response = await apiClient.Api.PushToken.pushTokenUpsert(upsertData);

    if (response.data.success) {
      console.log('Push token upserted successfully:', response.data.data);
    } else {
      console.error('Failed to upsert push token:', response.data.error);
    }
  } catch (error) {
    console.error('Error upserting push token:', error);
  }
};

export const deleteExpoPushTokenFromServer = async (userInfo: TUser) => {
  try {
    const deleteData = {
      platform: Platform.OS as "ios" | "android" | "web",
      ...(userInfo?.id
        ? { userId: userInfo.id }
        : { deviceId: Device.osBuildId || `${Device.brand}_${Device.modelId}` }),
    };

    const response = await apiClient.Api.PushToken.pushTokenDelete(deleteData);

    if (response.data.success) {
      console.log("Push token deactivated successfully:", response.data.data);
    } else {
      console.error("Failed to deactivate push token:", response.data.message);
    }
  } catch (error) {
    console.error("Error deactivating push token:", error);
  }
};
