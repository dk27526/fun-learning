import React, { useRef } from 'react';
import * as AppleAuthentication from 'expo-apple-authentication';
import { StyleSheet } from 'react-native';
import apiClient from '@/stores/api-client';
import { useUserStore } from '@/stores/User';
import { showInform } from '@/services/ToastService';
import { useCommonStore } from '@/stores/Common';
import { useTranslation } from '@/i18n/context';

const LoginAppleButton = ({ onSuccess }: { onSuccess?: () => void }) => {
  const { set: setUserStore } = useUserStore();
  const { darkMode } = useCommonStore();
  const { t } = useTranslation();
  const isLoading = useRef(false);

  const handleAppleLogin = async () => {
    if (isLoading.current) return;
    isLoading.current = true;
    try {

      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      // Call the social login API
      const response = await apiClient.Api.User.socialLogin({
        provider: 'apple',
        identityToken: credential.identityToken,
        idToken: credential.identityToken, // Apple uses identityToken for both
        user: {
          email: credential.email,
          name: credential.fullName ? {
            firstName: credential.fullName.givenName || '',
            lastName: credential.fullName.familyName || ''
          } : undefined
        }
      });

      console.log('response', response.data);
      if (response.data?.success) {
        const { token, publicInfo } = response.data?.data;
        setUserStore({
          userInfo: publicInfo,
          accessToken: token,
        });
        onSuccess?.();
      } else {
        // Handle specific error cases
        if (response.data?.error?.includes('ACCOUNT_ALREADY_DELETED')) {
          showInform({
            title: t('accountDeleted'),
            message: t('accountDeletedMessage'),
            type: 'warning'
          })
        } else {
          showInform({
            title: t('error'),
            message: response.data?.message || t('loginFailed'),
            type: 'danger',
          })
        }
      }
    } catch (error) {
      console.error('Apple login error:', error);
      showInform({
        title: t('error'),
        message: `${t('loginFailed')}: ${error.message || t('unknownError')}`,
        type: 'danger',
      })
    } finally {
      isLoading.current = false;
    }
  };

  return (
    <AppleAuthentication.AppleAuthenticationButton
      buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
      buttonStyle={darkMode ? AppleAuthentication.AppleAuthenticationButtonStyle.WHITE : AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
      cornerRadius={10}
      style={styles.button}
      onPress={handleAppleLogin}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    height: 48,
  },
});

export default LoginAppleButton;
