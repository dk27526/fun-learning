// ads.ts
import mobileAds, { MaxAdContentRating } from "react-native-google-mobile-ads";

export const initAds = async () => {
  try {
    await mobileAds().setRequestConfiguration({
      maxAdContentRating: MaxAdContentRating.PG,
      tagForChildDirectedTreatment: false,
      tagForUnderAgeOfConsent: false,
      testDeviceIdentifiers: ["EMULATOR"],
    });
    const adapterStatuses = await mobileAds().initialize();
    console.log("AdMob initialized", adapterStatuses);

    return adapterStatuses;
  } catch (err) {
    console.error("Failed to init ads", err);
    return null;
  }
};


