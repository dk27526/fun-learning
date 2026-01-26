import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import * as GoogleProvider from 'expo-auth-session/providers/google';
import { SvgGoogle } from '@/assets/svg';
import apiClient from '@/stores/api-client';
import { useUserStore } from '@/stores/User';
import { showInform } from '@/services/ToastService';
import { useTranslation } from '@/i18n/context';

interface GoogleUserInfo {
  id: string;
  email: string;
  verified_email: boolean;
  name: string;
  given_name: string;
  family_name: string;
  picture: string;
}

const LoginGoogleButton = ({ onSuccess }: { onSuccess?: () => void }) => {
  const { t } = useTranslation();
  const ANDROID_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;
  const IOS_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  const { set: setUserStore } = useUserStore();
  
  const [request, result, promptAsync] = GoogleProvider.useAuthRequest({
    androidClientId: ANDROID_CLIENT_ID,
    iosClientId: IOS_CLIENT_ID,
    scopes: ['openid', 'profile', 'email'],
  });

  const fetchGoogleUserInfo = async (access_token: string) => {
    const userInfoResponse = await fetch(
      `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${access_token}`
    );
    const userInfo: GoogleUserInfo = await userInfoResponse.json();
    return userInfo;
  }

  useEffect(() => {
    if (result?.type === 'success' && result?.params?.access_token) {
      console.log('Google OAuth result:', result);

      fetchGoogleUserInfo(result?.params?.access_token).then(async (userInfo) => {
        console.log('Google user info:', userInfo);

        try {
          const response = await apiClient.Api.User.socialLogin({
            provider: 'google',
            idToken: result?.params?.id_token, // Google uses idToken
            user: {
              email: userInfo.email,
              name: userInfo.name ? {
                firstName: userInfo.given_name || userInfo.name.split(' ')[0] || '',
                lastName: userInfo.family_name || userInfo.name.split(' ').slice(1).join(' ') || ''
              } : undefined
            }
          });

          console.log('Social login response:', response);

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
          console.error('Social login error:', error);
          Alert.alert(t('error'), `${t('loginFailed')}: ${error.message || t('unknownError')}`);
        }
      }).catch(error => {
        console.error('Google user info fetch error:', error);
        Alert.alert(t('error'), t('failedToFetchUserInfo'));
      });
    } else {
      console.log('Google login error:', result);
      // Alert.alert('Error', 'Google login failed');
    }
  }, [result])

  return (
    <TouchableOpacity
      style={[styles.button, { opacity: !request ? 0.5 : 1 }]}
      onPress={!request ? undefined : () => promptAsync()}
    >
      <View style={styles.buttonContent}>
        <SvgGoogle width={16} height={16} />
        <Text style={styles.buttonText}>Sign in with Google</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    backgroundColor: 'white',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'gray'
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: 'black',
    fontSize: 18,
    fontWeight: '500',
    marginLeft: 8 
  },
});

export default LoginGoogleButton;
