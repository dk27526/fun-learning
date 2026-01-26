import { useUserStore } from "@/stores/User";
import {
  AdEventType,
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from "react-native-google-mobile-ads";

const adUnitId = __DEV__ ? TestIds.REWARDED : "ca-app-pub-6905987797896592/7007193524";

const rewarded = RewardedAd.createForAdRequest(adUnitId, {
  keywords: ["game", "bonus"],
});

let isLoaded = false;
let onRewardCallback: ((reward: { type: string; amount: number }) => void) | null = null;

rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
  isLoaded = true;
  console.log('Rewarded ad loaded and ready');
});

rewarded.addAdEventListener(
  RewardedAdEventType.EARNED_REWARD,
  reward => {
    console.log('User earned reward of ', reward);
    if (onRewardCallback) {
      onRewardCallback(reward);
      onRewardCallback = null;
    }
    rewarded.load();
  },
);

rewarded.addAdEventListener(AdEventType.CLOSED, () => {
  console.log('Ad closed');
  rewarded.load();
});
rewarded.load();

export const showRewardedAd = (onReward: (reward: { type: string; amount: number }) => void) => {
  if (isLoaded) {
    onRewardCallback = onReward;
    rewarded.show();
    isLoaded = false;
  } else {
    console.log("Rewarded ad not ready");
  }
};
