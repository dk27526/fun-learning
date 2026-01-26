import { Alert, Platform } from "react-native";
import * as Updates from 'expo-updates';

let isAlertOpening = false;
let lastCheckTime = 0;
export const checkUpdate = async () => {
  if (Platform.OS === 'web') return;
  if (isAlertOpening) return;
  if (Date.now() - lastCheckTime < 1000) return;
  lastCheckTime = Date.now();
  const update = await Updates.checkForUpdateAsync();
  if (update.isAvailable && !isAlertOpening) {
    isAlertOpening = true;
    Alert.alert(
      "Update",
      "New version is available. Do you want to update?",
      [
        {
          text: "Later",
          onPress: () => isAlertOpening = false
        },
        {
          text: "Update",
          onPress: async () => {
            isAlertOpening = false;
            await Updates.fetchUpdateAsync();
            await Updates.reloadAsync();
          }
        }
      ]
    );
  }
  return update;
}
