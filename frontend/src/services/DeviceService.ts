import * as SecureStore from 'expo-secure-store';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import * as Application from 'expo-application';

let deviceId = '' // 'a88cba70-1a91-4557-8cfa-1d940648976d';

let versionInfo = null;
try {
  versionInfo = require('../version.json');
} catch (error) {
  console.log('Version info not found');
}

export const getDeviceIdAsync = async () => {
  let fetchUUID = await SecureStore.getItemAsync('secure_deviceid');
  //if user has already signed up prior
  if (fetchUUID) {
    deviceId = fetchUUID
  } else {
    deviceId = uuidv4();
    await SecureStore.setItemAsync('secure_deviceid', deviceId);
  }
  return deviceId;
}

export const getDeviceId = () => {
  if (!deviceId) getDeviceIdAsync();
  return deviceId;
}

export const getAppVersion = () => {
  return `${Application.nativeApplicationVersion} ${versionInfo?.buildNumber ? `(${versionInfo.buildNumber})` : 'App'}`;
}
