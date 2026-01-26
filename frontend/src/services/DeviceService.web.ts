import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import * as Application from 'expo-application';

let deviceId = '';

export const getDeviceIdAsync = async () => {
  let fetchUUID = localStorage.getItem('secure_deviceid');
  //if user has already signed up prior
  if (fetchUUID) {
    deviceId = fetchUUID
  } else {
    deviceId = uuidv4();
    localStorage.setItem('secure_deviceid', deviceId);
  }
  return deviceId;
}

export const getDeviceId = () => {
  if (!deviceId) getDeviceIdAsync();
  return deviceId;
}

export const getAppVersion = () => {
  return `${Application.nativeApplicationVersion} web`;
}
