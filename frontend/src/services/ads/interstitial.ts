import { InterstitialAd, AdEventType, TestIds } from "react-native-google-mobile-ads";

const adUnitId = __DEV__ ? TestIds.INTERSTITIAL : "ca-app-pub-6905987797896592/4079994895";

const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
  keywords: ["fashion", "clothing"],
});

let isLoaded = false;

interstitial.addAdEventListener(AdEventType.LOADED, () => {
  isLoaded = true;
});

interstitial.addAdEventListener(AdEventType.CLOSED, () => {
  interstitial.load();
  isLoaded = false;
});

interstitial.load();

export const showInterstitial = () => {
  if (isLoaded) {
    interstitial.show();
    isLoaded = false;
  } else {
    console.log("Interstitial not ready");
  }
};
