import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import * as FacebookProvider from 'expo-auth-session/providers/facebook';
import { SvgFacebook } from '@/assets/svg';
import apiClient from '@/stores/api-client';
import { useUserStore } from '@/stores/User';
import { showInform } from '@/services/ToastService';
import { useTranslation } from '@/i18n/context';

interface FacebookUserInfo {
  id: string;
  name: string;
  email: string;
  picture: {
    data: {
      url: string;
    };
  };
}

const LoginFacebookButton = ({ onSuccess }: { onSuccess?: () => void }) => {
  const { t } = useTranslation();
  const APP_ID = process.env.EXPO_PUBLIC_FACEBOOK_APP_ID || 245792084532649;
  const { set: setUserStore } = useUserStore();
  const [request, result, promptAsync] = FacebookProvider.useAuthRequest({
    clientId: APP_ID,
    scopes: ['public_profile', 'email'],
  });

  const fetchFacebookUserInfo = async (access_token: string) => {
    const userInfoResponse = await fetch(
      `https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${access_token}`
    );
    const userInfo: FacebookUserInfo = await userInfoResponse.json();
    return userInfo;
  }

  useEffect(() => {
    if (result?.type === 'success' && result?.params?.access_token) {
      console.log('Facebook OAuth result:', result);

      fetchFacebookUserInfo(result?.params?.access_token).then(async (userInfo) => {
        console.log('Facebook user info:', userInfo);

        try {
          const response = await apiClient.Api.User.socialLogin({
            provider: 'facebook',
            accessToken: result?.params?.access_token, // Fixed: use accessToken, not identityToken
            user: {
              email: userInfo.email,
              name: userInfo.name ? {
                firstName: userInfo.name.split(' ')[0] || '',
                lastName: userInfo.name.split(' ').slice(1).join(' ') || '' // Fixed: handle multiple last names
              } : undefined
            }
          });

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
        console.error('Facebook user info fetch error:', error);
        Alert.alert(t('error'), t('failedToFetchUserInfo'));
      });
    } else {
      console.log('Facebook login error:', result);
      // Alert.alert('Error', 'Facebook login failed');
    }
  }, [result])

  return (
    <TouchableOpacity
      style={[styles.button, { opacity: !request ? 0.5 : 1 }]}
      onPress={!request ? undefined : () => promptAsync()}
    >
      <View style={styles.buttonContent}>
        <SvgFacebook width={16} height={16} />
        <Text style={styles.buttonText}>Sign in with Facebook</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    backgroundColor: '#1877F2',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
    marginLeft: 8
  },
});

export default LoginFacebookButton;
