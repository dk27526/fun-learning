import React, { useImperativeHandle, useRef } from "react";
import { BottomSheet, BottomSheetProps, Box, Button, RText, Space } from "./ui-kit";
import LottieView from "lottie-react-native";
import { useTranslation } from "@/i18n/context";
import { LoginAppleButton, LoginFacebookButton, LoginGoogleButton } from ".";
import { useUserStore } from "@/stores/User";
import { useCommonStore } from "@/stores/Common";
import { useNavFunc } from "@/navigation/useNavFunc";
import SCREENS from "@/screens/info";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { showRewardedAd } from "@/services/ads/rewarded";


const LoginRequestBottomSheet = React.forwardRef<any, BottomSheetProps>((props, ref) => {
  const { t } = useTranslation();
  const { darkMode } = useCommonStore();
  const bottomSheetRef = useRef<any>(null);
  const { userInfo } = useUserStore();
  const { navigate } = useNavFunc();

  useImperativeHandle(ref, () => ({
    close: () => {
      bottomSheetRef?.current?.close?.();
    },
    open: () => {
      bottomSheetRef?.current?.open?.();
    }
  }));

  const handleLoginSuccess = () => {
    bottomSheetRef?.current?.close?.();
  }

  const onPressUpgradePackage = () => {
    // bottomSheetRef?.current?.close?.();
    navigate(SCREENS.Pricing.name);
    // alert("Coming soon");
  }
  const handleWatchAd = () => {
    showRewardedAd(reward => {
      console.log(`User got ${reward.amount} ${reward.type}`);
    });
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      disableGesture
      hideCloseButton={false}
      {...props}
    >
      <Box alignItems='center'>
        <LottieView
          source={require("@/assets/lottie/Error.json")}
          autoPlay
          loop
          style={{ width: 200, height: 200 }}
        />
        {userInfo?.id ?
          <>
            <RText type='l2' fontWeight='semibold' color='primaryB' >{t('dailyCreditInsufficient')}</RText>
            <Space size='4x' />
            <RText align='center'>{t('dailyCreditInsufficientDescription')}</RText>
          </>
          :
          <>
            <RText type='l2' fontWeight='semibold' color='primaryB'>{t('creditInsufficient')}</RText>
            <Space size='4x' />
            <RText align='center'>{t('creditInsufficientDescription')}</RText>
          </>
        }
      </Box>
      {userInfo?.id ?
        <Box padding="8x" paddingBottom="10x">
          <Button
            title={t('upgradePackage')}
            onPress={onPressUpgradePackage}
            backgroundColor={darkMode ? "backgroundLight2" : "primaryA"}
            onHoverBackgroundColor={darkMode ? "backgroundLight2" : undefined}
            titleProps={{
              color: darkMode ? "primaryB" : "white",
            }}
            left={<FontAwesome5 name="crown" size={16} color={darkMode ? "#FFAC33" : "white"} />}
          />
          <Space size="4x" />
          <Button
            title={t('watchAds')}
            onPress={handleWatchAd}
            type={!darkMode ? "light" : "primary"}
            borderColor={darkMode ? undefined : "primaryA"}
            backgroundColor={darkMode ? "backgroundLight2" : undefined}
            onHoverBackgroundColor={darkMode ? "backgroundLight2" : undefined}
            titleProps={{
              color: darkMode ? "white" : "primaryA",
            }}
            left={<FontAwesome5 name="ad" size={16} color={darkMode ? "#FFAC33" : "white"} />}
          />
        </Box>
        :
        <Box padding="8x" paddingBottom="10x">
          <LoginFacebookButton onSuccess={handleLoginSuccess} />
          <Space size="4x" />
          <LoginGoogleButton onSuccess={handleLoginSuccess} />
          <Space size="4x" />
          <LoginAppleButton onSuccess={handleLoginSuccess} />
        </Box>
      }
    </BottomSheet>
  )
});

export default LoginRequestBottomSheet;